import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Sparkles, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ProductArtwork } from './AgroGraphics';

export default function ProductPreviewModal({ product, onClose, onQuote }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative max-w-4xl w-full rounded-3xl bg-[#05180f] border border-emerald-500/40 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 text-slate-100 my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-black/70 hover:bg-white/10 text-white transition-colors border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Visual Preview */}
          <div className="md:col-span-6 relative bg-black min-h-[300px] md:min-h-[480px] flex items-center justify-center overflow-hidden">
            <ProductArtwork category={product.category} name={product.name} />
            <img
              src={product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover relative z-10 opacity-50"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05180f] via-transparent to-transparent md:hidden z-20" />
          </div>

          {/* Right Specs & Info */}
          <div className="md:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 relative z-20">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono uppercase">
                  {product.category}
                </span>
                {product.grade && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {product.grade}
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black text-white mb-3">
                {product.name}
              </h3>

              {product.specs && (
                <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 font-mono text-xs text-amber-400 mb-4">
                  ⚡ SPECIFICATION: {product.specs}
                </div>
              )}

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="space-y-2.5 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>100% Shivalik Farmer Co-Op Sourced</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Modified Atmosphere Export Sealing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>BRCGS Grade AA+ Certified Processing</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex gap-3">
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-semibold transition-colors flex-1"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const name = product.name;
                  const cat = product.category;
                  onClose();
                  onQuote(`${name} (${cat}) Spec Quote`);
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-amber-400 hover:from-emerald-300 hover:to-amber-300 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg flex-[2]"
              >
                <span>Request Custom Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
