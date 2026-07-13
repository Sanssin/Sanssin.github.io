"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Award, Calendar, Building2 } from "lucide-react";

export default function Certifications() {
  const [visibleCount, setVisibleCount] = useState(6);
  const displayedCerts = portfolioData.certifications.slice(0, visibleCount);

  return (
    <section id="certifications" className="py-20 px-6 md:px-20 bg-slate-50 dark:bg-slate-900/30">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, type: "spring" }}
        className="flex items-center gap-4 mb-12"
      >
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Training & Certifications</h2>
        <div className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
      </motion.div>
      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimatePresence>
          {displayedCerts.map((cert, index) => (
            <motion.div
              layout
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-xl hover:shadow-accent/5 transition-all flex flex-col"
            >
            <div className="bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg flex items-center justify-center w-16 h-16 mb-6">
              <Award className="text-accent" size={28} />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3 group-hover:text-accent transition-colors">
              {cert.name}
            </h3>
            
            {cert.description && (
              <p className="text-slate-600 dark:text-slate-400 mb-6">{cert.description}</p>
            )}

            <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800/50 flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <Building2 size={16} className="text-accent" />
                <span>{cert.issuer}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-accent" />
                <span>{cert.date}</span>
              </div>
            </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {portfolioData.certifications.length > visibleCount && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 flex justify-center"
        >
          <button 
            onClick={() => setVisibleCount(prev => prev + 6)}
            className="px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full font-mono text-sm text-slate-700 dark:text-slate-300 hover:border-accent hover:text-accent dark:hover:text-accent shadow-sm hover:shadow-[0_0_15px_rgba(0,255,204,0.2)] transition-all"
          >
            Show More Certifications
          </button>
        </motion.div>
      )}
    </section>
  );
}
