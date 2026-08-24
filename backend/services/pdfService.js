import pdfParse from 'pdf-parse';

/**
 * Clean and normalize extracted text
 */
export function cleanText(text) {
  if (!text) return '';
  return text
    // Replace null bytes or strange control characters
    .replace(/\0/g, '')
    // Normalize excessive horizontal whitespace (multiple spaces/tabs to single space)
    .replace(/[ \t]+/g, ' ')
    // Normalize multiple consecutive blank lines to double newline
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();
}

/**
 * Extract text and metadata from uploaded file buffer
 * @param {Buffer} buffer - File buffer
 * @param {string} originalname - Original file name
 * @param {string} mimetype - MIME type of the file
 * @returns {Promise<{text: string, pageCount: number, wordCount: number, characterCount: number}>}
 */
export async function extractDocumentContent(buffer, originalname = '', mimetype = '') {
  const isTxt = mimetype === 'text/plain' || originalname.toLowerCase().endsWith('.txt');

  if (isTxt) {
    const rawText = buffer.toString('utf-8');
    const cleaned = cleanText(rawText);
    if (!cleaned || cleaned.length < 10) {
      throw new Error('The text file appears to be empty or contains insufficient content.');
    }
    const words = cleaned.split(/\s+/).filter(Boolean).length;
    return {
      text: cleaned,
      pageCount: 1,
      wordCount: words,
      characterCount: cleaned.length
    };
  }

  // Otherwise assume PDF (or DOCX converted / handled)
  try {
    const data = await pdfParse(buffer);
    const cleaned = cleanText(data.text);

    if (!cleaned || cleaned.length < 20) {
      throw new Error(
        'Unable to extract readable text from this PDF. It may be scanned, image-only, password-protected, or empty.'
      );
    }

    const words = cleaned.split(/\s+/).filter(Boolean).length;
    return {
      text: cleaned,
      pageCount: data.numpages || 1,
      wordCount: words,
      characterCount: cleaned.length
    };
  } catch (err) {
    if (err.message && err.message.includes('Unable to extract')) {
      throw err;
    }
    throw new Error(`Failed to parse PDF document: ${err.message || 'Corrupted or invalid PDF format'}`);
  }
}

/**
 * Split large text into overlapping chunks for cost-effective, token-safe summarization
 * @param {string} text - Full extracted text
 * @param {number} chunkSize - Max characters per chunk (default: 4000 ~ 900-1000 tokens)
 * @param {number} overlap - Overlapping characters between consecutive chunks (default: 400)
 * @returns {string[]} Array of text chunks
 */
export function chunkText(text, chunkSize = 4000, overlap = 400) {
  if (!text || text.length <= chunkSize) {
    return [text];
  }

  const chunks = [];
  let startIndex = 0;

  while (startIndex < text.length) {
    let endIndex = startIndex + chunkSize;

    if (endIndex >= text.length) {
      chunks.push(text.slice(startIndex).trim());
      break;
    }

    // Try to find a paragraph or sentence boundary near endIndex to prevent splitting mid-sentence
    const slice = text.slice(startIndex, endIndex);
    const lastParagraph = slice.lastIndexOf('\n\n');
    const lastSentence = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('.\n'), slice.lastIndexOf('? '), slice.lastIndexOf('! '));

    let splitPoint;
    if (lastParagraph > chunkSize * 0.7) {
      splitPoint = startIndex + lastParagraph + 2;
    } else if (lastSentence > chunkSize * 0.6) {
      splitPoint = startIndex + lastSentence + 1;
    } else {
      // Fallback: split at last space
      const lastSpace = slice.lastIndexOf(' ');
      splitPoint = lastSpace > chunkSize * 0.5 ? startIndex + lastSpace : endIndex;
    }

    const chunkContent = text.slice(startIndex, splitPoint).trim();
    if (chunkContent.length > 0) {
      chunks.push(chunkContent);
    }

    startIndex = Math.max(splitPoint - overlap, startIndex + 1);
  }

  // Safety guard against infinite loops or excessive chunks
  const MAX_CHUNKS = 15; // Limit to 15 chunks max for cost containment (~60k chars)
  if (chunks.length > MAX_CHUNKS) {
    return chunks.slice(0, MAX_CHUNKS);
  }

  return chunks;
}
