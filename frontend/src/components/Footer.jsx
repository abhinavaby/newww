import React from 'react';
import { Sparkles, ShieldCheck, Zap, Lock } from 'lucide-react';

export default function Footer({ setActivePage }) {
  return (
    <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-[#0B0F19]/50 backdrop-blur-sm mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-base text-slate-900 dark:text-white">
                AI DocSummarizer
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Transform extensive PDFs and text documents into clear, actionable summaries with high-speed intelligence and zero data retention.
            </p>
            <div className="flex items-center space-x-4 pt-1 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                Zero Document Retention
              </span>
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-indigo-500" />
                Backend-Isolated Secrets
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  onClick={() => {
                    setActivePage('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  Home / Upload
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  About & Architecture
                </button>
              </li>
            </ul>
          </div>

          {/* Tech stack */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">React + Vite</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Tailwind CSS</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">Node + Express</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">OpenAI API</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">pdf-parse</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} AI DocSummarizer. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with modern web standards and security best practices.
          </p>
        </div>
      </div>
    </footer>
  );
}
