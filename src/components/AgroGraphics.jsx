import React from 'react';
import { Sprout, Sparkles, ShieldCheck, Snowflake, Droplet, Sun, Layers, Globe, Award, Zap } from 'lucide-react';

export function FarmLandscapeSVG() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#031c12]">
      <svg className="absolute inset-0 w-full h-full object-cover" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sky-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#021f14" />
            <stop offset="50%" stopColor="#064e3b" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
          <linearGradient id="sun-glow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="hill-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#047857" />
            <stop offset="100%" stopColor="#022c1e" />
          </linearGradient>
        </defs>
        <rect width="1440" height="800" fill="url(#sky-grad)" />
        <circle cx="1150" cy="220" r="140" fill="url(#sun-glow)" opacity="0.85" />
        <circle cx="1150" cy="220" r="260" fill="url(#sun-glow)" opacity="0.15" />
        
        {/* Rolling Farm Foothills */}
        <path d="M-100 500 Q350 400 750 520 T1540 450 V800 H-100 Z" fill="#065f46" opacity="0.8" />
        <path d="M-100 560 Q450 460 900 620 T1540 540 V800 H-100 Z" fill="url(#hill-grad)" />
        <path d="M-100 640 Q300 590 650 680 T1540 610 V800 H-100 Z" fill="#022c1e" />
        
        {/* Futuristic Glowing Crop Wireframes */}
        <path d="M150 800 L450 560 M350 800 L600 560 M550 800 L750 560 M750 800 L900 560 M950 800 L1050 560" stroke="#34d399" strokeWidth="2.5" strokeDasharray="10 10" opacity="0.45" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-[#04120a] via-transparent to-black/60" />
    </div>
  );
}

export function WarehouseTechSVG() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#02140c]">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <rect width="1440" height="800" fill="#02140c" />
        {/* Perspective Cyber Grid */}
        <path d="M0 150 H1440 M0 300 H1440 M0 450 H1440 M0 600 H1440 M0 750 H1440" stroke="#10b981" strokeWidth="1" opacity="0.15" />
        <path d="M150 0 V800 M450 0 V800 M750 0 V800 M1050 0 V800 M1350 0 V800" stroke="#10b981" strokeWidth="1" opacity="0.15" />
        
        {/* Isometric Processing Silos */}
        <g opacity="0.75" transform="translate(250, 150)">
          <polygon points="200,400 200,150 350,75 500,150 500,400 350,475" fill="#065f46" stroke="#34d399" strokeWidth="3" />
          <line x1="200" y1="150" x2="350" y2="225" stroke="#34d399" strokeWidth="3" />
          <line x1="500" y1="150" x2="350" y2="225" stroke="#34d399" strokeWidth="3" />
          <line x1="350" y1="475" x2="350" y2="225" stroke="#34d399" strokeWidth="3" />
          <circle cx="350" cy="225" r="18" fill="#fbbf24" opacity="0.8" />
        </g>
        <g opacity="0.9" transform="translate(650, 80)">
          <polygon points="200,400 200,150 350,75 500,150 500,400 350,475" fill="#047857" stroke="#6ee7b7" strokeWidth="3" />
          <line x1="200" y1="150" x2="350" y2="225" stroke="#6ee7b7" strokeWidth="3" />
          <line x1="500" y1="150" x2="350" y2="225" stroke="#6ee7b7" strokeWidth="3" />
          <line x1="350" y1="475" x2="350" y2="225" stroke="#6ee7b7" strokeWidth="3" />
        </g>
        
        {/* Glowing Conveyor Arc */}
        <path d="M100 650 Q720 350 1340 550" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
        <circle cx="720" cy="460" r="22" fill="#38bdf8" className="animate-ping" style={{ transformOrigin: '720px 460px' }} />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-[#04120a] via-transparent to-black/60" />
    </div>
  );
}

export function GlobalTraceabilitySVG() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#031910]">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <rect width="1440" height="800" fill="#031910" />
        {/* Network Connections */}
        <g opacity="0.5">
          <circle cx="280" cy="350" r="100" stroke="#34d399" strokeWidth="2" strokeDasharray="8 8" />
          <circle cx="720" cy="380" r="160" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="1150" cy="280" r="120" stroke="#38bdf8" strokeWidth="2" strokeDasharray="12 12" />
          <path d="M280 350 C500 200 800 500 1150 280" stroke="#10b981" strokeWidth="4" fill="none" />
          <circle cx="280" cy="350" r="10" fill="#34d399" />
          <circle cx="720" cy="380" r="14" fill="#fbbf24" />
          <circle cx="1150" cy="280" r="10" fill="#38bdf8" />
        </g>
        <path d="M0 650 Q450 500 850 720 T1500 600 V800 H0 Z" fill="#064e3b" opacity="0.6" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-[#04120a] via-transparent to-black/60" />
    </div>
  );
}

export function ProductArtwork({ category, name }) {
  if (category === 'Fresh Export Produce') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#881337] via-[#4c0519] to-[#04120a] flex items-center justify-center overflow-hidden">
        <div className="absolute w-60 h-60 bg-rose-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="relative z-10 flex flex-col items-center p-6 text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-rose-400 to-red-700 p-1 shadow-2xl flex items-center justify-center mb-3 transform rotate-6">
            <Sprout className="w-10 h-10 text-white" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-rose-100">{name.split(' ')[1] || 'Fresh Harvest'}</span>
          <span className="text-[10px] font-mono text-rose-300/80 tracking-widest mt-1 uppercase">100% Export Grade Produce</span>
        </div>
      </div>
    );
  }

  if (category === 'Aseptic Concentrates') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#d97706] via-[#78350f] to-[#04120a] flex items-center justify-center overflow-hidden">
        <div className="absolute w-60 h-60 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="relative z-10 flex flex-col items-center p-6 text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-300 to-orange-600 p-1 shadow-2xl flex items-center justify-center mb-3 transform -rotate-6">
            <Droplet className="w-10 h-10 text-black fill-black" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-amber-100">{name.split(' ')[0] || 'Aseptic Puree'}</span>
          <span className="text-[10px] font-mono text-amber-200/80 tracking-widest mt-1 uppercase">Sterile Flash Pasteurized</span>
        </div>
      </div>
    );
  }

  if (category === 'IQF Cryogenic Frozen') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#0369a1] via-[#075985] to-[#04120a] flex items-center justify-center overflow-hidden">
        <div className="absolute w-60 h-60 bg-sky-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="relative z-10 flex flex-col items-center p-6 text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-300 to-blue-700 p-1 shadow-2xl flex items-center justify-center mb-3">
            <Snowflake className="w-10 h-10 text-white animate-spin" style={{ animationDuration: '12s' }} />
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-sky-100">{name.split(' ')[1] || 'Cryogenic IQF'}</span>
          <span className="text-[10px] font-mono text-sky-300/80 tracking-widest mt-1 uppercase">-40°C Fluidized Tunnel</span>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-[#15803d] via-[#166534] to-[#04120a] flex items-center justify-center overflow-hidden">
      <div className="absolute w-60 h-60 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="relative z-10 flex flex-col items-center p-6 text-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-300 to-teal-800 p-1 shadow-2xl flex items-center justify-center mb-3">
          <Award className="w-10 h-10 text-amber-300" />
        </div>
        <span className="font-display font-extrabold text-xl tracking-wider text-emerald-100">{name.split(' ')[0] || 'Vedic Organic'}</span>
        <span className="text-[10px] font-mono text-emerald-300/80 tracking-widest mt-1 uppercase">Shivalik Eco Heritage</span>
      </div>
    </div>
  );
}
