import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sprout, Mail, Phone, MapPin, ArrowRight, Send, CheckCircle2, ShieldCheck, Award, Globe, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

export default function Footer({ setActivePage, onOpenInquiry }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products & Offerings' },
    { id: 'infrastructure', label: 'Mega Food Park & Cold Chain' },
    { id: 'quality', label: 'Quality & Sustainability ESG' },
    { id: 'gallery', label: 'Visual Gallery' },
    { id: 'contact', label: 'Global Contact Hubs' },
  ];

  const productsList = [
    'Export Fresh Pomegranates & Grapes',
    'Aseptic Fruit Purees & Concentrates',
    'IQF Frozen Vegetables & Tropical Fruits',
    'Cold-Pressed Artisanal Oils & Millets',
    'Organic A2 Dairy & Nutri-Beverages'
  ];

  return (
    <footer className="relative bg-[#030e07] text-slate-300 overflow-hidden pt-20 pb-10 border-t border-emerald-500/20">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[300px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-teal-800/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Newsletter & Banner CTA */}
        <div className="p-8 md:p-12 mb-16 rounded-3xl bg-gradient-to-r from-emerald-950 via-[#062415] to-emerald-900 border border-emerald-500/30 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="max-w-xl space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono tracking-widest uppercase border border-emerald-500/30">
              <Globe className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
              Global Agri-Ecosystem
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              Stay Connected with Shivalik Harvests
            </h3>
            <p className="text-sm text-emerald-200/80 leading-relaxed">
              Subscribe to receive weekly global commodity market insights, crop yield telemetry updates, and exclusive sustainability reports.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 min-w-[320px] sm:min-w-[420px]">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400/70" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter corporate email address..."
                required
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-black/60 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 text-black font-bold text-sm tracking-wide uppercase flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Subscribe</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {subscribed && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500 text-emerald-200 flex items-center justify-center gap-3 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            Thank you for subscribing! Check your inbox for our latest corporate sustainability whitepaper.
          </motion.div>
        )}

        {/* Multi-Column Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-700 flex items-center justify-center text-black font-bold shadow-lg shadow-emerald-500/30">
                <Sprout className="w-6 h-6 text-black" />
              </div>
              <span className="font-display font-black text-xl tracking-wider text-white">
                SHIVALIK CONSUMERS
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed pr-6">
              Built on our revolutionary farmer cooperative model, we empower over 50,000 farmers across India. We deliver international export-grade fresh produce, aseptic concentrates, and frozen foods to 45+ nations with zero carbon footprint.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Facebook, href: '#' },
                { icon: Instagram, href: '#' }
              ].map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.href}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all transform hover:scale-110"
                    aria-label="Social Link"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-white tracking-wider text-sm uppercase">
              Navigation Hub
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActivePage(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group text-left"
                  >
                    <ArrowRight className="w-3 h-3 text-emerald-500 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Products */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-white tracking-wider text-sm uppercase">
              Export Offerings
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {productsList.map((prod, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  <span>{prod}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Global HQ */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-white tracking-wider text-sm uppercase">
              Global Headquarters
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                <span>150-Acre Shivalik Mega Food Park, Dindori Agro-Zone, Nashik / Mumbai, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>+91 (0) 253 2890 500</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>export@shivalikconsumers.com</span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => onOpenInquiry('Investor & Media Kit')}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 text-xs font-semibold text-emerald-300 transition-all"
                >
                  Download Investor Kit 2026
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Certifications & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-6 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5 text-emerald-400/80">
              <ShieldCheck className="w-4 h-4" /> BRCGS Grade AA+
            </span>
            <span className="flex items-center gap-1.5 text-amber-400/80">
              <Award className="w-4 h-4" /> GlobalG.A.P Certified
            </span>
            <span className="flex items-center gap-1.5 text-teal-400/80">
              <Globe className="w-4 h-4" /> FDA Registered Facility
            </span>
          </div>

          <div className="text-center sm:text-right space-y-1">
            <p>© 2026 Shivalik Consumers Pvt. Ltd. All rights reserved.</p>
            <p className="text-[10px] text-slate-600">
              Designed with futuristic global precision. High-speed 60FPS UI.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
