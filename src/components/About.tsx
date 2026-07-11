"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Terminal } from "lucide-react";

export default function About() {
  const { story, quickFacts } = portfolioData.about;

  return (
    <section id="about" className="py-20 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-4 mb-10">
          <h2 className="text-3xl font-bold text-slate-100">About Me</h2>
          <div className="h-[1px] bg-slate-800 flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Story */}
          <div className="text-slate-400 text-lg leading-relaxed">
            <p>{story}</p>
          </div>

          {/* Quick Facts Grid */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 text-accent">
              <Terminal size={18} />
              <span>system.info()</span>
            </div>
            <ul className="space-y-4 text-slate-300">
              {quickFacts.map((fact, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-accent mt-1">▹</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
