import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { ShieldCheck, Award, Globe, Sun, Droplets, Recycle, HeartHandshake, CheckCircle2, ArrowRight, Sparkles, Leaf, Users2, Sprout } from 'lucide-react';

const certifications = [
  {
    code: 'BRCGS AA+',
    name: 'British Retail Consortium Global Standard',
    desc: 'Highest Grade AA+ rating for global food safety and hygienic plant operation.'
  },
  {
    code: 'GlobalG.A.P',
    name: 'Good Agricultural Practice Certified',
    desc: 'Ensuring zero hazardous pesticide residue across all 50,000+ farmer plots.'
  },
  {
    code: 'USDA Organic',
    name: 'United States Department of Agriculture',
    desc: 'Accredited organic processing lines for millet staples and artisanal wood-pressed oils.'
  },
  {
    code: 'FDA Registered',
    name: 'US Food & Drug Administration Facility',
    desc: 'Fully compliant aseptic packaging and cryogenic IQF export authorization.'
  },
  {
    code: 'ISO 22000:2018',
    name: 'International Food Safety Management',
    desc: 'Comprehensive hazard analysis critical control point (HACCP) telemetry.'
  },
  {
    code: 'Halal & Kosher',
    name: 'Global Dietary Compliance Accredited',
    desc: 'Universal consumption suitability certified for Middle Eastern and European retail.'
  }
];

const esgMetrics = [
  {
    icon: Sun,
    val: '4.2 MW Captive Solar',
    title: '100% Green Energy Powered',
    desc: 'Our entire 150-acre Mega Food Park operates exclusively on rooftop solar arrays, eliminating 14,000 tons of CO2 annually.'
  },
  {
    icon: Droplets,
    val: '98% Water Recycling',
    title: 'Closed-Loop Hydro-Cooling',
    desc: 'Advanced effluent treatment plants purify packhouse washing discharge, returning crystal clear water back to agricultural irrigation.'
  },
  {
    icon: Recycle,
    val: '85% Plastic Reduction',
    title: 'Biodegradable Modified Atmosphere',
    desc: 'Pioneering compostable high-barrier packaging films that maintain grape crispness while decomposing naturally within 180 days.'
  },
  {
    icon: HeartHandshake,
    val: '35% Women Workforce',
    title: 'Empowering Rural Women',
    desc: 'Over 4,500 rural women lead our automated packhouse grading lines and NABL testing laboratories with full healthcare coverage.'
  }
];

export default function QualitySustainability({ onOpenInquiry }) {
  return (
    <div className="pt-32 pb-24 bg-[#04120a] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="ESG & Quality Benchmark"
          title="Uncompromising Purity, Regenerative Future"
          subtitle="Championing rigorous ecological stewardship, Shivalik Consumers proves that industrial post-harvest processing can heal the planet."
        />

        {/* ESG Telemetry Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {esgMetrics.map((esg, idx) => {
            const Icon = esg.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl glass-panel border border-emerald-500/30 hover:border-emerald-400 shadow-2xl flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-black mb-6 shadow-lg shadow-emerald-500/30 group-hover:rotate-6 transition-transform">
                    <Icon className="w-7 h-7 stroke-[2]" />
                  </div>
                  <div className="text-xl font-mono font-bold text-amber-300 mb-1">
                    {esg.val}
                  </div>
                  <h4 className="text-lg font-display font-bold text-white mb-3">
                    {esg.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {esg.desc}
                  </p>
                </div>
                
                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 uppercase">
                  <Sparkles className="w-3.5 h-3.5" /> Live Telemetry Monitored
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global Certifications Grid */}
        <div className="mb-24">
          <SectionHeader
            badge="Accredited Safety"
            title="Global Export Certification Matrix"
            subtitle="Every single container leaving Shivalik Mega Food Park is backed by universally recognized international safety documentation."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#071d11] border border-white/10 hover:border-amber-400/60 shadow-xl space-y-3 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 font-mono text-xs font-bold border border-amber-400/30">
                    {cert.code}
                  </span>
                  <Award className="w-5 h-5 text-emerald-400" />
                </div>
                <h4 className="text-xl font-display font-bold text-white">
                  {cert.name}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Farmer Fair Trade Story Banner */}
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-[#082917] via-[#05180f] to-[#082917] border border-emerald-500/40 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block">
              Shivalik Cooperative Empowerment
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Zero Middlemen, Guaranteed Farmer Prosperity
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
              Our blockchain procurement software guarantees that farmers receive direct electronic bank transfers within 12 hours of harvest weighing. By cutting out exploitative commissions, rural household income across our 50,000+ member cooperative has increased by an average of 42%.
            </p>
          </div>
          <div className="lg:col-span-4 text-center lg:text-right">
            <button
              onClick={() => onOpenInquiry('ESG & Farmer Impact Audit Report')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-transform"
            >
              Download Impact Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
