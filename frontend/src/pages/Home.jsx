import React, { useState } from 'react';
import axios from 'axios';
import { 
  Sparkles, 
  FileText, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Sliders, 
  ArrowRight, 
  AlertCircle,
  Clock,
  Cpu,
  RefreshCw
} from 'lucide-react';
import UploadBox from '../components/UploadBox';
import FilePreview from '../components/FilePreview';
import LoadingAnimation from '../components/LoadingAnimation';
import SummaryPanel from '../components/SummaryPanel';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [summaryLength, setSummaryLength] = useState('medium');
  const [summaryStyle, setSummaryStyle] = useState('simple');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [summaryResult, setSummaryResult] = useState(null);

  const handleFileSelected = (file) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError(null);
    setSummaryResult(null);
  };

  const handleStartNew = () => {
    setSelectedFile(null);
    setSummaryResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSummarize = async () => {
    if (!selectedFile) return;

    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('summaryLength', summaryLength);
    formData.append('summaryStyle', summaryStyle);

    try {
      // API base URL: from Vite proxy or environment variable
      const apiBase = import.meta.env.VITE_API_BASE_URL || '';
      const response = await axios.post(`${apiBase}/api/summarize`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.data && response.data.success) {
        setSummaryResult(response.data);
      } else {
        throw new Error(response.data?.error || 'Failed to generate summary.');
      }
    } catch (err) {
      console.error('Summarize error:', err);
      const message =
        err.response?.data?.error ||
        err.message ||
        'Unable to connect to the backend server. Please make sure the server is running.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToUpload = () => {
    const el = document.getElementById('upload-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Section */}
      <section className="relative pt-6 sm:pt-12 text-center max-w-4xl mx-auto px-4">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none -z-10" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/80 text-xs font-semibold text-indigo-700 dark:text-indigo-300 mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>Next-Gen Document Intelligence</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6">
          Turn Long Documents Into{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 dark:from-indigo-400 dark:via-purple-300 dark:to-pink-400 bg-clip-text text-transparent">
            Simple Summaries
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Upload a PDF and let AI transform hundreds of pages into clear, concise insights in seconds.
        </p>

        {/* Primary CTA */}
        {!selectedFile && !summaryResult && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12">
            <button
              onClick={scrollToUpload}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Upload Your Document</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Creative Document / AI Illustration using CSS & Icons */}
        {!summaryResult && !isLoading && (
          <div className="relative max-w-lg mx-auto mb-10 p-6 rounded-3xl bg-gradient-to-b from-white/90 to-slate-50/50 dark:from-slate-900/90 dark:to-slate-950/50 border border-slate-200/80 dark:border-slate-800/80 shadow-xl backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              {/* Document side */}
              <div className="flex-1 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-2">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">50+ Page PDF</span>
                <span className="text-[10px] text-slate-400">Raw complex text</span>
              </div>

              {/* Transformation arrow */}
              <div className="flex flex-col items-center justify-center px-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md animate-pulse">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-[9px] uppercase font-bold text-indigo-500 mt-1">AI Engine</span>
              </div>

              {/* Summary side */}
              <div className="flex-1 p-3.5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Crisp Summary</span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">95% Time Saved</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main Workspace Section */}
      <section id="upload-section" className="max-w-3xl mx-auto px-4 scroll-mt-24">
        {/* Error Alert Box */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300 flex items-start space-x-3 text-sm shadow-sm animate-fadeIn">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold">Processing Failed</p>
              <p className="mt-0.5 text-xs text-red-600 dark:text-red-400">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-red-100 dark:bg-red-900/40 hover:bg-red-200 dark:hover:bg-red-900/70 transition-colors"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Dynamic Workflow Rendering */}
        {isLoading ? (
          <LoadingAnimation />
        ) : summaryResult ? (
          <SummaryPanel summaryData={summaryResult} onStartNew={handleStartNew} />
        ) : selectedFile ? (
          <FilePreview
            file={selectedFile}
            onRemove={handleRemoveFile}
            summaryLength={summaryLength}
            setSummaryLength={setSummaryLength}
            summaryStyle={summaryStyle}
            setSummaryStyle={setSummaryStyle}
            onStartSummarize={handleSummarize}
            isLoading={isLoading}
          />
        ) : (
          <UploadBox onFileSelected={handleFileSelected} onError={(msg) => setError(msg)} />
        )}
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-6xl mx-auto px-4 pt-8">
        <div className="text-center mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            Why Professionals Choose AI DocSummarizer
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Engineered for precision, high cost efficiency, and absolute privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
              <Cpu className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-2">
              Smart Map-Reduce Chunking
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Long documents are automatically broken into overlapping, token-safe segments and synthesized cleanly to keep OpenAI API costs minimal.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4">
              <Sliders className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-2">
              4 Customizable Tone Styles
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Switch effortlessly between Simple, Academic, Professional, or Bulleted summaries with customizable length profiles.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-2">
              Stateless &amp; Private
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Files are parsed directly in volatile memory and never stored in any database or disk storage. Your secrets remain strictly on the backend.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
