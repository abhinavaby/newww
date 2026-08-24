import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Lock, 
  UploadCloud, 
  FileText, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  ArrowRight 
} from 'lucide-react';

export default function About({ setActivePage }) {
  const steps = [
    {
      step: '01',
      title: 'Upload Document',
      desc: 'Drag and drop your PDF or TXT file up to 10 MB. Files are ingested into isolated, non-persistent memory.',
      icon: UploadCloud
    },
    {
      step: '02',
      title: 'Extract & Clean',
      desc: 'Our Node.js engine strips formatting artifacts, detects image-only scans, and creates clean, normalized text blocks.',
      icon: FileText
    },
    {
      step: '03',
      title: 'Chunk & Analyze',
      desc: 'Token-aware chunking breaks large documents into semantic pieces, running map-reduce summarization to minimize OpenAI costs.',
      icon: Cpu
    },
    {
      step: '04',
      title: 'Synthesize & Deliver',
      desc: 'OpenAI models craft the final summary tailored to your chosen tone and length, instantly ready for export or copy.',
      icon: Sparkles
    }
  ];

  const features = [
    {
      title: 'AI-Powered Summarization',
      desc: 'Uses modern OpenAI models (like GPT-4o-mini) to generate high-fidelity, accurate, and hallucination-free document synopses.',
      icon: Sparkles
    },
    {
      title: 'Multiple Summary Styles & Tones',
      desc: 'Choose between Simple English, Academic Analysis, Professional Executive Briefs, or Scannable Bullet Points across 3 length tiers.',
      icon: Layers
    },
    {
      title: 'Lightning Fast Processing',
      desc: 'Optimized parsing pipelines deliver structured document insights in seconds without unnecessary roundtrips.',
      icon: Zap
    },
    {
      title: 'Zero Permanent Storage',
      desc: 'Your documents exist in memory only during active processing. No database or cloud storage ever retains your files.',
      icon: ShieldCheck
    },
    {
      title: 'Secure API Architecture',
      desc: 'OpenAI API keys and credentials are completely isolated within backend environment variables, never accessible to the browser.',
      icon: Lock
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-16 animate-fadeIn">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/80 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>About AI DocSummarizer</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Intelligent Document Synthesis Without Complexity
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          AI DocSummarizer was built to save hours of reading by distilling long PDFs, research papers, reports, and manuals into crystal-clear insights.
        </p>
      </div>

      {/* How it Works */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            How It Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            From raw document to executive summary in 4 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Features Showcase */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Key Architecture Features
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Built from the ground up for production readiness, cost efficiency, and data safety.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-base text-slate-900 dark:text-slate-100 mb-2">
                  {feat.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Security Statement Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-indigo-900/10 via-purple-900/10 to-pink-900/10 border border-indigo-200 dark:border-indigo-900/50 text-center space-y-4">
        <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto" />
        <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Our Privacy &amp; Security Commitment
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
          We believe document analysis should be safe and private. Uploaded documents are processed entirely in transient RAM and discarded immediately. No OpenAI API keys are ever shipped to client browsers.
        </p>
        <div className="pt-2">
          <button
            onClick={() => {
              setActivePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md transition-all"
          >
            <span>Try It With a Document</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
