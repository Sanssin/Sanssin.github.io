"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Bug, ExternalLink, Code2 } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-20 bg-slate-900/30">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-100">Projects</h2>
        <div className="h-[1px] bg-slate-800 flex-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {portfolioData.projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1, type: "spring", bounce: 0.4 }}
            whileHover={{ y: -8 }}
            className={`group relative bg-slate-900 border border-slate-800 rounded-xl p-8 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 transition-all flex flex-col ${
              project.featured ? "lg:col-span-2 bg-slate-800/30" : ""
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-accent font-mono text-sm mb-1">{project.category}</p>
                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-400 mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-mono">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              {"demoLink" in project && project.demoLink && (
                <a href={project.demoLink as string} target="_blank" rel="noreferrer" className="px-4 py-2 bg-accent/10 text-accent hover:bg-accent hover:text-slate-900 border border-accent rounded font-mono text-sm transition-colors flex items-center gap-2">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
              {project.link && project.link !== "#" && (
                <a href={project.link} target="_blank" rel="noreferrer" className="px-4 py-2 border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white rounded font-mono text-sm transition-colors flex items-center gap-2">
                  <Code2 size={16} /> Source Code
                </a>
              )}
            </div>

            {/* Honest Debugging Note */}
            <div className="mt-auto p-4 bg-slate-950/50 border border-red-900/30 rounded text-sm text-slate-400 flex items-start gap-3">
              <Bug className="text-red-400 shrink-0 mt-0.5" size={16} />
              <p className="italic">"{project.whatWentWrong}"</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
