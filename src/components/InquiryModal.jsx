import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sprout, ShieldCheck, Globe } from 'lucide-react';

export default function InquiryModal({ isOpen, onClose, initialSubject, onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    country: '',
    email: '',
    phone: '',
    category: 'Fresh Produce (Grapes / Pomegranates)',
    quantity: '1 Container (approx. 18 MT)',
    message: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    onSubmitSuccess(formData.name || 'Valued Partner');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
          className="relative w-full max-w-2xl rounded-3xl bg-gradient-to-b from-[#082818] via-[#051c11] to-[#03100a] border border-emerald-500/30 p-6 sm:p-10 shadow-2xl text-slate-100 my-8 overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Sprout className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block">
                {initialSubject || 'Global Export Inquiry'}
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                Partner With Shivalik Consumers
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
            Connect directly with our international export desks and agronomist teams. We guarantee 24-hour turnaround on bulk shipment quotes and contract farming discussions.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Elena Rostova"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Company / Retailer *
                </label>
                <input
                  type="text"
                  name="company"
                  required
                  placeholder="e.g. EuroFresh Logistics BV"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Corporate Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="elena@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  WhatsApp / Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+31 6 12345678"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Destination Country
                </label>
                <input
                  type="text"
                  name="country"
                  placeholder="Netherlands / UAE"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Primary Commodity Interest
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="Fresh Produce (Grapes / Pomegranates)">Fresh Produce (Grapes / Pomegranates / Mangoes)</option>
                  <option value="Aseptic Fruit Purees & Concentrates">Aseptic Fruit Purees & Concentrates</option>
                  <option value="IQF Frozen Produce">IQF Frozen Produce & Snacks</option>
                  <option value="Cold Pressed Oils & Staples">Cold Pressed Oils & Organic Staples</option>
                  <option value="Contract Farming / OEM Branding">Contract Farming / OEM Private Labeling</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Est. Shipment Volume
                </label>
                <select
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="Sample Request (< 500kg)">Sample Testing Kit (&lt; 500kg)</option>
                  <option value="1 Container (approx. 18 MT)">1 Reef Container (~18 MT)</option>
                  <option value="Multiple Containers Monthly">Monthly Recurring (3-10 Containers)</option>
                  <option value="Annual Supply Contract">Annual Strategic Supply Contract</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Specific Packaging / Spec Requirements
              </label>
              <textarea
                name="message"
                rows="3"
                placeholder="Mention Brix levels, certification required (Halal / Organic), or port of delivery..."
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-emerald-400 transition-colors resize-none"
              />
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> NDA Protected
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-4 h-4 text-teal-400" /> BRCGS Verified
                </span>
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-sm font-semibold transition-colors flex-1 sm:flex-initial text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-black font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5 flex-1 sm:flex-initial"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
