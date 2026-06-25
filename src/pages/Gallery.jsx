import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { ZoomIn, X, ChevronLeft, ChevronRight, Sparkles, Filter, ShieldCheck, Globe } from 'lucide-react';
import { ProductArtwork, WarehouseTechSVG, FarmLandscapeSVG, GlobalTraceabilitySVG } from '../components/AgroGraphics';

const galleryItems = [
  {
    id: 'g1',
    category: 'Lush Vineyards & Farms',
    title: 'Sun-Drenched Vineyard Foothills',
    subtitle: 'Nashik Agro-Zone, Maharashtra',
    span: 'md:col-span-2 md:row-span-2',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    art: FarmLandscapeSVG
  },
  {
    id: 'g2',
    category: 'Aseptic & IQF Processing',
    title: 'Automated Laser Brix Sorting',
    subtitle: 'Packhouse Line 4',
    span: 'md:col-span-1 md:row-span-1',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    art: WarehouseTechSVG
  },
  {
    id: 'g3',
    category: 'Lush Vineyards & Farms',
    title: 'Bhagwa Ruby Pomegranate Harvest',
    subtitle: 'Contract Farmer Cooperative',
    span: 'md:col-span-1 md:row-span-2',
    image: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=800&q=80',
    art: () => <ProductArtwork category="Fresh Export Produce" name="Shivalik Pomegranate" />
  },
  {
    id: 'g4',
    category: 'Mega Infrastructure',
    title: '150-Acre Shivalik Food Park Aerial',
    subtitle: '100% Solar Roof Canopy',
    span: 'md:col-span-2 md:row-span-1',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80',
    art: GlobalTraceabilitySVG
  },
  {
    id: 'g5',
    category: 'Aseptic & IQF Processing',
    title: 'Cryogenic IQF Fluidized Bed Tunnel',
    subtitle: '-40°C Cryogenic Chamber',
    span: 'md:col-span-1 md:row-span-1',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80',
    art: () => <ProductArtwork category="IQF Cryogenic Frozen" name="IQF Frozen" />
  },
  {
    id: 'g6',
    category: 'International Transit',
    title: 'Refrigerated Container Port Verification',
    subtitle: 'Maersk Maritime Allocation Hub',
    span: 'md:col-span-1 md:row-span-2',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    art: WarehouseTechSVG
  },
  {
    id: 'g7',
    category: 'Mega Infrastructure',
    title: 'NABL Accredited GC-MS Lab Testing',
    subtitle: 'Zero Pesticide Residue Verification',
    span: 'md:col-span-2 md:row-span-1',
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=80',
    art: GlobalTraceabilitySVG
  },
  {
    id: 'g8',
    category: 'Lush Vineyards & Farms',
    title: 'Women Agronomists in Field Survey',
    subtitle: 'Satellite Moisture Telemetry Check',
    span: 'md:col-span-1 md:row-span-1',
    image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
    art: FarmLandscapeSVG
  }
];

export default function Gallery({ onOpenInquiry }) {
  const [selectedFilter, setSelectedFilter] = useState('All Imagery');
  const [activeLightbox, setActiveLightbox] = useState(null);

  const filters = [
    'All Imagery',
    'Lush Vineyards & Farms',
    'Aseptic & IQF Processing',
    'Mega Infrastructure',
    'International Transit'
  ];

  const filteredItems = galleryItems.filter(
    (item) => selectedFilter === 'All Imagery' || item.category === selectedFilter
  );

  const handleNext = () => {
    const idx = filteredItems.findIndex((x) => x.id === activeLightbox.id);
    setActiveLightbox(filteredItems[(idx + 1) % filteredItems.length]);
  };

  const handlePrev = () => {
    const idx = filteredItems.findIndex((x) => x.id === activeLightbox.id);
    setActiveLightbox(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
  };

  return (
    <div className="pt-32 pb-24 bg-[#04120a] min-h-screen text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Visual Archive"
          title="Inside The Shivalik Global Ecosystem"
          subtitle="Immerse yourself in our high-definition photographic showcase captured across lush Maharashtra orchards, automated IQF packhouses, and Rotterdam maritime hubs."
        />

        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {filters.map((fil) => {
            const isActive = selectedFilter === fil;
            return (
              <button
                key={fil}
                onClick={() => setSelectedFilter(fil)}
                className={`px-5 py-2 rounded-full text-xs font-mono transition-all border ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-black font-extrabold border-emerald-400 shadow-md shadow-emerald-500/30 scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
                }`}
              >
                {fil}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 auto-rows-[220px] gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => {
              const ArtComp = item.art;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  onClick={() => setActiveLightbox(item)}
                  className={`group relative rounded-3xl overflow-hidden border border-white/10 hover:border-emerald-400 cursor-pointer shadow-xl bg-black ${item.span}`}
                >
                  <ArtComp />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-30 hover:opacity-75"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity pointer-events-none" />

                  <div className="absolute inset-0 p-6 flex flex-col justify-end z-10 pointer-events-none">
                    <span className="text-[10px] font-mono uppercase text-emerald-400 tracking-widest block mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-display font-bold text-white text-lg sm:text-xl group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-300 font-mono mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="absolute top-4 right-4 z-20 p-3 rounded-2xl bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-emerald-400" />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightbox && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-2xl p-4 sm:p-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative max-w-5xl w-full max-h-[90vh] rounded-3xl overflow-hidden bg-[#04120a] border border-emerald-500/40 shadow-2xl flex flex-col"
              >
                <button
                  onClick={() => setActiveLightbox(null)}
                  className="absolute top-6 right-6 z-30 p-3 rounded-full bg-black/70 hover:bg-emerald-500 text-white hover:text-black border border-white/20 transition-all"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="relative flex-1 bg-black overflow-hidden min-h-[400px] sm:min-h-[550px] flex items-center justify-center">
                  <activeLightbox.art />
                  <img
                    src={activeLightbox.image}
                    alt={activeLightbox.title}
                    className="absolute inset-0 w-full h-full object-contain max-h-[70vh] relative z-10 opacity-70"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 rounded-full bg-black/70 hover:bg-emerald-500 text-white hover:text-black border border-white/20 transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 rounded-full bg-black/70 hover:bg-emerald-500 text-white hover:text-black border border-white/20 transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 bg-[#061e11] border-t border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-20">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">
                      {activeLightbox.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
                      {activeLightbox.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-mono mt-0.5">
                      📍 {activeLightbox.subtitle}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const title = activeLightbox.title;
                      setActiveLightbox(null);
                      onOpenInquiry(`Media License Inquiry for ${title}`);
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-400 text-black font-extrabold text-xs uppercase tracking-wider"
                  >
                    Request High-Res Asset
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
