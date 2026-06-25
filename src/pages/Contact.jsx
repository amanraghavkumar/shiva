import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import InteractiveMap from '../components/InteractiveMap';
import { Send, Phone, Mail, MapPin, ShieldCheck, Sparkles, Sprout, Globe, CheckCircle2 } from 'lucide-react';

export default function Contact({ onOpenInquiry, onSubmitSuccess }) {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Bulk Commodity Export Inquiry',
    message: ''
  });

  const handleChange = (e) => setFormState({ ...formState, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitSuccess(formState.name || 'Global Partner');
    setFormState({
      name: '',
      company: '',
      email: '',
      phone: '',
      subject: 'Bulk Commodity Export Inquiry',
      message: ''
    });
  };

  return (
    <div className="pt-32 pb-24 bg-[#04120a] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Worldwide Communications"
          title="Connect With Our Export Desks"
          subtitle="Our international logistics desks operate 24 hours a day across Nashik HQ, Rotterdam Port, Dubai Logistics City, and Singapore Marina Bay."
        />

        {/* Interactive Command Map Showcase */}
        <div className="mb-24">
          <InteractiveMap onInquiry={onOpenInquiry} />
        </div>

        {/* Form & Direct Coordinates Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Left Direct Contacts Info Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-emerald-500/30 shadow-2xl space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-black font-bold shadow-lg">
                  <Sprout className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-xl">
                    Shivalik Consumers HQ
                  </h4>
                  <span className="text-xs font-mono text-emerald-400 uppercase">
                    Leading Farmer Cooperative Hub
                  </span>
                </div>
              </div>

              <div className="space-y-6 text-sm text-slate-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white/5 text-emerald-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block mb-1">Global Agro Manufacturing Zone</strong>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      150-Acre Shivalik Mega Food Park, Dindori Agro-Zone, Nashik / Mumbai, MH 422004, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white/5 text-emerald-400 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block mb-1">Direct Export Hotline (24/7)</strong>
                    <p className="font-mono text-xs text-emerald-300">+91 (0) 253 2890 500 / +31 10 892 4400</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-white/5 text-emerald-400 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <strong className="text-white block mb-1">Commodity Allocation Desks</strong>
                    <p className="font-mono text-xs text-emerald-300">export@shivalikconsumers.com</p>
                    <p className="font-mono text-xs text-slate-400">investors@shivalikconsumers.com</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-amber-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> BRCGS Verified
                </span>
                <span>AVERAGE QUOTE SPEED: &lt; 2 HRS</span>
              </div>
            </div>
          </div>

          {/* Right Glassmorphic Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#082917] via-[#051a10] to-[#04120a] border border-emerald-500/40 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="mb-8 space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block">
                  ⚡ DIRECT CRM INTEGRATION
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                  Send a Confidential Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Whether you are a European supermarket chain VP or a contract farmer cluster representative, reach our executive board directly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Jean-Luc Picard"
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      name="company"
                      required
                      placeholder="e.g. Carrefour Retail Group"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="j.picard@company.fr"
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">
                      Direct Telephone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+33 1 45 67 89 00"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">
                    Inquiry Classification
                  </label>
                  <select
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                  >
                    <option value="Bulk Commodity Export Inquiry">Bulk Commodity Import Container Quote</option>
                    <option value="Aseptic Puree Drum Allocation">Aseptic Puree & Concentrate Drum Allocation</option>
                    <option value="Contract Farming / Farmer Co-Op">Contract Farming / Farmer Cooperative Partnership</option>
                    <option value="Private Label OEM Manufacturing">Private Label OEM Manufacturing</option>
                    <option value="Investor & Press Relations">Investor & Press Relations</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2 tracking-wider">
                    Detailed Specification / Message *
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    placeholder="Specify commodity brix levels, destination port (Rotterdam / Jebel Ali), or required certifications..."
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 hover:from-emerald-300 hover:to-amber-300 text-black font-extrabold text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Transmit Executive Inquiry</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
