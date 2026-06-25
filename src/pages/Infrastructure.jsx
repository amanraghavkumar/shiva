import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Layers, ShieldCheck, ThermometerSnowflake, Cpu, Factory, Microscope, CheckCircle2, ArrowRight, Sparkles, Zap, Box } from 'lucide-react';

const facilities = [
  {
    id: 'aseptic',
    icon: Factory,
    title: 'Aseptic Fruit Processing Lines',
    stat: '40 MT / Hour Throughput',
    desc: 'Equipped with Rossi & Catelli flash pasteurizers and automated vacuum evaporators. Our aseptic plants process mango purees, guava pulps, and tomato concentrates into sterile 215kg high-barrier barrier bags without human contact.'
  },
  {
    id: 'iqf',
    icon: ThermometerSnowflake,
    title: 'Cryogenic IQF Tunnel Freezers',
    stat: '-40°C Cryogenic Freezing',
    desc: 'Using advanced OctoFrost fluidized bed IQF tunnels. Individual produce pieces are suspended in ultra-low temperature cryogenic airflow, eliminating cellular ice crystal expansion and locking in 99.8% of harvest day vitality.'
  },
  {
    id: 'cold',
    icon: Box,
    title: 'Multi-Tier Automated Cold Storage',
    stat: '60,000 MT Pallet Tiers',
    desc: 'Featuring automated storage and retrieval systems (ASRS) operating under strict modified atmosphere control. Controlled ethylene scrubbers and humidity balance guarantee extended longevity for grapes and pomegranates.'
  },
  {
    id: 'labs',
    icon: Microscope,
    title: 'NABL Accredited Quality Laboratories',
    stat: 'GC-MS & LC-MS Telemetry',
    desc: 'Equipped with gas chromatography mass spectrometry (GC-MS/MS) capable of detecting pesticide residues down to parts per trillion (ppt). We guarantee 100% compliance with strict EU and FDA import regulations.'
  },
  {
    id: 'sorting',
    icon: Cpu,
    title: 'AI Optical Millimeter Sorting',
    stat: '10,000 Units / Minute',
    desc: 'High-speed robotic vision scanners analyze every single fruit for exterior blemishes, internal brix sugar levels, and uniform caliber size, ensuring zero rejection rate at international customs ports.'
  }
];

export default function Infrastructure({ onOpenInquiry }) {
  const [activeFacility, setActiveFacility] = useState(facilities[0]);

  return (
    <div className="pt-32 pb-24 bg-[#04120a] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="150-Acre Mega Food Park"
          title="Aerospace-Grade Agricultural Infrastructure"
          subtitle="Operating at massive international processing scale, Shivalik Consumers houses one of Asia's most technologically advanced post-harvest engineering zones."
        />

        {/* Interactive Facility Hotspot Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-24">
          {/* Left Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase block mb-3">
              ⚡ SELECT INFRASTRUCTURE COMMAND SECTOR
            </span>
            {facilities.map((fac) => {
              const Icon = fac.icon;
              const isSelected = activeFacility.id === fac.id;
              return (
                <button
                  key={fac.id}
                  onClick={() => setActiveFacility(fac)}
                  className={`w-full p-5 rounded-3xl text-left transition-all border flex items-center justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-600/40 to-teal-900/40 border-emerald-400 shadow-xl shadow-emerald-950/80 scale-[1.02]'
                      : 'bg-black/40 hover:bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                      isSelected ? 'bg-emerald-500 text-black' : 'bg-white/5 text-emerald-400 group-hover:bg-white/10'
                    }`}>
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div>
                      <span className="font-display font-bold text-base text-white block">
                        {fac.title}
                      </span>
                      <span className="text-xs font-mono text-amber-400">
                        {fac.stat}
                      </span>
                    </div>
                  </div>
                  <ArrowRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-emerald-300 translate-x-1' : 'opacity-0 group-hover:opacity-100'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Facility Telemetry Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFacility.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl glass-panel border border-emerald-500/40 p-8 sm:p-12 overflow-hidden shadow-2xl space-y-6"
              >
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-white/10 pb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>NABL & BRCGS COMPLIANT</span>
                  </div>
                  <span className="font-mono text-xs text-slate-400">SECTOR STATUS: 100% ONLINE</span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                    {activeFacility.title}
                  </h3>
                  <div className="text-lg font-mono font-bold text-gradient-gold">
                    ⚡ SPECIFICATION: {activeFacility.stat}
                  </div>
                  <p className="text-base text-slate-300 leading-relaxed">
                    {activeFacility.desc}
                  </p>
                </div>

                <div className="pt-6 grid grid-cols-2 gap-4 border-t border-white/10 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Zero Contamination Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Real-Time IoT Telemetry Logged</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => onOpenInquiry(`Virtual Audit Request for ${activeFacility.title}`)}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 text-black font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Schedule Virtual Facility Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Cold Chain Teaser Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-emerald-500/30 bg-[#061c10] p-8 sm:p-14 text-center shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h3 className="text-3xl sm:text-4xl font-display font-black text-white">
              Uninterrupted Cold Equilibrium From Field to Container
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Our pre-cooling facilities drop harvest temperature within 180 minutes of picking. We maintain continuous refrigerated modified atmosphere custody until maritime container seal verification.
            </p>
            <button
              onClick={() => onOpenInquiry('Global Cold Chain Spec Inquiry')}
              className="px-8 py-4 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-300 transition-colors"
            >
              Request Cold Chain Protocols
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
