import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Eye } from 'lucide-react';
import ayyappaDeity from '../../assets/ayyappa-deity.jpg';
import templeBlueprint from '../../assets/temple-blueprint.jpg';
import templeMural from '../../assets/temple-mural.png';
import westernGhatsDay from '../../assets/western-ghats-day.jpg';
import westernGhatsNight from '../../assets/western-ghats-night.jpg';

const GALLERY_PHOTOS = [
  { id: 1, title: 'ശ്രീകോവിൽ ദിവ്യ സന്നിധി', category: 'temple', image: westernGhatsDay },
  { id: 2, title: 'സന്ധ്യാ ദീപാരാധന & ദീപസ്തംഭം', category: 'rituals', image: westernGhatsNight },
  { id: 3, title: 'ശ്രീ ധർമ്മശാസ്താ തിരുസ്വരൂപം', category: 'deity', image: ayyappaDeity },
  { id: 4, title: 'ക്ഷേത്ര വാസ്തുവിദ്യാ നക്ഷ', category: 'architecture', image: templeBlueprint },
  { id: 5, title: 'പുരാതന ക്ഷേത്ര ചുമർചിത്രം', category: 'heritage', image: templeMural },
  { id: 6, title: 'ഉത്സവ ദീപാലങ്കാരം', category: 'festivals', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80' },
];

const CATEGORIES = [
  { id: 'all', name: 'എല്ലാം' },
  { id: 'temple', name: 'ക്ഷേത്രം' },
  { id: 'rituals', name: 'ദീപാരാധന' },
  { id: 'deity', name: 'പ്രതിഷ്ഠ' },
  { id: 'architecture', name: 'വാസ്തുവിദ്യ' },
];

export default function GrandGallery() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = selectedCat === 'all'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter((p) => p.category === selectedCat);

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filtered.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  return (
    <section id="grand-gallery" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <ImageIcon className="w-3.5 h-3.5 text-[#F5C255]" />
            ചിത്രശാല
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            ദിവ്യ ദർശന ചിത്രശാല
          </h2>
          <p className="mt-4 font-serif text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രത്തിന്റെ ഭക്തിസാന്ദ്രമായ ദൃശ്യങ്ങൾ.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-6" />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-serif font-bold transition-all border ${
                selectedCat === cat.id
                  ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-md scale-105'
                  : 'bg-[#FFFDF7] text-[#4A332B] border-[#D8A43A]/30 hover:bg-[#E8D9B5]/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              onClick={() => setLightboxIndex(idx)}
              className="editorial-frame bg-[#FFFDF7] rounded-2xl overflow-hidden p-2.5 shadow-xl cursor-pointer group hover:scale-[1.02] transition-transform duration-300 relative aspect-[4/3]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-100"
              />
              <div className="absolute inset-2.5 rounded-xl bg-gradient-to-t from-[#6B1F1F]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[#FAF7F0] font-serif font-bold text-lg mb-1">{item.title}</span>
                <span className="text-[#F5C255] text-xs font-serif flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> വലുതായി കാണുക
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 font-malayalam"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#FAF7F0] border-4 border-[#6B1F1F] rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#6B1F1F] text-[#F5C255] hover:bg-[#4A1414] transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#6B1F1F]/80 text-[#F5C255] hover:bg-[#6B1F1F] transition-colors shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-[#6B1F1F]/80 text-[#F5C255] hover:bg-[#6B1F1F] transition-colors shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <img
                src={filtered[lightboxIndex].image}
                alt={filtered[lightboxIndex].title}
                className="w-full max-h-[70vh] object-cover"
              />

              <div className="p-6 text-center bg-[#FFFDF7] border-t border-[#D8A43A]/30">
                <h4 className="text-xl font-bold font-serif text-[#6B1F1F]">
                  {filtered[lightboxIndex].title}
                </h4>
                <p className="text-xs font-serif text-[#B87418] mt-1">
                  നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം ({lightboxIndex + 1} / {filtered.length})
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
