import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout, ShieldCheck, Globe, Sparkles } from 'lucide-react';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onFinish, 400);
          return 100;
        }
        const diff = Math.floor(Math.random() * 18) + 8;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04120a] text-white overflow-hidden"
    >
      {/* Background glowing orbs */}
      <div className="absolute w-[500px] h-[500px] bg-emerald-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none bottom-10 right-10" />

      {/* Main Brand Animation */}
      <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, rotate: -15, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
          className="w-24 h-24 mb-6 rounded-3xl bg-gradient-to-br from-emerald-500 via-emerald-700 to-teal-900 p-[2px] shadow-2xl shadow-emerald-500/30"
        >
          <div className="w-full h-full bg-[#051a10] rounded-[22px] flex items-center justify-center relative overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-transparent to-amber-400/20"
            />
            <Sprout className="w-12 h-12 text-emerald-400 relative z-10 animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-3xl md:text-4xl font-display font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 mb-2"
        >
          SHIVALIK CONSUMERS
        </motion.h1>

        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-sm tracking-widest uppercase text-emerald-400/80 font-medium mb-10 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Global Agricultural Excellence
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
        </motion.p>

        {/* Progress Container */}
        <div className="w-full bg-white/10 rounded-full h-1.5 mb-4 overflow-hidden p-[1px] backdrop-blur-sm">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 rounded-full shadow-[0_0_12px_rgba(34,197,94,0.6)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          />
        </div>

        <div className="flex justify-between w-full text-xs text-emerald-300/70 font-mono">
          <span>INITIALIZING ECOSYSTEM</span>
          <span>{progress}%</span>
        </div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-6 mt-12 pt-8 border-t border-white/5 text-xs text-slate-400"
        >
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Traceability
          </span>
          <span className="flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-teal-400" /> Global Benchmark
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
