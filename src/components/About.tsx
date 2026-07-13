"use client";
import { portfolioData } from "@/data/portfolio";
import { Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const { story, quickFacts } = portfolioData.about;

  return (
    <section id="about" className="py-24 px-6 md:px-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10 transform translate-x-1/2 -translate-y-1/2" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">About Me</h2>
          <div className="h-[1px] bg-gradient-to-r from-slate-700 to-transparent flex-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          {/* Story Side */}
          <div className="space-y-6 text-slate-700 dark:text-slate-300 text-lg leading-relaxed relative">
            {/* Giant quote mark decoration */}
            <div className="absolute -left-8 -top-10 text-8xl text-slate-200 dark:text-slate-800 font-serif opacity-30 select-none">&ldquo;</div>
            
            {story.split('\n\n').map((paragraph, i) => (
              <p key={i} className="relative z-10">{paragraph}</p>
            ))}
          </div>

          {/* Terminal Side */}
          <div className="bg-slate-50 dark:bg-[#0A0A0A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-2xl font-mono text-sm relative group">
            {/* Terminal Header */}
            <div className="bg-slate-100/80 dark:bg-slate-900/80 px-4 py-3 flex items-center border-b border-slate-200 dark:border-slate-800/80">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80 group-hover:bg-red-500 transition-colors"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 group-hover:bg-yellow-500 transition-colors"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80 group-hover:bg-green-500 transition-colors"></div>
              </div>
              <div className="flex-1 flex justify-center text-xs text-slate-500 select-none">
                nur_ihsanudin@macbook:~
              </div>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-3 mb-8 text-accent">
                <Terminal size={18} />
                <span className="font-bold tracking-wider">./system_info.sh</span>
              </div>
              <ul className="space-y-5 text-slate-700 dark:text-slate-300">
                {quickFacts.map((fact, index) => {
                  // Bold the label if it has a colon
                  const hasColon = fact.includes(': ');
                  if (hasColon) {
                    const [label, ...rest] = fact.split(': ');
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent/70 mt-0.5 select-none">❯</span>
                        <span>
                          <strong className="text-slate-900 dark:text-slate-100">{label}:</strong> {rest.join(': ')}
                        </span>
                      </li>
                    );
                  }
                  
                  return (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-accent/70 mt-0.5 select-none">❯</span>
                      <span>{fact}</span>
                    </li>
                  );
                })}
              </ul>
              
              {/* Blinking cursor */}
              <div className="mt-8 flex items-center gap-2 text-accent animate-pulse select-none">
                <span>█</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
