import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, ZoomIn, Sparkles } from 'lucide-react';
import { ProductArtwork } from './AgroGraphics';

export default function ProductCard({ product, onInquiry, onPreview }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const rotateX = (y - centerY) / 12;
    const rotateY = (centerX - x) / 12;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="perspective-1000 h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: rotate.x,
          rotateY: rotate.y,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="group relative h-full flex flex-col rounded-3xl bg-gradient-to-b from-[#0b2918] via-[#061c10] to-[#04120a] border border-white/10 hover:border-emerald-500/50 shadow-2xl overflow-hidden transition-colors"
      >
        {/* Animated Glowing Border Overlay */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 opacity-0 group-hover:opacity-30 blur-md transition-opacity pointer-events-none" />

        {/* Visual Container with Dedicated Vector Art */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#030e07]">
          <ProductArtwork category={product.category} name={product.name} />
          
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out opacity-40 hover:opacity-75"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061c10] via-transparent to-black/40 pointer-events-none" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
            <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-mono uppercase tracking-widest text-emerald-300">
              {product.category}
            </span>
            {product.grade && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/30 backdrop-blur-md border border-emerald-400/50 text-[11px] font-mono uppercase text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> {product.grade}
              </span>
            )}
          </div>

          {/* Quick Preview Zoom Button */}
          <button
            onClick={() => onPreview(product)}
            className="absolute bottom-4 right-4 z-20 p-3 rounded-2xl bg-black/80 hover:bg-emerald-500 text-white hover:text-black backdrop-blur-md border border-white/20 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0"
            title="View Spec Preview"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Content Container */}
        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between relative z-10 space-y-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
              {product.name}
            </h3>
            
            {product.specs && (
              <p className="text-xs font-mono text-amber-400/90 mb-3 tracking-wide">
                ⚡ SPECS: {product.specs}
              </p>
            )}

            <p className="text-sm text-slate-300/80 leading-relaxed mb-6">
              {product.description}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <span className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Global Export Ready
            </span>

            <button
              onClick={() => onInquiry(`${product.name} (${product.category}) Inquiry`)}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-emerald-500 text-white hover:text-black font-semibold text-xs tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>Get Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
