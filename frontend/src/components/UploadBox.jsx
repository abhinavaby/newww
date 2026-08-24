import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = ['.pdf', '.txt', '.docx', '.doc'];

export default function UploadBox({ onFileSelected, onError }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const validateAndProcessFile = (file) => {
    if (!file) return;

    // 1. Check size
    if (file.size === 0) {
      onError('The selected file is empty. Please upload a document with text content.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      onError(`File size (${(file.size / (1024 * 1024)).toFixed(1)} MB) exceeds the 10 MB limit.`);
      return;
    }

    // 2. Check extension & mimetype
    const fileName = file.name.toLowerCase();
    const isSupported = ALLOWED_EXTENSIONS.some((ext) => fileName.endsWith(ext));

    if (!isSupported) {
      onError('Unsupported file format. Please upload a PDF or TXT document.');
      return;
    }

    // Pass validated file to parent
    onFileSelected(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            fileInputRef.current?.click();
          }
        }}
        aria-label="Upload document drop zone"
        className={`group relative cursor-pointer rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all duration-300 ${
          isDragOver
            ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 scale-[1.01] shadow-xl shadow-indigo-500/10'
            : 'border-slate-300 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 bg-white/70 dark:bg-slate-900/60 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 shadow-sm'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.txt,.docx,.doc,application/pdf,text/plain"
          onChange={handleFileInputChange}
          className="hidden"
          id="file-upload-input"
        />

        {/* Floating icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/10 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shadow-inner">
          <UploadCloud className="h-8 w-8 sm:h-10 sm:w-10 transition-transform duration-300 group-hover:-translate-y-1" />
        </div>

        {/* Text descriptions */}
        <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          {isDragOver ? (
            <span className="text-indigo-600 dark:text-indigo-400">Drop your document here now</span>
          ) : (
            <span>Drop your document here</span>
          )}
        </h3>

        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mb-4">
          or <span className="font-semibold text-indigo-600 dark:text-indigo-400 underline underline-offset-4 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">click to browse</span> from your device
        </p>

        {/* Badge metadata */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 pt-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 font-medium">
            <FileText className="w-3.5 h-3.5 text-indigo-500" />
            PDF &amp; TXT
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 font-medium">
            Max 10 MB
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Zero Storage Retention
          </span>
        </div>
      </div>
    </div>
  );
}
