import React, { useState } from 'react';
import { 
  Copy, 
  Check, 
  Download, 
  RotateCcw, 
  FileText, 
  Sparkles, 
  Layers, 
  AlignLeft, 
  CheckCircle,
  Share2
} from 'lucide-react';

export default function SummaryPanel({
  summaryData,
  onStartNew
}) {
  const [copied, setCopied] = useState(false);

  const {
    summary = '',
    fileName = 'Document',
    pageCount = 1,
    wordCount = 0,
    summaryLength = 'medium',
    summaryStyle = 'simple'
  } = summaryData || {};

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  const handleDownloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([
      `AI DocSummarizer Summary\n` +
      `========================\n` +
      `File: ${fileName}\n` +
      `Pages: ${pageCount}\n` +
      `Length: ${summaryLength}\n` +
      `Style: ${summaryStyle}\n` +
      `Date: ${new Date().toLocaleString()}\n\n` +
      `Summary:\n` +
      `------------------------\n` +
      `${summary}\n`
    ], { type: 'text/plain;charset=utf-8' });

    element.href = URL.createObjectURL(file);
    element.download = `${fileName.replace(/\.[^/.]+$/, '')}-summary.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Simple, clean markdown-to-JSX renderer
  const renderFormattedSummary = (content) => {
    if (!content) return null;

    const lines = content.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();

      // Heading 1 (# ...)
      if (trimmed.startsWith('# ')) {
        return (
          <h2 key={idx} className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-6 mb-3 pb-1 border-b border-slate-200 dark:border-slate-800">
            {trimmed.replace(/^#\s+/, '')}
          </h2>
        );
      }
      // Heading 2 (## ...)
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={idx} className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200 mt-5 mb-2.5">
            {trimmed.replace(/^##\s+/, '')}
          </h3>
        );
      }
      // Heading 3 (### ...)
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-200 mt-4 mb-2">
            {trimmed.replace(/^###\s+/, '')}
          </h4>
        );
      }
      // Bullet points (- or * or •)
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || trimmed.startsWith('• ')) {
        const bulletText = trimmed.replace(/^[-*•]\s+/, '');
        return (
          <li key={idx} className="flex items-start space-x-2.5 my-1.5 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0"></span>
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(bulletText) }} />
          </li>
        );
      }
      // Empty line
      if (trimmed === '') {
        return <div key={idx} className="h-2"></div>;
      }
      // Standard paragraph
      return (
        <p key={idx} className="my-2.5 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
          <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }} />
        </p>
      );
    });
  };

  // Helper for bold and code tags inline
  const formatInlineMarkdown = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-slate-100">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic text-slate-800 dark:text-slate-200">$1</em>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 text-xs font-mono">$1</code>');
  };

  return (
    <div className="w-full space-y-6 animate-fadeIn">
      {/* Top Header Card with Meta Information */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              <CheckCircle className="w-3.5 h-3.5" />
              Summary Ready
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs uppercase tracking-wider font-semibold text-indigo-600 dark:text-indigo-400">
              {summaryLength} • {summaryStyle}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-2 truncate max-w-xl" title={fileName}>
            {fileName}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mt-1.5">
            <span className="flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
            </span>
            {wordCount > 0 && (
              <span className="flex items-center gap-1">
                <AlignLeft className="w-3.5 h-3.5 text-slate-400" />
                ~{wordCount.toLocaleString()} words extracted
              </span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center flex-wrap gap-2.5">
          <button
            onClick={handleCopy}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border shadow-sm ${
              copied
                ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800'
                : 'bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={handleDownloadTxt}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download TXT</span>
          </button>

          <button
            onClick={onStartNew}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md shadow-indigo-500/20 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Start New Document</span>
          </button>
        </div>
      </div>

      {/* Main Summary Document Content */}
      <div className="p-6 sm:p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="prose dark:prose-invert max-w-none">
          <div className="flex items-center space-x-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Executive AI Summary
            </h3>
          </div>

          <div className="text-slate-700 dark:text-slate-300">
            {renderFormattedSummary(summary)}
          </div>
        </div>
      </div>
    </div>
  );
}
