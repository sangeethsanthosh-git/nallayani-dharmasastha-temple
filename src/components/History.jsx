import React from 'react';
import { historyTimeline } from '../data/templeData';

export default function History() {
  return (
    <section id="history" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <span className="section-index">[2] ചരിത്ര രേഖകൾ // ടൈംലൈൻ</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            കാലാതീതമായ ഐതിഹ്യവും ചരിത്രവും
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]"></div>
        </div>

        {/* Museum Exhibition Wall Timeline */}
        <div className="relative border-l-2 border-[#D8A43A]/40 ml-3 sm:ml-16 lg:ml-36 space-y-16 sm:space-y-24 lg:space-y-32 pl-7 sm:pl-14 lg:pl-20">
          {historyTimeline.map((item, index) => (
            <div key={item.id} className="relative group">
              
              {/* Brass Circle */}
              <div className="absolute -left-[40px] sm:-left-[68px] lg:-left-[93px] top-2 w-6 h-6 rounded-full bg-[#FAF7F0] border-4 border-[#D8A43A] shadow-md group-hover:scale-125 transition-transform"></div>

              <span className="section-index">[2.{index + 1}] കാലഘട്ടം</span>

              <h3 className="text-2xl sm:text-4xl font-bold font-serif text-[#6B1F1F] mb-6 mt-1">
                {item.title}
              </h3>

              <p className="text-base sm:text-xl font-serif leading-[1.9] sm:leading-[2.2] text-[#4A332B]/85 max-w-3xl mb-8 sm:mb-12">
                {item.content}
              </p>

              <div className="editorial-frame p-3 bg-[#FAF7F0] rounded-xl max-w-4xl aspect-16/9 overflow-hidden shadow-lg">
                <img
                  src={`https://images.unsplash.com/photo-${1582510000000 + index * 1234}?auto=format&fit=crop&w=1200&q=85`}
                  alt={item.title}
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1609137144813-79e55d14c27e?auto=format&fit=crop&w=1200&q=85";
                  }}
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
