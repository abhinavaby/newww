import OpenAI from 'openai';
import dotenv from 'dotenv';
import { chunkText } from './pdfService.js';

dotenv.config();

// Helper to get configured OpenAI instance
function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_openai_api_key_here') {
    throw new Error(
      'OpenAI API key is missing or not configured. Please set the OPENAI_API_KEY variable in backend/.env to generate summaries.'
    );
  }

  return new OpenAI({
    apiKey: apiKey.trim()
  });
}

/**
 * Build system and user prompt instructions based on length and style
 */
function buildStyleInstructions(summaryLength = 'medium', summaryStyle = 'simple') {
  let lengthDesc = '';
  switch (summaryLength.toLowerCase()) {
    case 'short':
      lengthDesc = 'Provide a concise overview focusing only on the primary takeaway (approx. 1-2 paragraphs or 4-6 concise bullet points).';
      break;
    case 'detailed':
      lengthDesc = 'Provide an in-depth, comprehensive summary detailing key arguments, supporting evidence, methodologies, and conclusions (approx. 4-6 paragraphs or detailed structured sections).';
      break;
    case 'medium':
    default:
      lengthDesc = 'Provide a well-balanced summary capturing key points, context, and conclusions (approx. 2-4 paragraphs or 6-10 bullet points).';
      break;
  }

  let styleDesc = '';
  switch (summaryStyle.toLowerCase()) {
    case 'academic':
      styleDesc = 'Write in a scholarly, analytical tone emphasizing methodology, findings, theoretical implications, and formal terminology.';
      break;
    case 'professional':
      styleDesc = 'Write in an executive, business-oriented tone emphasizing actionable insights, key metrics, operational impact, and clear takeaways.';
      break;
    case 'bullet points':
    case 'bullet_points':
    case 'bullets':
      styleDesc = 'Format the summary strictly as a clean, hierarchical list of bullet points with bold subheadings where appropriate for effortless scanning.';
      break;
    case 'simple':
    default:
      styleDesc = 'Write in clear, accessible, jargon-free plain English that is easy for anyone to understand immediately.';
      break;
  }

  return { lengthDesc, styleDesc };
}

/**
 * Summarize a single chunk of text
 * (Cost optimization: uses low temperature and concise instructions)
 */
async function summarizeChunk(openai, model, textChunk, lengthDesc, styleDesc) {
  // API Call: Intermediate chunk summarization
  const response = await openai.chat.completions.create({
    model,
    messages: [
      {
        role: 'system',
        content: `You are an expert document summarizer. Summarize the following section of a document. Preserve key facts, figures, and concepts. Remove filler. ${styleDesc}`
      },
      {
        role: 'user',
        content: `Document Section:\n"""\n${textChunk}\n"""\n\nProvide a concise intermediate summary of this section.`
      }
    ],
    temperature: 0.3,
    max_tokens: 600
  });

  return response.choices[0]?.message?.content?.trim() || '';
}

/**
 * Main summarization function supporting single-pass and Map-Reduce workflows
 * @param {string} fullText - Cleaned document text
 * @param {string} summaryLength - 'short' | 'medium' | 'detailed'
 * @param {string} summaryStyle - 'simple' | 'academic' | 'professional' | 'bullet_points'
 * @returns {Promise<string>} Final generated summary markdown/text
 */
export async function generateDocumentSummary(
  fullText,
  summaryLength = 'medium',
  summaryStyle = 'simple'
) {
  const openai = getOpenAIClient();
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const { lengthDesc, styleDesc } = buildStyleInstructions(summaryLength, summaryStyle);

  // COST CONTROL CHECK:
  // For documents under ~4,500 characters (~1,000 tokens), use a SINGLE API call.
  // This minimizes API latency, token overhead, and billing costs.
  if (fullText.length <= 4500) {
    try {
      // API Call: Single-pass summarization for standard/short documents
      const response = await openai.chat.completions.create({
        model,
        messages: [
          {
            role: 'system',
            content: `You are an elite AI document summarization assistant.
Follow these rules strictly:
- Preserve critical facts, data points, and core ideas accurately.
- Do NOT invent or hallucinate information not present in the document.
- Eliminate redundancy and filler.
- ${lengthDesc}
- ${styleDesc}
- Use Markdown formatting with clean headings, bold emphasis, and bullet points where beneficial.`
          },
          {
            role: 'user',
            content: `Document Content:\n"""\n${fullText}\n"""\n\nPlease generate the summary now.`
          }
        ],
        temperature: 0.3,
        max_tokens: summaryLength === 'detailed' ? 1200 : summaryLength === 'short' ? 400 : 750
      });

      return response.choices[0]?.message?.content?.trim() || 'Summary could not be generated.';
    } catch (err) {
      handleOpenAIError(err);
    }
  }

  // MAP-REDUCE WORKFLOW FOR LARGE DOCUMENTS:
  // Step 1: Chunk text
  const chunks = chunkText(fullText, 4000, 300);

  // Step 2: Map phase - summarize chunks concurrently in batches of 3 to avoid rate limits
  const chunkSummaries = [];
  const BATCH_SIZE = 3;

  for (let i = 0; i < chunks.length; i += BATCH_SIZE) {
    const batch = chunks.slice(i, i + BATCH_SIZE);
    try {
      const results = await Promise.all(
        batch.map((chunk) => summarizeChunk(openai, model, chunk, lengthDesc, styleDesc))
      );
      chunkSummaries.push(...results);
    } catch (err) {
      handleOpenAIError(err);
    }
  }

  // Step 3: Reduce phase - combine intermediate summaries into a cohesive, polished final summary
  const combinedContext = chunkSummaries.join('\n\n--- Next Section Summary ---\n\n');

  try {
    // API Call: Final reduce/synthesis call
    const finalResponse = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content: `You are an elite AI document summarization assistant.
You are given summaries of multiple sections from a large document.
Your task is to synthesize them into a unified, coherent, and beautifully structured final document summary.

Rules:
- Eliminate any cross-section repetitions.
- Ensure smooth transitions between ideas.
- ${lengthDesc}
- ${styleDesc}
- Use Markdown formatting with structured headings, clean paragraphs, or bullet lists as requested.`
        },
        {
          role: 'user',
          content: `Section Summaries:\n"""\n${combinedContext}\n"""\n\nPlease synthesize the final comprehensive summary.`
        }
      ],
      temperature: 0.3,
      max_tokens: summaryLength === 'detailed' ? 1400 : summaryLength === 'short' ? 450 : 850
    });

    return finalResponse.choices[0]?.message?.content?.trim() || 'Final summary synthesis failed.';
  } catch (err) {
    handleOpenAIError(err);
  }
}

/**
 * Friendly mapper for OpenAI API errors to avoid exposing internal trace details
 */
function handleOpenAIError(err) {
  console.error('[OpenAI Service Error]:', err.message || err);

  if (err.status === 401) {
    throw new Error('Invalid OpenAI API key. Please verify the OPENAI_API_KEY in your backend/.env configuration.');
  }
  if (err.status === 429) {
    throw new Error('OpenAI rate limit or quota exceeded. Please check your OpenAI account billing or try again in a few moments.');
  }
  if (err.status === 500 || err.status === 503) {
    throw new Error('OpenAI service is temporarily unavailable. Please try again shortly.');
  }
  if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT') {
    throw new Error('Network connection to OpenAI servers timed out. Please check your internet connection.');
  }

  throw new Error(err.message || 'An error occurred while communicating with the AI summarization model.');
}
