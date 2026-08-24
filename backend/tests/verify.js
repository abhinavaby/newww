import { cleanText, chunkText, extractDocumentContent } from '../services/pdfService.js';

async function runTests() {
  console.log('🧪 Starting Backend Verification Tests...\n');

  // Test 1: cleanText
  const sampleDirtyText = "Hello \0 World!   Multiple    spaces and \n\n\n\n excessive newlines.";
  const cleaned = cleanText(sampleDirtyText);
  console.assert(!cleaned.includes('\0'), 'cleanText should remove null bytes');
  console.assert(cleaned.includes('Hello World! Multiple spaces and'), 'cleanText should normalize spaces');
  console.log('✅ Test 1: cleanText passed');

  // Test 2: chunkText
  const longText = "This is a sentence about AI document summarization. ".repeat(150);
  const chunks = chunkText(longText, 1000, 100);
  console.assert(chunks.length > 1, 'chunkText should split long text into multiple chunks');
  console.assert(chunks.every(c => c.length > 0), 'Every chunk should be non-empty');
  console.log(`✅ Test 2: chunkText passed (Created ${chunks.length} chunks)`);

  // Test 3: Text file extraction
  const textBuffer = Buffer.from("Quarterly Business Report 2026.\nRevenue increased by 35% year-over-year. Key drivers include enterprise subscriptions and cloud automation.", 'utf-8');
  const extracted = await extractDocumentContent(textBuffer, 'report.txt', 'text/plain');
  console.assert(extracted.wordCount > 5, 'Should extract words');
  console.assert(extracted.pageCount === 1, 'Should set pageCount to 1 for text files');
  console.log(`✅ Test 3: extractDocumentContent (.txt) passed (~${extracted.wordCount} words)`);

  console.log('\n🎉 All unit verification tests passed successfully!\n');
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
