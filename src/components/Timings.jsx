import React from 'react';
import { poojaTimings } from '../data/templeData';

export default function Timings() {
  return (
    <section id="timings" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24 text-center">
          <span className="section-index">[4] പൂജാവിവരങ്ങൾ // സമയക്രമം</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            നിത്യപൂജാ ക്രമങ്ങൾ
          </h2>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto"></div>
        </div>

        {/* Notice board editorial style */}
        <div className="editorial-frame bg-[#E8D9B5]/20 rounded-2xl p-5 sm:p-10 lg:p-20 shadow-lg relative">
          <div className="space-y-10 sm:space-y-16">
            {poojaTimings.map((pooja, index) => (
              <div key={index} className="border-b border-[#D8A43A]/30 pb-8 sm:pb-12 last:border-none last:pb-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#6B1F1F]">
                    {pooja.title}
                  </h3>
                  <span className="text-sm font-serif font-bold text-[#B87418] bg-[#FAF7F0] px-5 py-2 rounded-full border border-[#D8A43A]/50 shadow-sm inline-block">
                    {pooja.time}
                  </span>
                </div>
                <p className="text-base sm:text-lg font-serif text-[#4A332B]/85 leading-relaxed max-w-3xl">
                  {pooja.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
