"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { FileText, Link as LinkIcon } from "lucide-react";
import dynamic from "next/dynamic";

const PdfViewerModal = dynamic(() => import("./PdfViewerModal"), {
  ssr: false,
});
export default function Papers() {
  const [selectedPdf, setSelectedPdf] = useState<{ url: string; title: string } | null>(null);

  return (
    <section id="papers" className="py-20 px-6 md:px-20">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-100">Papers & Writing</h2>
        <div className="h-[1px] bg-slate-800 flex-1" />
      </div>

      <div className="space-y-6">
        {portfolioData.papers.map((paper, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col md:flex-row gap-6 bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-slate-700 transition-colors"
          >
            <div className="bg-slate-800/50 p-4 rounded-lg flex items-center justify-center shrink-0 w-16 h-16">
              <FileText className="text-accent" size={24} />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-mono">
                  {paper.type}
                </span>
                {paper.doi && (
                  <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                    <LinkIcon size={12} /> {paper.doi}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{paper.title}</h3>
              <p className="text-slate-400 mb-4">{paper.summary}</p>
              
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
      </div>

      <PdfViewerModal
        isOpen={!!selectedPdf}
        fileUrl={selectedPdf?.url || ""}
        title={selectedPdf?.title || ""}
        onClose={() => setSelectedPdf(null)}
      />
    </section>
  );
}
