"use client";
import { useEffect } from "react";
import { X, Download } from "lucide-react";

interface PdfViewerModalProps {
  fileUrl: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function PdfViewerModal({ fileUrl, isOpen, onClose, title }: PdfViewerModalProps) {
  useEffect(() => {
    // Lock scroll when modal is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      document.dispatchEvent(new CustomEvent("show-custom-cursor"));
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-800/50 dark:bg-slate-950/90 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative flex flex-col w-full max-w-5xl h-full max-h-[90vh] bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 truncate pr-4">{title}</h3>
          <div className="flex items-center gap-4 shrink-0">
            <a 
              href={fileUrl} 
              download 
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-accent transition-colors"
              title="Download PDF"
            >
              <Download size={20} />
            </a>
            <button 
              onClick={onClose}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content Area - Native PDF Viewer */}
        <iframe 
          src={`${fileUrl}#toolbar=0`} 
          className="w-full flex-1 border-none bg-slate-100 dark:bg-slate-800/30"
          title={title}
          onMouseEnter={() => document.dispatchEvent(new CustomEvent("hide-custom-cursor"))}
          onMouseLeave={() => document.dispatchEvent(new CustomEvent("show-custom-cursor"))}
        />
      </div>
    </div>
  );
}
