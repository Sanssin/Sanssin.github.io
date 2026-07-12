"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Award, Calendar, Building2 } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6 md:px-20 bg-slate-900/30">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, type: "spring" }}
        className="flex items-center gap-4 mb-12"
      >
        <h2 className="text-3xl font-bold text-slate-100">Training & Certifications</h2>
        <div className="h-[1px] bg-slate-800 flex-1" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {portfolioData.certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group relative bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-slate-600 hover:shadow-xl hover:shadow-accent/5 transition-all flex flex-col"
          >
            <div className="bg-slate-800/50 p-4 rounded-lg flex items-center justify-center w-16 h-16 mb-6">
              <Award className="text-accent" size={28} />
            </div>
            
            <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-accent transition-colors">
              {cert.name}
            </h3>
            
            {/* @ts-expect-error - description is optional */}
            {cert.description && (
              <p className="text-slate-400 mb-6">{cert.description as string}</p>
            )}

            <div className="mt-auto pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm font-mono text-slate-500">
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
      </div>
    </section>
  );
}
