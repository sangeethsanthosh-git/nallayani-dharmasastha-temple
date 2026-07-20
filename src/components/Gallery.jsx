import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { galleryItems } from '../data/templeData';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = [
    { id: 'all', name: 'എല്ലാം' },
    { id: 'temple', name: 'ശ്രീകോവിൽ' },
    { id: 'festivals', name: 'ഉത്സവങ്ങൾ' },
    { id: 'poojas', name: 'പൂജകൾ' },
    { id: 'renovation', name: 'പുനരുദ്ധാരണം' },
    { id: 'old', name: 'പുരാതനം' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <span className="section-index">[8] ചിത്രശാല // മ്യൂസിയം പ്രദർശനം</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            പ്രകാശപൂർണ്ണമായ ദൃശ്യങ്ങൾ
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]"></div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-16">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-xs font-serif tracking-[0.12em] sm:tracking-widest uppercase transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#6B1F1F] text-[#FAF7F0] shadow-md border border-[#D8A43A]'
                  : 'bg-[#E8D9B5]/30 text-[#4A332B] hover:bg-[#D8A43A]/20 border border-[#D8A43A]/30'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Museum masonry gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => setLightboxImage(item)}
              className="editorial-frame group relative rounded-xl overflow-hidden shadow-lg cursor-pointer aspect-4/3 bg-[#E8D9B5]/20 p-2 bg-[#FAF7F0]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover rounded group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#6B1F1F]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-[#FAF7F0] font-serif font-bold text-lg tracking-wide mb-1">
                  {item.title}
                </span>
                <span className="text-[#D8A43A] text-xs font-serif tracking-widest uppercase">വലുതായി കാണുക</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Immersive Lightbox */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-50 bg-[#121212]/95 flex items-center justify-center p-4 backdrop-blur-md"
            >
              <div
                onClick={e => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-[#FAF7F0] rounded-2xl overflow-hidden border border-[#D8A43A] shadow-2xl"
              >
                <button
                  onClick={() => setLightboxImage(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#6B1F1F] text-[#FAF7F0] flex items-center justify-center hover:bg-[#4A1414] transition-colors shadow-lg"
                >
                  <X className="w-5 h-5 text-[#D8A43A]" />
                </button>
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                className="w-full max-h-[64vh] sm:max-h-[70vh] object-cover"
                />
                <div className="p-5 sm:p-8 text-center border-t border-[#D8A43A]/30">
                  <h3 className="text-xl font-bold font-serif text-[#6B1F1F] mb-1">
                    {lightboxImage.title}
                  </h3>
                  <p className="text-xs font-serif text-[#4A332B]/70 tracking-widest uppercase">നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
