import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { Sprout, ShieldCheck, Users, Globe, Award, HeartHandshake, TrendingUp, CheckCircle, ArrowRight, Sun, Droplets, Sparkles, Target, Compass } from 'lucide-react';
import { FarmLandscapeSVG } from '../components/AgroGraphics';

const timelineEvents = [
  {
    year: '2012',
    title: 'The Foothills Foundation',
    desc: 'Shivalik Consumers is established in Maharashtra with an initial cluster of 250 grape farmers, pioneering our direct farmer cooperative model.'
  },
  {
    year: '2016',
    title: 'First Cryogenic Cold Facility',
    desc: 'Commissioned our first 10,000 MT multi-commodity cold storage and pre-cooling packhouse, drastically reducing post-harvest wastage to under 3%.'
  },
  {
    year: '2020',
    title: 'Aseptic Bottling & Global Exports',
    desc: 'Expanded into a 150-acre Mega Food Park. Received BRCGS AA+ accreditation and launched direct refrigerated container exports to Europe and MENA.'
  },
  {
    year: '2023',
    title: 'AI Soil Telemetry & Zero Carbon',
    desc: 'Integrated IoT telemetry across 50,000+ farmer plots. Achieved 100% solar renewable operational self-sufficiency across all manufacturing lines.'
  },
  {
    year: '2026',
    title: 'Next-Gen Global Agri Powerhouse',
    desc: 'Serving 45+ nations with cryogenic IQF produce, aseptic fruit concentrates, and organic staples, standing as an international benchmark of sustainable trust.'
  }
];

const coreValues = [
  {
    icon: HeartHandshake,
    title: 'Farmer First Dignity',
    desc: 'We treat smallholder farmers as co-owners. Transparent weighing, instant electronic bank payouts, and free agronomic advisory.'
  },
  {
    icon: ShieldCheck,
    title: 'Uncompromising Integrity',
    desc: 'Zero pesticide residue tolerance. Our NABL accredited labs test every batch before shipment clearance.'
  },
  {
    icon: Sprout,
    title: 'Regenerative Ecology',
    desc: 'Restoring soil organic carbon through bio-fertilizer distribution and 98% water recycling across all packhouses.'
  },
  {
    icon: Target,
    title: 'Aerospace Precision',
    desc: 'Utilizing optical millimeter sorting and automated modified atmosphere containers to maintain freshness for weeks.'
  }
];

export default function About({ onOpenInquiry }) {
  return (
    <div className="pt-32 pb-24 bg-[#04120a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Corporate Ethos"
          title="Nurturing Nature, Empowering Communities"
          subtitle="How Shivalik Consumers bridged the gap between small Indian rural farms and international supermarket giants."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl bg-black aspect-[4/3]">
            <FarmLandscapeSVG />
            <img
              src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1200&q=80"
              alt="Lush Indian Farms"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            
            <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-emerald-400/40 z-10">
              <span className="text-xs font-mono text-emerald-300 uppercase tracking-widest block mb-1">
                Shivalik Cooperative Model
              </span>
              <p className="text-white font-display font-bold text-lg">
                "When farmers unite with modern cold-chain science, everybody wins."
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 text-slate-300 leading-relaxed">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              The Shivalik Consumers Story
            </h3>
            <p>
              In India, smallholder farmers often struggle with volatile local market prices and severe post-harvest spoilage. Witnessing the transformative power of farmer collectivization in Maharashtra, our founders realized that direct cooperative collectivization was the key.
            </p>
            <p>
              By forming direct cooperative partnerships, Shivalik Consumers provides farmers with guaranteed buying contracts, high-grade organic saplings, and satellite telemetry crop advice. Once harvested, produce is rushed to our 150-acre Mega Food Park where aerospace-grade refrigeration stops time.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-white font-bold block text-sm">Vision 2030</span>
                  <span className="text-xs text-slate-400">100,000 Zero-Carbon Farms</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-white font-bold block text-sm">Global Standards</span>
                  <span className="text-xs text-slate-400">BRCGS, Halal, FDA, Organic</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-10 sm:p-14 mb-24 rounded-3xl bg-gradient-to-r from-[#072414] via-[#04140b] to-[#072414] border border-emerald-500/30 shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            { n: '50,240', l: 'Farmer Families Uplifted' },
            { n: '150 Acres', l: 'Mega Food Park & Cold Storage' },
            { n: '4.2 MW', l: 'Captive Solar Power Generation' },
            { n: '99.8%', l: 'Export Quality Compliance' }
          ].map((st, i) => (
            <div key={i} className="space-y-1">
              <div className="text-3xl sm:text-4xl font-display font-black text-gradient-gold">
                {st.n}
              </div>
              <div className="text-xs font-mono text-emerald-300 uppercase tracking-widest">
                {st.l}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-24">
          <SectionHeader
            badge="Pillars of Excellence"
            title="Our Non-Negotiable Corporate Values"
            subtitle="Built on the twin bedrock of farmer prosperity and international consumer safety."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((val, i) => {
              const Icon = val.icon;
              return (
                <div key={i} className="p-8 rounded-3xl glass-panel border border-white/10 hover:border-emerald-400 transition-all space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-white">
                    {val.title}
                  </h4>
                  <p className="text-sm text-slate-300/80 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-20">
          <SectionHeader
            badge="Milestones of Growth"
            title="The Shivalik Evolutionary Timeline"
            subtitle="Tracing our meteoric rise from local farmer cluster to global export benchmark."
          />

          <div className="relative border-l-2 border-emerald-500/30 ml-4 sm:ml-1/2 space-y-12">
            {timelineEvents.map((ev, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative pl-8 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-8 items-center"
              >
                <div className="absolute left-[-9px] sm:left-1/2 sm:-translate-x-1/2 top-0 w-4 h-4 rounded-full bg-amber-400 border-4 border-[#04120a] shadow-[0_0_12px_#d97706]" />

                <div className={`${idx % 2 === 0 ? 'sm:text-right sm:pr-12' : 'sm:col-start-2 sm:pl-12'}`}>
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold mb-2">
                    {ev.year}
                  </span>
                  <h4 className="text-xl font-display font-bold text-white mb-2">
                    {ev.title}
                  </h4>
                  <p className="text-sm text-slate-300/90 leading-relaxed">
                    {ev.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center pt-10 border-t border-white/10">
          <button
            onClick={() => onOpenInquiry('Corporate Strategic Partnership')}
            className="px-10 py-5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 text-black font-extrabold text-sm uppercase tracking-wider shadow-2xl transition-all transform hover:scale-105"
          >
            Partner With Our Farmer Network
          </button>
        </div>
      </div>
    </div>
  );
}
