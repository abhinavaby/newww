import React, { useEffect, useState } from 'react';
import { FileSearch, Sparkles, BrainCircuit, CheckCircle2, Cpu } from 'lucide-react';

const steps = [
  { id: 1, label: 'Reading document', desc: 'Parsing binary stream & structure' },
  { id: 2, label: 'Extracting content', desc: 'Cleaning whitespace & tokenizing text' },
  { id: 3, label: 'Understanding key points', desc: 'Analyzing semantic concepts with AI' },
  { id: 4, label: 'Generating summary', desc: 'Synthesizing tailored insights & style' }
];

export default function LoadingAnimation() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto p-8 sm:p-10 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl backdrop-blur-xl text-center animate-fadeIn">
      {/* Orb Animation */}
      <div className="relative mx-auto w-24 h-24 mb-8 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-25 blur-xl animate-pulse"></div>
        <div className="absolute inset-2 rounded-full border-2 border-dashed border-indigo-500/40 animate-spin" style={{ animationDuration: '8s' }}></div>
        <div className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 animate-float">
          <BrainCircuit className="w-8 h-8 animate-pulse" />
        </div>
      </div>

      {/* Main Title */}
      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
        Analyzing your document...
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
        Please hold on while our AI reads, extracts, and summarizes your content.
      </p>

      {/* Step Progress List */}
      <div className="space-y-3.5 text-left">
        {steps.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          const isUpcoming = idx > currentStepIndex;

          return (
            <div
              key={step.id}
              className={`flex items-center space-x-3.5 p-3 rounded-xl transition-all duration-300 ${
                isCurrent
                  ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/80 translate-x-1'
                  : isDone
                  ? 'bg-slate-50 dark:bg-slate-800/40 border border-transparent opacity-80'
                  : 'bg-transparent border border-transparent opacity-40'
              }`}
            >
              <div className="shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : isCurrent ? (
                  <div className="w-5 h-5 rounded-full border-2 border-indigo-600 dark:border-indigo-400 border-t-transparent animate-spin" />
                ) : (
                  <div className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-[10px] text-slate-400">
                    {step.id}
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className={`text-sm font-semibold truncate ${
                  isCurrent 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : isDone 
                    ? 'text-slate-700 dark:text-slate-300' 
                    : 'text-slate-400 dark:text-slate-500'
                }`}>
                  {step.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {step.desc}
                </p>
              </div>

              {isCurrent && (
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 animate-pulse">
                  Processing
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
