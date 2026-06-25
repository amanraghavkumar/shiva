import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Globe, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

const offices = [
  {
    id: 'hq',
    city: 'Nashik / Mumbai HQ',
    region: 'Asia & Global Operations Hub',
    coords: '19.9975° N, 73.7898° E',
    address: '150-Acre Shivalik Mega Food Park, Dindori Agro-Zone, Nashik, MH 422004, India',
    phone: '+91 253 2890 500',
    email: 'hq@shivalikconsumers.com',
    timeZone: 'IST (UTC +5:30)',
    status: 'Operational 24/7 Processing Hub',
    mapX: '70%',
    mapY: '52%'
  },
  {
    id: 'europe',
    city: 'Rotterdam Port Hub',
    region: 'European Maritime Distribution Hub',
    coords: '51.9244° N, 4.4777° E',
    address: 'Maasvlakte Cold Storage Terminal 4B, Rotterdam Port, Netherlands',
    phone: '+31 10 892 4400',
    email: 'europe@shivalikconsumers.com',
    timeZone: 'CET (UTC +1)',
    status: 'Reef Container Receiving Hub',
    mapX: '48%',
    mapY: '30%'
  },
  {
    id: 'dubai',
    city: 'Dubai Logistics City',
    region: 'Middle East & Africa Export Hub',
    coords: '25.2048° N, 55.2708° E',
    address: 'Al Maktoum Airport Cold Freight Gate 12, Dubai South, UAE',
    phone: '+971 4 332 9900',
    email: 'mena@shivalikconsumers.com',
    timeZone: 'GST (UTC +4)',
    status: 'Express Air Freight Hub',
    mapX: '63%',
    mapY: '45%'
  },
  {
    id: 'singapore',
    city: 'Singapore APAC Hub',
    region: 'Asia-Pacific Retail Trading Hub',
    coords: '1.3521° N, 103.8198° E',
    address: 'Marina Bay Financial Centre Tower 2, Level 34, Singapore 018983',
    phone: '+65 6789 2200',
    email: 'apac@shivalikconsumers.com',
    timeZone: 'SGT (UTC +8)',
    status: 'APAC Commodity Trading Desk',
    mapX: '80%',
    mapY: '62%'
  }
];

export default function InteractiveMap({ onInquiry }) {
  const [activeOffice, setActiveOffice] = useState(offices[0]);

  return (
    <div className="rounded-3xl glass-panel border border-emerald-500/30 overflow-hidden shadow-2xl p-6 sm:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Office Selector & Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-emerald-400 uppercase">
            <Globe className="w-4 h-4 animate-spin" style={{ animationDuration: '10s' }} />
            Global Telemetry Network
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
            International Export Desks
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Select an international strategic command hub to view real-time logistics telemetry and direct contact coordinates.
          </p>

          {/* Office Tabs */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {offices.map((off) => {
              const isSelected = activeOffice.id === off.id;
              return (
                <button
                  key={off.id}
                  onClick={() => setActiveOffice(off)}
                  className={`p-3.5 rounded-2xl text-left transition-all border ${
                    isSelected
                      ? 'bg-gradient-to-br from-emerald-600/40 to-teal-800/40 border-emerald-400 text-white shadow-lg shadow-emerald-900/50'
                      : 'bg-black/30 hover:bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="block font-display font-bold text-sm text-white mb-0.5">
                    {off.city}
                  </span>
                  <span className="block text-[11px] font-mono text-emerald-300/80 truncate">
                    {off.timeZone}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Office Info Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeOffice.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-2xl bg-black/50 border border-white/10 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> {activeOffice.coords}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>{activeOffice.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-mono text-white">{activeOffice.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-mono text-white">{activeOffice.email}</span>
                </div>
              </div>

              <button
                onClick={() => onInquiry(`Direct Inquiry for ${activeOffice.city} Hub`)}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <span>Connect with {activeOffice.city} Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Simulated World Map Graphic */}
        <div className="lg:col-span-7 relative h-[420px] sm:h-[480px] rounded-2xl bg-[#020b06] border border-white/10 overflow-hidden flex items-center justify-center p-4">
          {/* Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#15803d15_1px,transparent_1px),linear-gradient(to_bottom,#15803d15_1px,transparent_1px)] bg-[size:32px_32px]" />
          
          {/* Simulated Stylized Continents Outline Graphic */}
          <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
            <svg viewBox="0 0 1000 500" className="w-full h-full fill-emerald-600">
              <path d="M150,120 Q220,100 280,180 T320,300 T200,380 T100,280 Z M480,110 Q540,90 600,160 T580,260 T460,220 Z M650,220 Q750,180 880,250 T850,380 T700,340 Z" />
              <circle cx="500" cy="250" r="220" fill="none" stroke="#22c55e" strokeWidth="1" strokeDasharray="6 6" opacity="0.4" />
            </svg>
          </div>

          {/* Connecting Arc Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d="M 70% 52% Q 59% 35% 48% 30%"
              fill="none"
              stroke="url(#line-grad)"
              strokeWidth="2"
              strokeDasharray="4 4"
              className="animate-pulse"
            />
            <path
              d="M 70% 52% Q 66% 40% 63% 45%"
              fill="none"
              stroke="url(#line-grad)"
              strokeWidth="2"
            />
            <path
              d="M 70% 52% Q 75% 58% 80% 62%"
              fill="none"
              stroke="url(#line-grad)"
              strokeWidth="2"
            />
            <defs>
              <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
            </defs>
          </svg>

          {/* Hotspot Pins */}
          {offices.map((off) => {
            const isSelected = activeOffice.id === off.id;
            return (
              <motion.button
                key={off.id}
                onClick={() => setActiveOffice(off)}
                style={{ left: off.mapX, top: off.mapY }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20"
                whileHover={{ scale: 1.25 }}
              >
                {/* Ping Wave */}
                {isSelected && (
                  <span className="absolute -inset-3 rounded-full bg-emerald-400 animate-ping opacity-75" />
                )}
                
                {/* Pin Dot */}
                <div className={`relative w-6 h-6 rounded-full flex items-center justify-center border-2 transition-transform ${
                  isSelected
                    ? 'bg-amber-400 border-white scale-125 shadow-lg shadow-amber-500/80'
                    : 'bg-emerald-600 border-emerald-300 hover:bg-emerald-400'
                }`}>
                  <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-black' : 'text-white'}`} />
                </div>

                {/* Floating Tooltip */}
                <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-black/90 border border-emerald-500/40 text-white text-[11px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
                  {off.city}
                </div>
              </motion.button>
            );
          })}

          {/* Bottom Map Overlay Status Banner */}
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs font-mono text-slate-300 pointer-events-none">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> AES-256 Telemetry Encrypted
            </span>
            <span className="text-emerald-400">LATENCY: 14MS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
