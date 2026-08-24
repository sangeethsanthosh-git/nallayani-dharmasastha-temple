import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import blueprintImage from '../assets/temple-blueprint.jpg';

const TempleBlueprint = () => {
  const [scale, setScale] = useState(1);
  const containerRef = useRef(null);
  
  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 0.5, 3));
  };
  
  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 0.5, 1));
  };
  
  const handleReset = () => {
    setScale(1);
  };
  
  const handleDoubleClick = () => {
    if (scale > 1) {
      setScale(1);
    } else {
      setScale(2);
    }
  };

  const infoCards = [
    { title: 'പ്രധാന ശ്രീകോവിൽ', subtitle: 'Main Shrine', desc: 'The central sanctum sanctorum housing the deity' },
    { title: 'ദീപസ്തംഭം', subtitle: 'Deepastambham', desc: 'Traditional multi-tiered brass oil lamp pillar' },
    { title: 'ക്ഷേത്ര പ്രവേശനദ്വാരം', subtitle: 'Temple Entrance', desc: 'The main eastern gateway to the temple' },
    { title: 'നാലംബലം', subtitle: 'Nalambalam', desc: 'The pillared structure surrounding the sanctum' },
  ];

  return (
    <section className="py-24 bg-[#FAF7F0] relative overflow-hidden paper-texture">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <div className="absolute top-10 left-10 w-32 h-32 border border-[#D8A43A] rounded-full"></div>
         <div className="absolute bottom-10 right-10 w-48 h-48 border border-[#D8A43A] rounded-full"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-[#B87418] text-sm font-semibold tracking-widest uppercase">
              [4] വാസ്തുശില്പം // Temple Architecture
            </span>
            <h2 className="text-4xl md:text-5xl font-malayalam text-[#4A332B] font-bold">
              ക്ഷേത്ര നക്ഷ
            </h2>
            <h3 className="text-xl md:text-2xl text-[#6B1F1F] font-serif">
              Temple Blueprint & Architecture
            </h3>
            <p className="max-w-2xl text-[#4A332B]/80 font-malayalam leading-relaxed mt-4">
              നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രത്തിന്റെ പാരമ്പര്യ കേരള ശില്പശൈലിയിലുള്ള വാസ്തുവിദ്യാനുസൃതമായ ക്ഷേത്ര നക്ഷ.
            </p>
            <div className="w-16 h-0.5 bg-[#D8A43A] mt-6"></div>
          </motion.div>
        </div>

        {/* Blueprint Viewer */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto mb-16"
        >
          {/* Controls */}
          <div className="absolute top-4 right-4 z-20 flex gap-2 bg-[#FAF7F0]/90 backdrop-blur-sm p-2 rounded-lg border border-[#D8A43A]/30 shadow-lg">
            <button 
              onClick={handleZoomIn}
              className="p-2 text-[#4A332B] hover:text-[#6B1F1F] hover:bg-[#D8A43A]/10 rounded-md transition-colors"
              aria-label="Zoom In"
            >
              <ZoomIn size={20} />
            </button>
            <button 
              onClick={handleZoomOut}
              className="p-2 text-[#4A332B] hover:text-[#6B1F1F] hover:bg-[#D8A43A]/10 rounded-md transition-colors"
              aria-label="Zoom Out"
            >
              <ZoomOut size={20} />
            </button>
            <button 
              onClick={handleReset}
              className="p-2 text-[#4A332B] hover:text-[#6B1F1F] hover:bg-[#D8A43A]/10 rounded-md transition-colors"
              aria-label="Reset Zoom"
            >
              <RotateCcw size={20} />
            </button>
          </div>

          {/* Image Container */}
          <div 
            ref={containerRef}
            className="editorial-frame bg-[#FAF7F0] p-4 md:p-8 rounded-xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing border-2 border-[#D8A43A]/20"
            onDoubleClick={handleDoubleClick}
          >
            <motion.div
              drag={scale > 1}
              dragConstraints={containerRef}
              className="w-full h-full flex items-center justify-center relative"
              style={{
                scale,
                transition: "scale 0.3s ease-out"
              }}
            >
              <img 
                src={blueprintImage} 
                alt="Temple Blueprint Layout" 
                className="w-full h-auto object-contain rounded-sm pointer-events-none shadow-inner"
              />
            </motion.div>
          </div>
          <p className="text-center text-sm text-[#4A332B]/60 mt-4 font-serif italic">
            Double-click to toggle zoom. Drag to pan when zoomed.
          </p>
        </motion.div>

        {/* Info Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
        >
          {infoCards.map((card, index) => (
            <div 
              key={index}
              className="bg-white/50 backdrop-blur-sm border border-[#D8A43A]/30 p-6 rounded-lg text-center hover:border-[#D8A43A] hover:shadow-md transition-all duration-300 group"
            >
              <h4 className="font-malayalam text-xl font-bold text-[#6B1F1F] mb-1 group-hover:text-[#4A332B] transition-colors">
                {card.title}
              </h4>
              <h5 className="font-serif text-sm font-medium text-[#D8A43A] mb-3 uppercase tracking-wider">
                {card.subtitle}
              </h5>
              <div className="w-8 h-px bg-[#D8A43A]/50 mx-auto mb-3"></div>
              <p className="text-[#4A332B]/80 text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default TempleBlueprint;
