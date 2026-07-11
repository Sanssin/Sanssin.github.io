import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Papers from "@/components/Papers";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto">
      <Hero />
      <About />
      <Projects />
      <Papers />
      <Skills />
      
      {/* Footer / Contact */}
      <footer className="py-20 px-6 md:px-20 text-center border-t border-slate-900 mt-20">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-100 mb-8 max-w-2xl mx-auto leading-tight">
          Need someone who can start up a reactor or fix a bug at 2 AM?
        </h2>
        <p className="text-xl text-accent mb-10">I'm your guy.</p>
        
        <div className="flex justify-center gap-6">
          <a href="#" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded transition-colors font-mono">
            Email Me
          </a>
          <a href="#" className="px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 rounded transition-colors font-mono">
            LinkedIn
          </a>
        </div>
      </footer>
    </main>
  );
}
