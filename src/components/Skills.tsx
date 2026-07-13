"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  const { skills } = portfolioData;

  const categories = [
    { title: "Instrumentation & Embedded", data: skills.instrumentation },
    { title: "Web Development", data: skills.web },
    { title: "Data & ML", data: skills.dataML },
    { title: "Currently Learning (Honestly)", data: skills.learning, dimmed: true },
  ];

  return (
    <section id="skills" className="py-20 px-6 md:px-20 bg-slate-50 dark:bg-slate-900/30">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Skills</h2>
        <div className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.15, type: "spring", bounce: 0.5 }}
            className="bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/50 rounded-xl p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:border-accent/30 transition-colors"
          >
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-6 font-mono">{cat.title}</h3>
            <div className="flex flex-col gap-4">
              {cat.data.map((skill, sIdx) => (
                <motion.div 
                  key={sIdx}
                  whileHover={{ x: 5, color: "#64ffda" }}
                  className={`flex items-center gap-3 cursor-default transition-colors ${cat.dimmed ? "text-slate-500" : "text-slate-700 dark:text-slate-300"}`}
                >
                  <span className="text-accent/70 text-sm">▹</span>
                  <span>{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
