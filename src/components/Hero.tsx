"use client";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const { greeting, headline, subline, roles } = portfolioData.hero;
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section className="min-h-screen flex flex-col lg:flex-row justify-center items-center px-6 md:px-20 py-20 relative overflow-hidden gap-12 pt-32 lg:pt-20">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -z-10" />

      {/* Left Column: Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 max-w-3xl"
      >
        <p className="text-accent font-mono mb-4 text-lg md:text-xl">
          {greeting}
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-slate-900 dark:text-slate-100">
          {headline}
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-4">
          {subline}
        </p>
        <div className="text-accent font-mono text-lg md:text-xl h-8 mb-10 flex items-center">
          <span>&gt; </span>
          <motion.span
            key={currentRoleIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="ml-2"
          >
            {roles[currentRoleIndex]}
          </motion.span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="ml-1 w-2 h-5 bg-accent inline-block"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <a href="#projects" className="px-6 py-3 bg-accent text-slate-950 font-semibold rounded hover:bg-accent-hover transition-colors shadow-[0_0_15px_rgba(0,255,204,0.3)]">
            View Projects
          </a>
          <a href="/docs/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-slate-800/50 dark:bg-slate-900 text-accent border border-accent hover:bg-accent/10 font-semibold rounded transition-colors flex items-center gap-2">
            Download Resume
          </a>
          <a href="#papers" className="px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 text-slate-700 dark:text-slate-300 rounded transition-colors">
            Read Papers
          </a>
        </div>
      </motion.div>

      {/* Right Column: Profile Photo with Glow Trick */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 w-full max-w-md relative flex justify-center items-center"
      >
        {/* The intense glow trick to hide the white fringes */}
        <div className="absolute inset-0 bg-accent/30 blur-[80px] rounded-full scale-90 mix-blend-screen" />
        
        <div className="relative w-full aspect-square drop-shadow-[0_0_15px_rgba(0,255,204,0.5)]">
          <Image 
            src="/images/profile.png" 
            alt="Nur Ihsanudin" 
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain object-bottom"
            priority
          />
        </div>
      </motion.div>
    </section>
  );
}
