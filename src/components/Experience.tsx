"use client";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const [visibleCount, setVisibleCount] = useState(4);
  const displayedExperience = portfolioData.experience.slice(0, visibleCount);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-20 px-6 md:px-20 relative">
      <div className="flex items-center gap-4 mb-20">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Experience</h2>
        <div className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
      </div>

      <div ref={containerRef} className="relative max-w-4xl mx-auto">
        {/* Glowing Line */}
        <div className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800">
          <motion.div 
            className="absolute top-0 w-full bg-accent shadow-[0_0_15px_#00ffcc] origin-top rounded-full"
            style={{ height: lineHeight }}
          />
        </div>

        <div className="flex flex-col gap-12">
          <AnimatePresence>
            {displayedExperience.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  layout
                  key={exp.period + exp.role}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                className={`group relative flex flex-col md:flex-row items-start md:items-center ${isEven ? "md:flex-row-reverse" : ""}`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-[32px] h-[32px] rounded-full bg-white dark:bg-slate-950 border-4 border-slate-200 dark:border-slate-800 flex items-center justify-center z-10 transition-colors duration-300 group-hover:border-accent">
                  <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700 group-hover:bg-accent transition-colors duration-300 shadow-[0_0_10px_transparent] group-hover:shadow-[0_0_10px_#00ffcc]" />
                </div>
                
                {/* Content */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pl-16" : "md:pr-16 md:text-right"}`}>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-xl group-hover:border-accent/50 group-hover:shadow-[0_0_30px_rgba(0,255,204,0.1)] transition-all duration-300">
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-mono rounded-full bg-accent/10 text-accent border border-accent/20">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-1 group-hover:text-accent transition-colors duration-300">{exp.role}</h3>
                    <p className="text-slate-600 dark:text-slate-400 font-mono text-sm">{exp.company}</p>
                    {exp.highlights && (
                      <ul className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                        {exp.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {portfolioData.experience.length > visibleCount && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 flex justify-center relative z-20"
        >
          <button 
            onClick={() => setVisibleCount(prev => prev + 4)}
            className="px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full font-mono text-sm text-slate-700 dark:text-slate-300 hover:border-accent hover:text-accent dark:hover:text-accent shadow-sm hover:shadow-[0_0_15px_rgba(0,255,204,0.2)] transition-all"
          >
            Show More Experience
          </button>
        </motion.div>
      )}
    </section>
  );
}
