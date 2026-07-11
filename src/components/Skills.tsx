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
    <section id="skills" className="py-20 px-6 md:px-20 bg-slate-900/30">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-100">Skills</h2>
        <div className="h-[1px] bg-slate-800 flex-1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <h3 className="text-lg font-bold text-slate-200 mb-4 font-mono">{cat.title}</h3>
            <div className="flex flex-col gap-3">
              {cat.data.map((skill, sIdx) => (
                <div 
                  key={sIdx} 
                  className={`flex items-center gap-3 ${cat.dimmed ? "text-slate-500" : "text-slate-300"}`}
                >
                  <span className="text-accent">▹</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
