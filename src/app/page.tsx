import dynamic from 'next/dynamic';
import Hero from "@/components/Hero";
import About from "@/components/About";

// Lazy load below-the-fold components to drastically reduce initial load time
const Projects = dynamic(() => import("@/components/Projects"));
const Papers = dynamic(() => import("@/components/Papers"));
const Skills = dynamic(() => import("@/components/Skills"));
const Experience = dynamic(() => import("@/components/Experience"));
const Certifications = dynamic(() => import("@/components/Certifications"));
import { Mail } from "lucide-react";

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.5.1-.3.6-1.7-.2-3.5 0 0-1.2-.4-3.9 1.5a13.8 13.8 0 0 0-7 0C6.2 1.5 5 1.9 5 1.9c-.8 1.8-.3 3.2-.2 3.5-.1 1-.5 2.1-1.5 3.5 0 5 3 6.2 6 6.5-.5.4-1 1.1-1 2.5v4" />
    <path d="M9 18c-4.5 1.6-5-2.5-7-3" />
  </svg>
);

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto">
      <Hero />
      <About />
      <Projects />
      <Papers />
      <Experience />
      <Certifications />
      <Skills />
      
      {/* Footer / Contact */}
      <footer id="contact" className="py-20 px-6 md:px-20 text-center border-t border-slate-200 dark:border-slate-900 mt-20">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 mb-8 max-w-2xl mx-auto leading-tight">
          Need someone who can start up a reactor or fix a bug at 2 AM?
        </h2>
        <p className="text-xl text-accent mb-10">I'm your guy.</p>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <a 
            href="mailto:nur.ihsanudin@polteknuklir.ac.id" 
            className="flex items-center gap-2 px-6 py-3 bg-accent text-slate-950 hover:bg-accent-hover font-semibold rounded transition-colors"
          >
            <Mail size={20} />
            <span>Email Me</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/nur-ihsanudin" 
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-accent text-slate-700 dark:text-slate-300 hover:text-accent rounded transition-colors"
          >
            <LinkedinIcon size={20} />
            <span>LinkedIn</span>
          </a>
          <a 
            href="https://github.com/Sanssin" 
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-accent text-slate-700 dark:text-slate-300 hover:text-accent rounded transition-colors"
          >
            <GithubIcon size={20} />
            <span>GitHub</span>
          </a>
          <a 
            href="https://www.instagram.com/lhsxn_n" 
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-accent text-slate-700 dark:text-slate-300 hover:text-accent rounded transition-colors"
          >
            <InstagramIcon size={20} />
            <span>Instagram</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
