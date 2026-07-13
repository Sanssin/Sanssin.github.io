"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Bug, ExternalLink, Code2 } from "lucide-react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const [hoveredImages, setHoveredImages] = useState<string[] | null>(null);
  const [deckImages, setDeckImages] = useState<string[]>([]);

  useEffect(() => {
    if (hoveredImages) {
      setDeckImages(hoveredImages);
      const interval = setInterval(() => {
        setDeckImages((prev) => [prev[1], prev[2], prev[0]]);
      }, 1500);
      return () => clearInterval(interval);
    } else {
      setDeckImages([]);
    }
  }, [hoveredImages]);

  // Floating Image Mouse Tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Apply spring physics for smooth following effect
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    // Center horizontally, place ABOVE the cursor
    mouseX.set(e.clientX - 140); 
    mouseY.set(e.clientY - 210);
  };
  const categories = ["All", "Web Development", "Machine Learning", "Embedded & IoT"];

  const filteredProjects = portfolioData.projects.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  const displayedProjects = filteredProjects.slice(0, visibleCount);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(8);
  };

  return (
    <section 
      id="projects" 
      className="py-20 px-6 md:px-20 bg-slate-50 dark:bg-slate-900/30 relative"
      onMouseMove={handleMouseMove}
    >
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Projects</h2>
        <div className="h-[1px] bg-slate-200 dark:bg-slate-800 flex-1" />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-4 py-2 rounded-full text-sm font-mono transition-all ${
              activeCategory === cat
                ? "bg-accent text-slate-950 font-bold shadow-[0_0_15px_rgba(0,255,204,0.3)]"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-accent border border-slate-200 dark:border-slate-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {displayedProjects.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(5px)" }}
              transition={{ duration: 0.3, type: "tween", ease: "easeInOut" }}
            whileHover={{ y: -8 }}
            className={`group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 transition-all flex flex-col ${
              project.featured ? "lg:col-span-2 bg-slate-50 dark:bg-slate-800/30" : ""
            }`}
            onMouseEnter={() => setHoveredImages([
              `https://picsum.photos/seed/${project.id}1/600/400`,
              `https://picsum.photos/seed/${project.id}2/600/400`,
              `https://picsum.photos/seed/${project.id}3/600/400`
            ])}
            onMouseLeave={() => setHoveredImages(null)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1 pr-4">
                <p className="text-accent font-mono text-sm mb-1">{project.category}</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
              </div>
              {"period" in project && project.period && (
                <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full text-xs font-mono shrink-0 border border-slate-200 dark:border-slate-700">
                  {project.period as string}
                </span>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-400 mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-mono">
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
                <a href={project.link} target="_blank" rel="noreferrer" className="px-4 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-500 hover:text-slate-900 dark:hover:text-white rounded font-mono text-sm transition-colors flex items-center gap-2">
                  <Code2 size={16} /> Source Code
                </a>
              )}
            </div>

            {/* Honest Debugging Note */}
            <div className="mt-auto p-4 bg-red-50/50 dark:bg-slate-950/50 border border-red-200 dark:border-red-900/30 rounded text-sm text-slate-600 dark:text-slate-400 flex items-start gap-3">
              <Bug className="text-red-400 shrink-0 mt-0.5" size={16} />
              <p className="italic">"{project.whatWentWrong}"</p>
            </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length > visibleCount && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 flex justify-center"
        >
          <button 
            onClick={() => setVisibleCount(prev => prev + 8)}
            className="px-8 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full font-mono text-sm text-slate-700 dark:text-slate-300 hover:border-accent hover:text-accent dark:hover:text-accent shadow-sm hover:shadow-[0_0_15px_rgba(0,255,204,0.2)] transition-all flex items-center gap-2"
          >
            Show More Projects
          </button>
        </motion.div>
      )}

      {/* Floating Hover Images (Rotating Fan-out Deck) */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          x: smoothX,
          y: smoothY,
          pointerEvents: "none",
          zIndex: 100, // Make sure it sits above cards but under modal/navbar
        }}
        className="hidden md:block" // Only show on desktop since mobile doesn't have a cursor
      >
        <AnimatePresence>
          {deckImages.map((img, index) => {
            // Fan-out animation configuration
            const rotations = [-15, 0, 15];
            const xOffsets = [-70, 0, 70];
            const yOffsets = [20, 0, 20];
            const zIndices = [10, 30, 10]; // Middle image on top
            const scales = [0.85, 1, 0.85]; // Middle image is largest

            return (
              <motion.div
                key={img}
                layout // Smoothly animate position swaps
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                animate={{ 
                  opacity: 1, 
                  scale: scales[index], 
                  rotate: rotations[index], 
                  x: xOffsets[index], 
                  y: yOffsets[index] 
                }}
                exit={{ opacity: 0, scale: 0.5, y: 50 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 25, 
                }}
                className="absolute top-0 left-0 w-[280px] h-[180px] rounded-xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-2 border-accent/30 bg-slate-900"
                style={{ 
                  zIndex: zIndices[index],
                  transformOrigin: "center bottom"
                }}
              >
                <img src={img} alt="Project Preview" className="w-full h-full object-cover opacity-90" />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
