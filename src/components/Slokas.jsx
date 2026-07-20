import React, { useState } from 'react';
import { Volume2, Flame } from 'lucide-react';
import { slokasList } from '../data/templeData';

export default function Slokas() {
  const [playingId, setPlayingId] = useState(null);

  const handlePlayAudio = (id) => {
    setPlayingId(id);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const slokaObj = slokasList.find(s => s.id === id);
      if (slokaObj) {
        const utterance = new SpeechSynthesisUtterance(slokaObj.title + ". " + slokaObj.sloka);
        utterance.lang = 'ml-IN';
        utterance.onend = () => setPlayingId(null);
        utterance.onerror = () => setPlayingId(null);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      setTimeout(() => setPlayingId(null), 3000);
    }
  };

  return (
    <section id="slokas" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24 text-center">
          <div className="flex items-center justify-center gap-2 text-[#D8A43A] mb-3">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <span className="section-index">[6] സ്തോത്രങ്ങൾ // പവിത്ര മന്ത്രങ്ങൾ</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            വേദമന്ത്രങ്ങളും സ്തോത്രങ്ങളും
          </h2>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto"></div>
        </div>

        {/* Manuscript Style Spreads */}
        <div className="space-y-12 sm:space-y-20 lg:space-y-32">
          {slokasList.map((item) => (
            <div
              key={item.id}
              className="editorial-frame bg-[#E8D9B5]/20 p-5 sm:p-12 lg:p-24 rounded-2xl shadow-xl text-center relative overflow-hidden"
            >
              <div className="flex items-center justify-center gap-3 text-[#D8A43A] mb-8">
                <span className="w-16 h-px bg-[#D8A43A]/50"></span>
                <span className="text-xl">🪷</span>
                <span className="w-16 h-px bg-[#D8A43A]/50"></span>
              </div>

              <span className="section-index">[6.{item.id}] പവിത്ര ശ്ലോകം</span>

              <div className="text-xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#6B1F1F] whitespace-pre-line leading-[1.9] sm:leading-[2.2] lg:leading-[2.4] my-8">
                {item.sloka}
              </div>

              <div className="flex items-center justify-center gap-3 text-[#D8A43A] my-8">
                <span className="w-16 h-px bg-[#D8A43A]/50"></span>
                <span className="text-xl">🪷</span>
                <span className="w-16 h-px bg-[#D8A43A]/50"></span>
              </div>

              <p className="text-lg font-serif italic text-[#4A332B]/85 max-w-2xl mx-auto leading-relaxed mb-12">
                "{item.meaning}"
              </p>

              <button
                onClick={() => handlePlayAudio(item.id)}
                className="inline-flex max-w-full items-center justify-center gap-2 bg-[#6B1F1F] text-[#FAF7F0] px-5 sm:px-8 py-4 rounded-full text-center text-xs font-serif tracking-[0.12em] sm:tracking-widest uppercase hover:bg-[#4A1414] transition-colors shadow-md border border-[#D8A43A]"
              >
                <Volume2 className="w-4 h-4 text-[#D8A43A]" />
                {playingId === item.id ? 'ആലപിക്കുന്നു...' : 'ശ്ലോകം കേൾക്കുക'}
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
