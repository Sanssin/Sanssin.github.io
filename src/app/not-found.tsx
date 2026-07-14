"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Terminal, Cpu, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 overflow-hidden relative font-mono">
      {/* Blinking Emergency Ambient Light */}
      <motion.div 
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute inset-0 bg-red-900/20 pointer-events-none"
      />
      
      {/* Glitchy 404 Text */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 mb-8"
      >
        <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center gap-4">
          <AlertTriangle size={80} className="text-red-500" />
          404
        </h1>
        <h2 className="text-xl md:text-2xl text-red-400 mt-2 font-bold tracking-widest">
          CRITICAL: ROUTE_NOT_FOUND
        </h2>
      </motion.div>

      {/* Fake Terminal / Console Output */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-lg overflow-hidden shadow-2xl z-10 mb-8"
      >
        {/* Terminal Header */}
        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 border-b border-slate-700">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <p className="text-slate-400 text-xs ml-2 flex items-center gap-2">
            <Terminal size={12} /> root@nuclear-reactor:~
          </p>
        </div>
        
        {/* Terminal Body */}
        <div className="p-4 md:p-6 text-sm text-slate-300 space-y-2">
          <p><span className="text-accent">$</span> system_check --status</p>
          <p className="text-green-400">[OK] Control rods engaged.</p>
          <p className="text-green-400">[OK] Coolant flow nominal.</p>
          <p className="text-green-400">[OK] Neural network weights loaded.</p>
          
          <p className="mt-4"><span className="text-accent">$</span> locate /requested-url</p>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-red-400">[ERROR] Traceback (most recent call last):</p>
            <p className="text-slate-500 ml-4">File "server/router.py", line 404, in &lt;module&gt;</p>
            <p className="text-slate-500 ml-8">fetch_page(request)</p>
            <p className="text-red-400 ml-4 font-bold">RadiationException: Page evaporated due to extreme thermal neutron flux.</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Action Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="z-10"
      >
        <Link 
          href="/"
          className="group relative px-8 py-4 bg-red-600/10 border border-red-500 text-red-400 font-bold uppercase tracking-wider rounded flex items-center gap-3 hover:bg-red-500 hover:text-white transition-all overflow-hidden"
        >
          {/* Animated background bar */}
          <div className="absolute inset-0 bg-red-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          
          <Cpu className="relative z-10 animate-pulse" size={20} />
          <span className="relative z-10">Initiate SCRAM (Return Home)</span>
        </Link>
      </motion.div>
    </div>
  );
}
