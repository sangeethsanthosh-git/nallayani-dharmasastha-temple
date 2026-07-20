import React from 'react';
import { aboutData } from '../data/templeData';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Editorial Magazine Spread Header */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <span className="section-index">[1] ആമുഖം // ദർശനം</span>
          <h2 className="text-4xl sm:text-4xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്ര മഹാത്മ്യം
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]"></div>
        </div>

        {/* Asymmetrical Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16 sm:mb-20 lg:mb-28">
          
          <div className="lg:col-span-7 space-y-8">
            <p className="text-lg sm:text-2xl leading-[1.95] sm:leading-[2.1] font-serif text-[#4A332B] font-light">
              {aboutData.intro}
            </p>
            <p className="text-base sm:text-lg leading-[2.2] font-serif text-[#4A332B]/85">
              {aboutData.importance}
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="editorial-frame p-3 bg-[#FAF7F0] rounded-lg shadow-xl transform rotate-1">
              <img
                src="https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1000&q=85"
                alt="Temple Lamps Glow"
                className="w-full h-72 sm:h-[420px] object-cover rounded filter contrast-[1.05]"
              />
              <div className="pt-4 pb-2 px-2 text-center">
                <span className="text-xs font-serif text-[#B87418] tracking-widest uppercase">സന്ധ്യാസമയത്തെ നിലവിളക്ക് പ്രഭ</span>
              </div>
            </div>
          </div>

        </div>

        {/* Deity & Spiritual Significance Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pt-12 sm:pt-16 border-t border-[#D8A43A]/30 mb-16 sm:mb-20 lg:mb-28">
          <div className="lg:col-span-5">
            <span className="section-index">[1.1] പ്രതിഷ്ഠാ വിശേഷം</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#6B1F1F] mb-4">ശ്രീ ധർമ്മശാസ്താവ്</h3>
            <p className="text-base font-serif leading-[2.2] text-[#4A332B]/90">
              {aboutData.mainDeity}
            </p>
          </div>
          <div className="lg:col-span-7 bg-[#E8D9B5]/25 editorial-frame p-6 sm:p-12 rounded-xl">
            <span className="section-index">[1.2] ആത്മീയ ചൈതന്യം</span>
            <p className="text-base sm:text-lg font-serif leading-[2.2] text-[#4A332B]/90">
              {aboutData.spiritualSignificance}
            </p>
          </div>
        </div>

        {/* Sanskrit Verse - Manuscript Style */}
        <div className="max-w-4xl mx-auto editorial-frame bg-[#E8D9B5]/20 p-6 sm:p-12 lg:p-20 rounded-2xl text-center relative overflow-hidden">
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-[#D8A43A]/20 text-8xl font-serif select-none pointer-events-none">
            ॐ
          </div>
          <div className="relative z-10">
            <span className="section-index">[1.3] പവിത്ര ശ്ലോകം</span>
            <p className="text-xl sm:text-3xl font-serif font-bold text-[#6B1F1F] whitespace-pre-line leading-[1.9] sm:leading-[2.2] my-8">
              {aboutData.sanskritVerse}
            </p>
            <div className="w-16 h-px bg-[#D8A43A] mx-auto my-6"></div>
            <p className="text-base font-serif italic text-[#4A332B]/90 leading-relaxed max-w-xl mx-auto">
              "{aboutData.meaning}"
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
