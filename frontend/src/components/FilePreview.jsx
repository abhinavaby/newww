import React from 'react';
import { 
  FileText, 
  Trash2, 
  Sparkles, 
  Sliders, 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  ListChecks, 
  Check 
} from 'lucide-react';

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export default function FilePreview({
  file,
  onRemove,
  summaryLength,
  setSummaryLength,
  summaryStyle,
  setSummaryStyle,
  onStartSummarize,
  isLoading
}) {
  const lengths = [
    { id: 'short', label: 'Short', desc: '1-2 concise paragraphs' },
    { id: 'medium', label: 'Medium', desc: 'Balanced key takeaways' },
    { id: 'detailed', label: 'Detailed', desc: 'In-depth comprehensive review' }
  ];

  const styles = [
    { 
      id: 'simple', 
      label: 'Simple', 
      icon: BookOpen, 
      desc: 'Plain, jargon-free English for fast understanding' 
    },
    { 
      id: 'academic', 
      label: 'Academic', 
      icon: GraduationCap, 
      desc: 'Scholarly tone focusing on methodologies & research findings' 
    },
    { 
      id: 'professional', 
      label: 'Professional', 
      icon: Briefcase, 
      desc: 'Executive summary with business insights & impact' 
    },
    { 
      id: 'bullet points', 
      label: 'Bullet Points', 
      icon: ListChecks, 
      desc: 'Clean structured bullet lists with bold subheadings' 
    }
  ];

  return (
    <div className="w-full space-y-6 animate-fadeIn">
      {/* File card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm gap-4">
        <div className="flex items-center space-x-4 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <h4 className="font-semibold text-slate-800 dark:text-slate-100 truncate max-w-xs sm:max-w-md" title={file.name}>
              {file.name}
            </h4>
            <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              <span>{formatFileSize(file.size)}</span>
              <span>•</span>
              <span className="uppercase font-medium text-indigo-600 dark:text-indigo-400">
                {file.name.split('.').pop()} Document
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onRemove}
          disabled={isLoading}
          className="self-end sm:self-center flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-200 dark:hover:border-red-900/60 transition-all"
          title="Remove document"
        >
          <Trash2 className="w-4 h-4" />
          <span>Remove</span>
        </button>
      </div>

      {/* Options Panel */}
      <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-200 font-bold text-base pb-2 border-b border-slate-100 dark:border-slate-800">
          <Sliders className="w-5 h-5 text-indigo-500" />
          <span>Customization Settings</span>
        </div>

        {/* Summary Length */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
            Summary Length
          </label>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {lengths.map((len) => {
              const isSelected = summaryLength === len.id;
              return (
                <button
                  key={len.id}
                  type="button"
                  onClick={() => setSummaryLength(len.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 font-semibold shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900'
                  }`}
                >
                  <span className="text-sm font-medium">{len.label}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 hidden sm:block">
                    {len.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary Style */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2.5">
            Summary Style &amp; Tone
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {styles.map((style) => {
              const isSelected = summaryStyle === style.id;
              const Icon = style.icon;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setSummaryStyle(style.id)}
                  className={`flex items-start p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'border-indigo-600 dark:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 shadow-sm ring-1 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className={`p-2 rounded-lg mr-3 shrink-0 ${
                    isSelected 
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-800 dark:text-slate-100">
                        {style.label}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {style.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={onStartSummarize}
            disabled={isLoading}
            className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-700 hover:via-indigo-600 hover:to-purple-700 p-4 text-white font-bold text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.005] active:scale-[0.99] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span>Generate AI Summary</span>
          </button>
        </div>
      </div>
    </div>
  );
}
