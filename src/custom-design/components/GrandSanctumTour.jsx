import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ZoomIn, ZoomOut, RotateCcw, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { ARCHITECTURAL_HOTSPOTS } from '../data/grandTempleData';
import blueprintImage from '../../assets/temple-blueprint.jpg';

export default function GrandSanctumTour() {
  const [activeHotspot, setActiveHotspot] = useState(ARCHITECTURAL_HOTSPOTS[0]);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.3, 2.2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.3, 1));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <section id="grand-sanctum" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <Compass className="w-3.5 h-3.5 text-[#F5C255]" />
            വാസ്തുവിദ്യ & ക്ഷേത്ര സമുച്ചയം
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            ക്ഷേത്ര വാസ്തുവിദ്യാ ദർശനം
          </h2>
          <p className="mt-4 font-serif text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            കേരളീയ തച്ചുശാസ്ത്ര വിധിപ്രകാരം നിർമ്മിതമായ ശ്രീകോവിലും പുണ്യസങ്കേതങ്ങളും അടുത്തറിയാം.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-6" />
        </div>

        {/* Interactive Sanctum Explorer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left / Top: Interactive Blueprint Viewer */}
          <div className="lg:col-span-7 editorial-frame bg-[#FFFDF7] rounded-3xl p-4 sm:p-6 shadow-2xl relative overflow-hidden">
            
            {/* Top Toolbar */}
            <div className="flex items-center justify-between pb-4 border-b border-[#D8A43A]/30 mb-4">
              <span className="font-serif text-xs font-bold text-[#6B1F1F] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#B87418]" />
                ക്ഷേത്ര നക്ഷാ ദർശനം (വിരൽ തൊട്ട് കാണുക)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleZoomIn}
                  className="p-2 rounded-lg bg-[#FAF7F0] border border-[#D8A43A]/40 text-[#4A332B] hover:bg-[#E8D9B5]/40 transition-colors shadow-sm"
                  title="വലുതാക്കുക"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-2 rounded-lg bg-[#FAF7F0] border border-[#D8A43A]/40 text-[#4A332B] hover:bg-[#E8D9B5]/40 transition-colors shadow-sm"
                  title="ചെറുതാക്കുക"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="p-2 rounded-lg bg-[#FAF7F0] border border-[#D8A43A]/40 text-[#4A332B] hover:bg-[#E8D9B5]/40 transition-colors shadow-sm"
                  title="യഥാസ്ഥാനം"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Blueprint Container */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/5 flex items-center justify-center border border-[#D8A43A]/20 cursor-grab active:cursor-grabbing">
              <div
                className="relative w-full h-full transition-transform duration-300 ease-out"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={blueprintImage}
                  alt="നല്ലായണി ക്ഷേത്ര വാസ്തുവിദ്യാ നക്ഷ"
                  className="w-full h-full object-cover rounded-xl"
                />

                {/* Clickable Hotspot Pins */}
                {ARCHITECTURAL_HOTSPOTS.map((spot) => {
                  const isSelected = activeHotspot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => setActiveHotspot(spot)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform ${
                        isSelected ? 'scale-125 z-20' : 'scale-100 z-10 hover:scale-110'
                      }`}
                      title={spot.nameMl}
                    >
                      <span className="relative flex h-8 w-8">
                        <span
                          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            isSelected ? 'bg-amber-400' : 'bg-red-400'
                          }`}
                        />
                        <span
                          className={`relative inline-flex rounded-full h-8 w-8 items-center justify-center text-xs font-bold text-white shadow-lg border-2 border-white ${
                            isSelected ? 'bg-[#6B1F1F]' : 'bg-[#B87418]'
                          }`}
                        >
                          ॐ
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hotspot quick selector buttons */}
            <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[#D8A43A]/30">
              {ARCHITECTURAL_HOTSPOTS.map((spot) => (
                <button
                  key={spot.id}
                  onClick={() => setActiveHotspot(spot)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-serif font-bold transition-all border ${
                    activeHotspot.id === spot.id
                      ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-md'
                      : 'bg-[#FAF7F0] text-[#4A332B] border-[#D8A43A]/30 hover:bg-[#E8D9B5]/40'
                  }`}
                >
                  {spot.nameMl}
                </button>
              ))}
            </div>

          </div>

          {/* Right / Bottom: Deep Architectural Detail Sheet */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeHotspot.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="editorial-frame bg-[#FFFDF7] rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#D8A43A]/40"
              >
                <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] font-bold mb-2">
                  <Sparkles className="w-4 h-4 text-[#F5C255]" />
                  <span>വാസ്തു വിശേഷത</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#6B1F1F] mb-4">
                  {activeHotspot.nameMl}
                </h3>

                <p className="font-serif text-base text-[#4A332B]/90 leading-relaxed mb-6">
                  {activeHotspot.description}
                </p>

                <div className="space-y-3 pt-4 border-t border-[#D8A43A]/30">
                  <span className="text-xs font-serif font-bold text-[#6B1F1F]">
                    പ്രധാന സവിശേഷതകൾ:
                  </span>
                  <div className="grid gap-2">
                    {activeHotspot.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm font-serif text-[#4A332B]/85 bg-[#FAF7F0] p-2.5 rounded-xl border border-[#D8A43A]/20">
                        <CheckCircle2 className="w-4 h-4 text-[#B87418] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            <div className="bg-[#6B1F1F] text-[#FAF7F0] rounded-3xl p-6 sm:p-8 shadow-xl border border-[#F5C255]/50 relative overflow-hidden">
              <div className="absolute right-4 top-4 text-7xl text-[#F5C255]/10 font-serif">ॐ</div>
              <p className="text-xs font-serif text-[#F5C255] font-bold mb-2">
                തച്ചുശാസ്ത്ര പാരമ്പര്യം
              </p>
              <blockquote className="font-serif text-sm sm:text-base italic leading-relaxed text-[#FAF7F0]/95 relative z-10">
                "ശ്രീകോവിലിന്റെ ഓരോ അളവുകോലും പ്രകൃതിയുടെയും പ്രപഞ്ച ഊർജ്ജത്തിന്റെയും സമന്വയമായി രൂപപ്പെടുത്തിയതാണ്."
              </blockquote>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
