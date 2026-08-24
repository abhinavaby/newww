import { extractDocumentContent } from '../services/pdfService.js';
import { generateDocumentSummary } from '../services/openaiService.js';

/**
 * Handle document summarization request
 * POST /api/summarize
 */
export async function summarizeDocument(req, res) {
  try {
    // 1. Validate file presence
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No document file provided. Please upload a PDF or TXT file.'
      });
    }

    const { originalname, mimetype, buffer } = req.file;
    const { summaryLength = 'medium', summaryStyle = 'simple' } = req.body;

    // Validate parameter inputs
    const validLengths = ['short', 'medium', 'detailed'];
    const validStyles = ['simple', 'academic', 'professional', 'bullet points', 'bullet_points'];

    const chosenLength = validLengths.includes(summaryLength.toLowerCase()) ? summaryLength.toLowerCase() : 'medium';
    const chosenStyle = validStyles.includes(summaryStyle.toLowerCase()) ? summaryStyle.toLowerCase() : 'simple';

    // 2. Extract and clean document content
    const extractionResult = await extractDocumentContent(buffer, originalname, mimetype);

    // 3. Generate AI summary
    const summary = await generateDocumentSummary(
      extractionResult.text,
      chosenLength,
      chosenStyle
    );

    // 4. Return clean JSON response (never returning raw buffers or internal trace)
    return res.status(200).json({
      success: true,
      summary,
      fileName: originalname,
      pageCount: extractionResult.pageCount,
      wordCount: extractionResult.wordCount,
      characterCount: extractionResult.characterCount,
      summaryLength: chosenLength,
      summaryStyle: chosenStyle
    });
  } catch (error) {
    console.error('[Summarize Controller Error]:', error.message || error);

    // Return friendly, structured error
    return res.status(error.status || 400).json({
      success: false,
      error: error.message || 'An unexpected error occurred while processing the document.'
    });
  }
}
