import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Sparkles, Sprout, ShieldCheck, Download, ArrowUpRight } from 'lucide-react';

const allProducts = [
  {
    id: 'pr1',
    category: 'Fresh Export Produce',
    name: 'Shivalik Bhagwa Pomegranates',
    specs: 'Brix 16°+ | Caliber 250g-350g',
    grade: 'GlobalG.A.P Grade A',
    description: 'Deep ruby arils with soft seeds and high antioxidant brix. Laser-sorted and packed in automated modified atmosphere cartons.',
    image: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#881337] via-[#4c0519] to-[#04120a]'
  },
  {
    id: 'pr2',
    category: 'Fresh Export Produce',
    name: 'Thompson Seedless Table Grapes',
    specs: 'Berry Size 18mm+ | Sweet Crisp',
    grade: 'BRCGS Export Grade',
    description: 'Pre-cooled within 4 hours of picking. Cryogenically temperature monitored ensuring zero moisture loss during maritime transit.',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#065f46] via-[#042f2c] to-[#04120a]'
  },
  {
    id: 'pr3',
    category: 'Fresh Export Produce',
    name: 'Kesar & Alphonso Export Mangoes',
    specs: 'Golden Aroma | Pulp Rich',
    grade: 'USDA Organic Certified',
    description: 'Handpicked at peak physiological maturity. Vapor heat treated against fruit flies and packed in cushioned export trays.',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#d97706] via-[#78350f] to-[#04120a]'
  },
  {
    id: 'pr4',
    category: 'Aseptic Concentrates',
    name: 'Alphonso Mango Puree 28° Brix',
    specs: '100% Natural | Aseptic Drum',
    grade: 'FSSAI & FDA Halal',
    description: 'Flash pasteurized in continuous aseptic lines. Zero preservatives. Ideal for international beverage, nectar, and dairy OEMs.',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#ea580c] via-[#9a3412] to-[#04120a]'
  },
  {
    id: 'pr5',
    category: 'Aseptic Concentrates',
    name: 'Pink Guava Pulp 10° Brix',
    specs: 'Acid 0.5% | Smooth Texture',
    grade: 'ISO 22000 Certified',
    description: 'Extracted from ripe pink guavas grown in our contract farmer zones. Retains natural ascorbic acid and exotic aroma.',
    image: 'https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#be123c] via-[#881337] to-[#04120a]'
  },
  {
    id: 'pr6',
    category: 'Aseptic Concentrates',
    name: 'Tomato Paste 36° Brix Cold Break',
    specs: 'Bostwick 5-7cm | Deep Red',
    grade: 'BRCGS Grade AA',
    description: 'High lycopene content paste produced in automated vacuum evaporators. Packaged in 215kg aseptic bags in steel drums.',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#991b1b] via-[#7f1d1d] to-[#04120a]'
  },
  {
    id: 'pr7',
    category: 'IQF Cryogenic Frozen',
    name: 'IQF Sweet Corn Kernels',
    specs: '-40°C Cryogenic Frozen',
    grade: 'Zero Ice Crystal AA',
    description: 'Flash frozen in fluidized bed tunnels preserving cell structure, natural vibrant sweetness, and harvest day nutritional profile.',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#eab308] via-[#a16207] to-[#04120a]'
  },
  {
    id: 'pr8',
    category: 'IQF Cryogenic Frozen',
    name: 'IQF Frozen Green Peas & Mixed Veg',
    specs: 'Caliber 8-10mm | Blanch Ready',
    grade: 'Global Export Ready',
    description: 'Individually quick frozen within 6 hours of harvest. Free flowing tender green peas free from blanching discoloration.',
    image: 'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#15803d] via-[#166534] to-[#04120a]'
  },
  {
    id: 'pr9',
    category: 'IQF Cryogenic Frozen',
    name: 'IQF Frozen Pomegranate Arils',
    specs: 'Convenience Retail Packs',
    grade: 'Ready to Eat Safe',
    description: 'Hygienically extracted ruby red Bhagwa arils cryogenically sealed. Supplied in retail pillow pouches or food service bulk boxes.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#881337] via-[#4c0519] to-[#04120a]'
  },
  {
    id: 'pr10',
    category: 'Argo Staples & Oils',
    name: 'Cold Pressed Wood-Churned Groundnut Oil',
    specs: 'Unrefined | Virgin Grade',
    grade: 'Traditional Lakdi Ghani',
    description: 'Extracted at ambient temperature preserving natural tocopherols and rich nutty flavor. Zero trans-fats and chemical additives.',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#b45309] via-[#78350f] to-[#04120a]'
  },
  {
    id: 'pr11',
    category: 'Argo Staples & Oils',
    name: 'Organic Super Millets (Foxtail / Ragi)',
    specs: 'Gluten Free | Ancient Grain',
    grade: 'USDA Organic Certified',
    description: 'Sourced directly from tribal farmer cooperatives. Rich in dietary fiber, iron, and calcium. Cleaned and de-stoned optically.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#a16207] via-[#713f12] to-[#04120a]'
  },
  {
    id: 'pr12',
    category: 'Argo Staples & Oils',
    name: 'A2 Vedic Cultured Cow Ghee',
    specs: 'Bilona Churned | Grass Fed',
    grade: 'Ayurvedic Export Purity',
    description: 'Crafted from indigenous Gir and Sahiwal A2 milk curd using traditional bilona churn methods. Intense golden aroma and buttery richness.',
    image: 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&w=800&q=80',
    fallbackGradient: 'from-[#f59e0b] via-[#b45309] to-[#04120a]'
  }
];

export default function Products({ onOpenInquiry, onPreviewProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All Offerings');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All Offerings',
    'Fresh Export Produce',
    'Aseptic Concentrates',
    'IQF Cryogenic Frozen',
    'Argo Staples & Oils'
  ];

  const filteredProducts = allProducts.filter((p) => {
    const matchesCategory = selectedCategory === 'All Offerings' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 bg-[#04120a] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          badge="International Commodity Catalog"
          title="Engineered Agricultural Offerings"
          subtitle="Explore our comprehensive export portfolio engineered with aerospace precision. Every commodity adheres to rigorous BRCGS Grade AA+ specifications."
        />

        {/* Filter Controls Bar */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/80" />
            <input
              type="text"
              placeholder="Search products by brix brix, grade, or commodity name (e.g. Puree, Grapes)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/60 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-all shadow-xl"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all border ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-black font-extrabold border-emerald-400 shadow-lg shadow-emerald-500/25 scale-105'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onInquiry={onOpenInquiry}
                onPreview={onPreviewProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 p-8 rounded-3xl glass-panel">
            <Sprout className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h4 className="text-xl font-display font-bold text-slate-400">No matching agricultural commodities found.</h4>
            <p className="text-xs text-slate-500 mt-2">Try clearing your search filters or request custom contract processing.</p>
            <button
              onClick={() => { setSelectedCategory('All Offerings'); setSearchQuery(''); }}
              className="mt-6 px-6 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-mono uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom OEM Spec Sheet Banner */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-emerald-950 via-[#072a18] to-teal-950 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block">Private Label & Contract OEM</span>
            <h3 className="text-2xl font-display font-bold text-white">Need Custom Packaging or Spec Modifications?</h3>
            <p className="text-sm text-slate-300">We manufacture private label retail pouches, aseptic juice drums, and custom brix formulations.</p>
          </div>
          <button
            onClick={() => onOpenInquiry('OEM Private Label Formulation Request')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-400 to-amber-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg flex-shrink-0"
          >
            <span>Discuss OEM Specifications</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
