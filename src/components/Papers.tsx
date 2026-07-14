"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { FileText, Link as LinkIcon } from "lucide-react";
import dynamic from "next/dynamic";

const PdfViewerModal = dynamic(() => import("./PdfViewerModal"), {
  ssr: false,
});
export default function Papers() {
  const [selectedPdf, setSelectedPdf] = useState<{ url: string; title: string } | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const displayedPapers = portfolioData.papers.slice(0, visibleCount);

  return (
    <section id="papers" className="py-20 px-6 md:px-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Papers & Writing</h2>
        <div className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
      </div>

      <div className="space-y-6">
        <AnimatePresence>
          {displayedPapers.map((paper, index) => (
            <motion.div
              layout
              key={paper.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, type: "spring", bounce: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="flex flex-col md:flex-row gap-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all"
            >
              <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg flex items-center justify-center shrink-0 w-16 h-16">
                <FileText className="text-accent" size={24} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-mono">
                    {paper.type}
                  </span>
                  {"language" in paper && paper.language && (
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-mono">
                      {paper.language}
                    </span>
                  )}
                  {"doi" in paper && (paper as any).doi && (
                    <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                      <LinkIcon size={12} /> {(paper as any).doi}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">{paper.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{paper.summary}</p>
                
                {paper.pdfLink && paper.pdfLink !== "#" ? (
                  <button 
                    onClick={() => setSelectedPdf({ url: paper.pdfLink, title: paper.title })}
                    className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors flex items-center gap-2"
                  >
                    Read More (Preview)
                  </button>
                ) : (
                  <span className="text-sm text-slate-500 italic">Document not available yet</span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {portfolioData.papers.length > visibleCount && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 flex justify-center"
        >
          <button 
            onClick={() => setVisibleCount(prev => prev + 4)}
            className="px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full font-mono text-sm text-slate-700 dark:text-slate-300 hover:border-accent hover:text-accent dark:hover:text-accent shadow-sm hover:shadow-[0_0_15px_rgba(0,255,204,0.2)] transition-all"
          >
            Show More Papers
          </button>
        </motion.div>
      )}

      <PdfViewerModal
        isOpen={!!selectedPdf}
        fileUrl={selectedPdf?.url || ""}
        title={selectedPdf?.title || ""}
        onClose={() => setSelectedPdf(null)}
      />
    </section>
  );
}
