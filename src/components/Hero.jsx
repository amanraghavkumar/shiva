import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Play, Sparkles, Sprout, Globe, Award } from 'lucide-react';
import { FarmLandscapeSVG, WarehouseTechSVG, GlobalTraceabilitySVG } from './AgroGraphics';

const heroSlides = [
  {
    id: 1,
    badge: 'Nurturing Nature, Enriching Lives',
    title: 'The Future of Global Agricultural Supply Chain',
    subtitle: 'Combining our cooperative farmer legacy with next-generation precision processing, AI cold-chain logistics, and zero-carbon global export.',
    ctaPrimary: 'Explore Our Produce',
    ctaSecondary: 'Virtual Park Tour',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=80',
    stats: '50,000+ Empowered Farmers',
    vector: FarmLandscapeSVG
  },
  {
    id: 2,
    badge: 'Mega Infrastructure & Cold Storage',
    title: '150-Acre Shivalik Mega Food Park & IQF Hub',
    subtitle: 'World-class aseptic bottling lines, ultra-low temperature cryogenic IQF tunnels, and automated NABL accredited testing labs preserving freshness.',
    ctaPrimary: 'Discover Infrastructure',
    ctaSecondary: 'View Certifications',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=80',
    stats: '120,000 MT Annual Capacity',
    vector: WarehouseTechSVG
  },
  {
    id: 3,
    badge: '100% Traceable & Sustainable',
    title: 'Fair Trade & Eco-Positive Farm to Fork Hub',
    subtitle: 'Delivering export-grade fresh pomegranates, grapes, mango purees, and organic staples to 45+ countries with comprehensive soil-to-shelf transparency.',
    ctaPrimary: 'Partner With Us',
    ctaSecondary: 'Quality Standards',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=2000&q=80',
    stats: '45+ Export Countries',
    vector: GlobalTraceabilitySVG
  }
];

export default function Hero({ setActivePage, onOpenInquiry }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];
  const VectorBg = slide.vector;

  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const handlePrev = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handlePrimaryClick = () => {
    if (slide.id === 1) setActivePage('products');
    if (slide.id === 2) setActivePage('infrastructure');
    if (slide.id === 3) onOpenInquiry('Global Strategic Export Contract');
    window.scrollTo({ top: 600, behavior: 'smooth' });
  };

  const handleSecondaryClick = () => {
    if (slide.id === 1) setActivePage('about');
    if (slide.id === 2) setActivePage('quality');
    if (slide.id === 3) setActivePage('gallery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#04120a]">
      {/* Cinematic Background Vector + Photo Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          {/* Custom Vector Art Background for offline preview */}
          <VectorBg />
          
          {/* Stock Image with fallback */}
          <img
            src={slide.image}
            alt="Shivalik Agriculture Landscape"
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 transition-opacity"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />

          {/* Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#04120a] via-[#04120a]/40 to-black/70 pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Floating Animated Particles */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-amber-300/40 blur-[1px]"
            style={{
              width: `${Math.random() * 5 + 3}px`,
              height: `${Math.random() * 5 + 3}px`,
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 95}%`,
            }}
            animate={{
              y: [0, -35, 0],
              x: [0, Math.random() * 24 - 12, 0],
              opacity: [0.2, 0.9, 0.2]
            }}
            transition={{
              duration: Math.random() * 5 + 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Floating Decorative Glass Badges */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden xl:flex absolute top-1/4 right-12 z-20 items-center gap-3 p-4 rounded-2xl glass-panel border border-emerald-500/40 shadow-2xl max-w-xs text-xs"
      >
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-white block">BRCGS Grade AA+</span>
          <span className="text-slate-400 text-[11px]">Certified Global Export Safety</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="hidden xl:flex absolute bottom-1/3 left-12 z-20 items-center gap-3 p-4 rounded-2xl glass-panel border border-amber-500/40 shadow-2xl max-w-xs text-xs"
      >
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <span className="font-bold text-white block">Strategic Farmer Hub</span>
          <span className="text-slate-400 text-[11px]">Fair Trade Farmer Co-Op</span>
        </div>
      </motion.div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 flex flex-col justify-center min-h-[85vh]">
        <div className="max-w-3xl space-y-6">
          <motion.div
            key={`badge-${slide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono tracking-widest uppercase backdrop-blur-md shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{slide.badge}</span>
          </motion.div>

          <motion.h1
            key={`title-${slide.id}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black tracking-tight text-white leading-[1.1]"
          >
            {slide.title.split(' ').map((word, index) => (
              <span
                key={index}
                className={word === 'Agricultural' || word === 'Food' || word === 'Sustainable' ? 'text-gradient inline-block mr-3' : 'inline-block mr-3'}
              >
                {word}
              </span>
            ))}
          </motion.h1>

          <motion.p
            key={`sub-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-200 font-normal max-w-2xl leading-relaxed"
          >
            {slide.subtitle}
          </motion.p>

          <motion.div
            key={`cta-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <button
              onClick={handlePrimaryClick}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 hover:from-emerald-300 hover:to-teal-300 text-black font-black text-sm uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl transition-all transform hover:-translate-y-1"
            >
              <span>{slide.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={handleSecondaryClick}
              className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 hover:border-emerald-400/50 text-white font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 backdrop-blur-md transition-all"
            >
              <Play className="w-4 h-4 fill-emerald-400 text-emerald-400" />
              <span>{slide.ctaSecondary}</span>
            </button>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="mt-16 flex items-center justify-between border-t border-white/15 pt-8 flex-wrap gap-6">
          <div className="flex items-center gap-3">
            {heroSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`relative h-2 rounded-full transition-all duration-500 ${
                  currentSlide === idx ? 'w-12 bg-emerald-400 shadow-md' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-emerald-300 tracking-widest mr-2 uppercase">
              {slide.stats}
            </span>
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Ticker Bar */}
      <div className="relative z-20 bg-emerald-950/90 border-y border-emerald-500/40 backdrop-blur-xl py-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8 min-w-[700px] text-xs font-mono text-emerald-200 uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>FARMER NETWORK: 50,240+ REGISTERED</span>
          </div>
          <div className="flex items-center gap-2">
            <Sprout className="w-4 h-4 text-amber-400" />
            <span>GLOBAL EXPORTS: 45 COUNTRIES</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-teal-400" />
            <span>COLD CHAIN IQF: -40°C CRYOGENIC</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>ZERO PESTICIDE RESIDUE COMPLIANT</span>
          </div>
        </div>
      </div>
    </div>
  );
}
