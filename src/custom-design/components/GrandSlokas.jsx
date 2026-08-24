import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Quote } from 'lucide-react';
import { SACRED_SLOKAS } from '../data/grandTempleData';

export default function GrandSlokas() {
  const [activeSloka, setActiveSloka] = useState(SACRED_SLOKAS[0]);
  const [speaking, setSpeaking] = useState(false);

  const speakSloka = (text) => {
    if ('speechSynthesis' in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section id="grand-slokas" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <Quote className="w-3.5 h-3.5 text-[#F5C255]" />
            പവിത്ര ശ്ലോകങ്ങൾ
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            ഭക്തിസാന്ദ്രമായ ശാസ്താ മന്ത്രങ്ങൾ
          </h2>
          <p className="mt-4 font-serif text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            നിത്യേന ജപിക്കാവുന്ന പവിത്രമായ ശാസ്താ ഗായത്രി, ധ്യാനശ്ലോകം, ഹരിവരാസനം സങ്കീർത്തനങ്ങൾ.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-6" />
        </div>

        {/* Sloka Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SACRED_SLOKAS.map((sloka) => (
            <button
              key={sloka.id}
              onClick={() => {
                if (speaking) window.speechSynthesis.cancel();
                setSpeaking(false);
                setActiveSloka(sloka);
              }}
              className={`px-6 py-3 rounded-2xl font-serif text-sm font-bold transition-all border ${
                activeSloka.id === sloka.id
                  ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-xl scale-105'
                  : 'bg-[#FFFDF7] text-[#4A332B] border-[#D8A43A]/30 hover:bg-[#E8D9B5]/40'
              }`}
            >
              {sloka.titleMl}
            </button>
          ))}
        </div>

        {/* Active Sloka Manuscript Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            key={activeSloka.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="editorial-frame bg-[#FFFDF7] rounded-3xl p-8 sm:p-14 shadow-2xl border-4 border-[#D8A43A]/40 relative overflow-hidden text-center"
          >
            <div className="absolute top-4 right-6 text-9xl text-[#D8A43A]/10 font-serif pointer-events-none">ॐ</div>

            <h3 className="text-2xl sm:text-4xl font-bold font-serif text-[#6B1F1F] mb-8">
              {activeSloka.titleMl}
            </h3>

            <div className="bg-[#FAF7F0] p-6 sm:p-10 rounded-2xl border-2 border-[#D8A43A]/40 mb-8 shadow-inner">
              <blockquote className="font-serif text-xl sm:text-2xl leading-[2] text-[#6B1F1F] font-semibold whitespace-pre-line">
                {activeSloka.sanskrit}
              </blockquote>
            </div>

            <div className="text-left space-y-3 max-w-2xl mx-auto pt-4 border-t border-[#D8A43A]/30">
              <div className="text-xs font-serif font-bold text-[#6B1F1F]">
                ആത്മീയ അർത്ഥം:
              </div>
              <p className="font-serif text-base text-[#4A332B]/90 leading-relaxed">
                {activeSloka.meaningMl}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D8A43A]/30 flex items-center justify-center">
              <button
                onClick={() => speakSloka(activeSloka.sanskrit)}
                className={`px-6 py-3 rounded-full font-serif font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                  speaking
                    ? 'bg-red-700 text-white'
                    : 'bg-[#6B1F1F] hover:bg-[#4A1414] text-[#FAF7F0]'
                }`}
              >
                {speaking ? <VolumeX className="w-4 h-4 text-[#F5C255]" /> : <Volume2 className="w-4 h-4 text-[#F5C255]" />}
                <span>{speaking ? 'ശ്ലോകം നിർത്തുക' : 'ശ്ലോകം കേൾക്കുക'}</span>
              </button>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
