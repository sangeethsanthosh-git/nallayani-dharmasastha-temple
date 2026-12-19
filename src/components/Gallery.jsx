import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ayyappaDeity from '../assets/temple/ayyappa.webp';
import templeBlueprint from '../assets/temple-blueprint.jpg';
import templeCourtyard from '../assets/temple/courtyard.webp';

const galleryItems = [
  { id: 1, title: 'തിരുമുറ്റം', category: 'temple', image: templeMural },
  { id: 2, title: 'ക്ഷേത്ര നക്ഷ', category: 'architecture', image: templeBlueprint },
  { id: 3, title: 'അയ്യപ്പന്റെ പ്രതിരൂപം', category: 'temple', image: ayyappaDeity },
  { id: 4, title: 'ദീപാലങ്കാരം', category: 'festivals', image: 'https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'ശാസ്താ പൂജ', category: 'poojas', image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80' },
  { id: 6, title: 'സന്ധ്യാ ദീപം', category: 'events', image: 'https://images.unsplash.com/photo-1621360811992-699a6ee94f23?auto=format&fit=crop&w=800&q=80' },
];

const categories = [
  { id: 'all', name: 'എല്ലാം / ALL' },
  { id: 'temple', name: 'ക്ഷേത്രം / TEMPLE' },
  { id: 'festivals', name: 'ഉത്സവങ്ങൾ / FESTIVALS' },
  { id: 'poojas', name: 'പൂജകൾ / POOJAS' },
  { id: 'events', name: 'പരിപാടികൾ / EVENTS' },
  { id: 'architecture', name: 'വാസ്തുശില്പം / ARCHITECTURE' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const currentIndex = selectedImage ? filteredItems.findIndex(item => item.id === selectedImage.id) : -1;

  const handleNext = useCallback(() => {
    if (currentIndex < filteredItems.length - 1) {
      setSelectedImage(filteredItems[currentIndex + 1]);
    } else {
      setSelectedImage(filteredItems[0]); // Loop back to start
    }
  }, [currentIndex, filteredItems]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setSelectedImage(filteredItems[currentIndex - 1]);
    } else {
      setSelectedImage(filteredItems[filteredItems.length - 1]); // Loop back to end
    }
  }, [currentIndex, filteredItems]);

  const handleClose = useCallback(() => {
    setSelectedImage(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'Escape') handleClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, handleNext, handlePrevious, handleClose]);

  // Touch swipe support
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) handleNext();
    if (isRightSwipe) handlePrevious();
  };

  return (
    <section id="gallery" className="relative py-20 px-4 md:px-8 bg-[#FAF7F0] min-h-screen">
      {/* Decorative Texture/Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#6B1F1F 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#D8A43A] tracking-[0.2em] text-sm md:text-base font-semibold mb-4 uppercase">
            [8] ചിത്രശാല // Temple Gallery
          </p>
          <h2 className="text-4xl md:text-5xl font-malayalam text-[#4A332B] mb-6">
            പ്രകാശപൂർണ്ണമായ ദൃശ്യങ്ങൾ
          </h2>
          <div className="w-24 h-1 bg-[#D8A43A] mx-auto rounded-full"></div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-5 py-2.5 rounded-full font-malayalam text-sm md:text-base transition-all duration-300 border-2 ${
                filter === category.id 
                  ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#6B1F1F] shadow-lg' 
                  : 'bg-transparent text-[#4A332B] border-[#D8A43A] hover:bg-[#D8A43A] hover:text-[#FAF7F0]'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group cursor-pointer relative overflow-hidden rounded-md border-4 border-[#D8A43A]/20 bg-white shadow-xl hover:border-[#D8A43A] transition-all duration-500"
                onClick={() => setSelectedImage(item)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A332B]/90 via-[#4A332B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-[#D8A43A] text-xs uppercase tracking-wider mb-2">{item.category}</p>
                    <h3 className="font-malayalam text-xl text-[#FAF7F0]">{item.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* Close Button */}
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 z-50 p-2 text-white/70 hover:text-white bg-black/50 hover:bg-[#6B1F1F] rounded-full transition-colors"
              aria-label="Close"
            >
              <X size={28} />
            </button>

            {/* Navigation Buttons */}
            <button 
              onClick={(e) => { e.stopPropagation(); handlePrevious(); }}
              className="absolute left-4 z-50 p-3 text-white/70 hover:text-white bg-black/50 hover:bg-[#D8A43A] rounded-full transition-colors hidden md:block"
              aria-label="Previous image"
            >
              <ChevronLeft size={32} />
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); handleNext(); }}
              className="absolute right-4 z-50 p-3 text-white/70 hover:text-white bg-black/50 hover:bg-[#D8A43A] rounded-full transition-colors hidden md:block"
              aria-label="Next image"
            >
              <ChevronRight size={32} />
            </button>

            {/* Image Container */}
            <div 
              className="w-full h-full max-w-6xl max-h-screen p-4 flex flex-col items-center justify-center"
              onClick={handleClose} // Clicking outside image closes lightbox
            >
              <motion.img 
                key={selectedImage.id} // Forces animation re-run when image changes
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                src={selectedImage.image} 
                alt={selectedImage.title}
                className="max-w-full max-h-[85vh] object-contain shadow-2xl border-4 border-[#D8A43A]/50"
                onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
              />
              
              {/* Image Info */}
              <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center pointer-events-none">
                <div className="bg-black/60 px-6 py-3 rounded-full flex flex-col items-center backdrop-blur-md">
                  <h3 className="font-malayalam text-xl text-[#FAF7F0] mb-1">{selectedImage.title}</h3>
                  <p className="text-[#D8A43A] text-sm">
                    {currentIndex + 1} / {filteredItems.length}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
