import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import { Sprout, ShieldCheck, Truck, BarChart3, Users, Award, CheckCircle2, ArrowRight, Quote, ChevronLeft, ChevronRight, Sparkles, Globe, Sun, Recycle, Layers } from 'lucide-react';
import { FarmLandscapeSVG } from '../components/AgroGraphics';

const featuredProducts = [
  {
    id: 'p1',
    category: 'Fresh Export Produce',
    name: 'Shivalik Bhagwa Pomegranates',
    specs: 'Brix 16°+ | Aril Ruby Red',
    grade: 'GlobalG.A.P Grade A',
    description: 'Grown in the sun-drenched foothills of Maharashtra. Hand-harvested, laser-sorted, and packed in automated modified atmosphere containers.',
    image: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p2',
    category: 'Fresh Export Produce',
    name: 'Thompson Seedless Table Grapes',
    specs: 'Berry Size 18mm+ | Crisp Sugar',
    grade: 'BRCGS Export Grade',
    description: 'Pre-cooled within 4 hours of picking. Cryogenically temperature monitored ensuring zero moisture loss during maritime transit.',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p3',
    category: 'Aseptic Concentrates',
    name: 'Alphonso Mango Puree 28° Brix',
    specs: '100% Natural | Non-GMO',
    grade: 'FSSAI & FDA Halal',
    description: 'Processed in our continuous flash-pasteurization aseptic lines without preservatives. Ideal for international beverage and dairy OEMs.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'p4',
    category: 'IQF Cryogenic Frozen',
    name: 'IQF Sweet Corn & Green Peas',
    specs: '-40°C Cryogenic Frozen',
    grade: 'Zero Ice Crystal AA',
    description: 'Flash frozen in fluidized bed tunnels preserving cell structure, natural vibrant color, and 99.8% of harvest day nutrients.',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80'
  }
];

const whyChooseUs = [
  {
    icon: Users,
    title: '50,000+ Farmer Co-Op Network',
    desc: 'Through our direct farmer cooperative, we eliminate middlemen. Farmers receive guaranteed fair trade pricing while global buyers secure consistent direct yield.'
  },
  {
    icon: ShieldCheck,
    title: '100% Blockchain Traceability',
    desc: 'Every crate features a QR telemetry tag linking to farm GPS coordinates, agronomist pesticide test logs, and cold-chain temperature graphs.'
  },
  {
    icon: Layers,
    title: '150-Acre Mega Processing Hub',
    desc: 'Equipped with optical brix sorting, aseptic bottling, and robotic pallet freezers operating under BRCGS Grade AA+ standards.'
  },
  {
    icon: Globe,
    title: '45+ Country Maritime Express',
    desc: 'Direct shipping allocations with Maersk and MSC. Our Rotterdam and Dubai customs clearance hubs ensure 24-hour port-to-warehouse delivery.'
  }
];

const supplyChainSteps = [
  {
    step: '01',
    title: 'Soil AI & Precision Farming',
    desc: 'Agronomists monitor satellite soil moisture and prescribe zero-residue biological nutrition to our partner farmer clusters.'
  },
  {
    step: '02',
    title: 'Automated Packhouse Sorting',
    desc: 'Fresh harvest arrives within 3 hours. Optical laser scanners sort produce by color, brix sweetness, and millimeter caliber.'
  },
  {
    step: '03',
    title: 'Cryogenic IQF & Cold Chain',
    desc: 'Produce undergoes hydro-cooling and modified atmosphere storage at precise ultra-low cryogenic humidity thresholds.'
  },
  {
    step: '04',
    title: 'Global Maritime & Air Transit',
    desc: 'IoT telemetry tracked refrigerated containers maintain uninterrupted cold equilibrium across international oceanic routes.'
  },
  {
    step: '05',
    title: 'International Shelf Freshness',
    desc: 'Delivered directly to global supermarkets and food service giants with guaranteed 21-day residual shelf vitality.'
  }
];

const testimonials = [
  {
    id: 1,
    quote: "Shivalik Consumers transformed our European fresh produce supply chain. Their Thompson seedless grapes arrive in Rotterdam with brix levels that consistently beat South American competitors.",
    author: "Marcus Van Der Berg",
    role: "VP Commodity Purchasing, EuroFresh Retail Corp (Netherlands)",
    rating: 5
  },
  {
    id: 2,
    quote: "The aseptic Alphonso mango puree from Shivalik's Mega Food Park is the gold standard for our juice bottling plants in Dubai. Unmatched flavor, zero spoilage, and 100% traceability.",
    author: "Tariq Al-Mansoor",
    role: "Chief Supply Chain Officer, Al-Noor Beverages LLC (UAE)",
    rating: 5
  },
  {
    id: 3,
    quote: "Seeing their revolutionary farmer empowerment model firsthand in Maharashtra was breathtaking. You are buying premium organic produce while directly uplifting 50,000 rural families.",
    author: "Sophie Clairet",
    role: "Sustainability Director, BioMart Global (France)",
    rating: 5
  }
];

export default function Home({ setActivePage, onOpenInquiry, onPreviewProduct }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <Hero setActivePage={setActivePage} onOpenInquiry={onOpenInquiry} />

      {/* Animated Statistics Section */}
      <section className="py-20 bg-gradient-to-b from-[#04120a] to-[#061e11] relative z-10 border-b border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '50,000+', label: 'Empowered Farmers Network', sub: 'Fair trade direct cooperative' },
              { num: '120,000 MT', label: 'Annual Processing Capacity', sub: 'Aseptic & Cryogenic IQF' },
              { num: '45+', label: 'Global Export Destinations', sub: 'Europe, MENA, APAC, Americas' },
              { num: '100%', label: 'Farm-to-Fork Traceability', sub: 'QR telemetry on every pack' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl glass-panel border border-emerald-500/30 hover:border-emerald-400 shadow-xl text-center group transition-all transform hover:-translate-y-1.5"
              >
                <div className="text-4xl sm:text-5xl font-display font-black text-gradient-gold mb-2 group-hover:scale-105 transition-transform">
                  {stat.num}
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider mb-1">
                  {stat.label}
                </div>
                <div className="text-xs font-mono text-emerald-400/80">
                  {stat.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Shivalik Visual Teaser */}
      <section className="py-24 bg-[#061e11] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono tracking-widest uppercase">
                <Sprout className="w-4 h-4 text-emerald-400" />
                <span>Pioneering Agro Legacy</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white leading-tight">
                Revolutionizing India's Agricultural Value Chain
              </h2>

              <p className="text-base text-slate-300 leading-relaxed">
                Built on a visionary cooperative ethos, Shivalik Consumers unites smallholder farmers into a high-tech global powerhouse. We provide state-of-the-art agronomy, AI harvest forecasting, and direct access to premium international food corporations.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                  <div className="text-emerald-400 font-bold text-lg font-display flex items-center gap-2 mb-1">
                    <Sun className="w-5 h-5 text-amber-400" /> 4.2 MW Solar
                  </div>
                  <p className="text-xs text-slate-400">100% green renewable energy powered food park.</p>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                  <div className="text-emerald-400 font-bold text-lg font-display flex items-center gap-2 mb-1">
                    <Recycle className="w-5 h-5 text-teal-400" /> Zero Waste
                  </div>
                  <p className="text-xs text-slate-400">98% water recycling and organic compost conversion.</p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-extrabold text-sm uppercase tracking-wider flex items-center gap-3 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Illustration Collage */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-emerald-500/40 shadow-2xl bg-black aspect-[4/3]">
                <FarmLandscapeSVG />
                <img
                  src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80"
                  alt="Farmer Harvesting"
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />

                {/* Floating Stat Card */}
                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel border border-amber-500/40 backdrop-blur-xl z-10">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-mono text-amber-400 uppercase block">Certified Traceability</span>
                      <span className="text-lg font-bold text-white">Direct Farm-to-Fork Model</span>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-amber-500 text-black font-black flex items-center justify-center text-xl">
                      QR
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Catalog Section */}
      <section className="py-24 bg-[#04120a] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Export Grade Offerings"
            title="Nature's Finest, Engineered for Global Freshness"
            subtitle="From luscious ruby-red Bhagwa pomegranates to ultra-low temperature IQF sweet corn, explore our flagship export commodities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onInquiry={onOpenInquiry}
                onPreview={onPreviewProduct}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => { setActivePage('products'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm tracking-wider uppercase transition-all shadow-xl"
            >
              <span>Explore Complete Products Catalog (40+ Items)</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-gradient-to-b from-[#04120a] via-[#072515] to-[#04120a] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="The Shivalik Advantage"
            title="Why Global Corporations Trust Our Harvests"
            subtitle="We blend traditional farmer wisdom with aerospace-grade cold chain engineering to guarantee unmatched product consistency."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-8 rounded-3xl glass-panel border border-white/10 hover:border-emerald-400/60 shadow-2xl flex flex-col justify-between group transition-all"
                >
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-black mb-6 shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-black stroke-[2.5]" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  
                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase">
                    <CheckCircle2 className="w-4 h-4" /> Verified Advantage
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Supply Chain Process */}
      <section className="py-24 bg-[#04120a] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader
            badge="Seamless End-to-End Workflow"
            title="From Soil Vitality to International Retail"
            subtitle="Explore our rigorous 5-stage agricultural supply chain protocol guaranteeing zero quality degradation."
          />

          <div className="relative pt-8 pb-12">
            <div className="hidden lg:block absolute top-1/2 left-10 right-10 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-500 -translate-y-12 opacity-30" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
              {supplyChainSteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative p-6 rounded-3xl bg-[#071d11] border border-emerald-500/30 hover:border-amber-400 shadow-xl text-left group transition-all"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-amber-500 text-black font-display font-black text-xl flex items-center justify-center mb-6 shadow-md">
                    {step.step}
                  </div>

                  <h4 className="text-lg font-display font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {step.title}
                  </h4>
                  
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 bg-gradient-to-b from-[#04120a] to-[#062013] relative overflow-hidden border-t border-emerald-500/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <SectionHeader
            badge="Global Client Endorsements"
            title="What International Supply Chain Leaders Say"
            subtitle="Verified feedback from retail commodity vice presidents and beverage bottling chiefs across Rotterdam, Dubai, and Paris."
          />

          <div className="relative p-8 sm:p-14 rounded-3xl glass-panel border border-emerald-400/40 shadow-2xl">
            <Quote className="w-12 h-12 text-emerald-500/30 mx-auto mb-6" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <p className="text-lg sm:text-2xl font-display font-normal text-slate-100 italic leading-relaxed max-w-3xl mx-auto">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                <div>
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, r) => (
                      <Sparkles key={r} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <h4 className="font-display font-bold text-white text-lg">
                    {testimonials[activeTestimonial].author}
                  </h4>
                  <p className="text-xs font-mono text-emerald-300/80 uppercase tracking-wide">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-white/10">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeTestimonial === i ? 'w-8 bg-emerald-400' : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 bg-[#062013] relative z-10 border-t border-emerald-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-12 sm:p-16 rounded-3xl bg-gradient-to-r from-emerald-900 via-[#07361f] to-teal-900 border border-emerald-400/50 shadow-2xl relative overflow-hidden">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4">
              Ready to Secure Export-Grade Harvest Allocations?
            </h3>
            <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto mb-10">
              Connect with our dedicated global trading desks today for immediate contract farming specifications and custom container quotes.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={() => onOpenInquiry('Strategic Supply Contract')}
                className="px-10 py-5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-black font-black text-sm uppercase tracking-wider shadow-xl hover:shadow-amber-400/40 transform hover:-translate-y-1 transition-all"
              >
                Request Custom Export Quote
              </button>
              <button
                onClick={() => { setActivePage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-10 py-5 rounded-full bg-black/60 hover:bg-black text-white font-bold text-sm uppercase tracking-wider border border-white/20 transition-all"
              >
                View Worldwide Hubs
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
