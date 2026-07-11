"use client";
import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Configure pdfjs worker to load from unpkg
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PdfViewerModalProps {
  fileUrl: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export default function PdfViewerModal({ fileUrl, isOpen, onClose, title }: PdfViewerModalProps) {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [containerWidth, setContainerWidth] = useState<number>(800);

  useEffect(() => {
    // Lock scroll when modal is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setPageNumber(1);
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // Adjust width based on screen size
  useEffect(() => {
    const updateWidth = () => {
      const screenWidth = window.innerWidth;
      // max-w-5xl is 1024px. Padding is p-4 or p-6 on wrapper, plus p-4 sm:p-8 on content area.
      // Total horizontal padding is roughly 64px to 100px.
      const padding = screenWidth < 640 ? 64 : 128;
      const availableWidth = Math.min(1024, screenWidth) - padding;
      setContainerWidth(availableWidth);
    };
    
    if (isOpen) {
      updateWidth();
      window.addEventListener("resize", updateWidth);
      return () => window.removeEventListener("resize", updateWidth);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative flex flex-col w-full max-w-5xl h-full max-h-[90vh] bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <h3 className="font-bold text-slate-200 truncate pr-4">{title}</h3>
          <div className="flex items-center gap-4 shrink-0">
            <a 
              href={fileUrl} 
              download 
              className="p-2 text-slate-400 hover:text-accent transition-colors"
              title="Download PDF"
            >
              <Download size={20} />
            </a>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-red-400 transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-800/30 p-4 sm:p-8 flex justify-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Document
            file={fileUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="text-accent font-mono animate-pulse flex items-center h-full">
                Loading Document...
              </div>
            }
            error={
              <div className="text-red-400">
                Failed to load PDF.
              </div>
            }
            className="flex flex-col items-center"
          >
            <Page 
              pageNumber={pageNumber} 
              width={containerWidth} 
              className="shadow-xl"
              renderAnnotationLayer={false}
              renderTextLayer={false}
            />
          </Document>
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-center gap-6 px-6 py-4 border-t border-slate-800 bg-slate-950/50">
          <button
            onClick={() => setPageNumber(p => Math.max(1, p - 1))}
            disabled={pageNumber <= 1}
            className="p-2 bg-slate-800 rounded disabled:opacity-50 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="font-mono text-sm text-slate-400 min-w-[100px] text-center">
            Page {pageNumber} of {numPages || "--"}
          </span>
          <button
            onClick={() => setPageNumber(p => Math.min(numPages || p, p + 1))}
            disabled={pageNumber >= (numPages || 1)}
            className="p-2 bg-slate-800 rounded disabled:opacity-50 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
