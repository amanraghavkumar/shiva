import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, Sparkles } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed bottom-8 right-8 z-[90] max-w-md p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-900/95 via-[#062917]/95 to-teal-950/95 border border-emerald-400/50 shadow-2xl backdrop-blur-xl text-white flex items-start gap-4 shadow-emerald-950/80"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-6 h-6 animate-pulse" />
          </div>
          
          <div className="flex-1 pr-2">
            <div className="flex items-center gap-1.5 text-xs font-mono tracking-widest text-emerald-300 uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Dispatch Confirmed
            </div>
            <h4 className="text-sm font-display font-bold text-white">
              Inquiry Registered Successfully!
            </h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Thank you, <span className="text-emerald-300 font-semibold">{message}</span>. Our dedicated Global Logistics desk will contact you within 12 business hours.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
