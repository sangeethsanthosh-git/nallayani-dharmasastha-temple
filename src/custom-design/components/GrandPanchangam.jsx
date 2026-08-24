import React from 'react';
import { Sun, Sunset, Moon, Compass, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { useGrandCelestial } from '../context/GrandCelestialContext';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandPanchangam() {
  const { sun, moon, formatAstroTime } = useGrandCelestial();

  return (
    <section id="grand-panchangam" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <Compass className="w-3.5 h-3.5 text-[#F5C255]" />
            ജ്യോതിഷ പഞ്ചാംഗം
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            നിത്യ പഞ്ചാംഗ ഗണനം
          </h2>
          <p className="mt-4 font-serif text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            കൊല്ലവർഷ ഗണനപ്രകാരമുള്ള തിഥി, നക്ഷത്രം, രാഹുകാലം, സൂര്യ-ചന്ദ്രോദയ സമയങ്ങൾ.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-6" />
        </div>

        {/* 4-Card Celestial Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* 1. Kollavarsham & Nakshatram */}
          <div className="editorial-frame bg-[#FFFDF7] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] font-bold mb-3">
                <CalendarIcon className="w-4 h-4 text-[#B87418]" />
                <span>കൊല്ലവർഷ തീയതി</span>
              </div>
              <h3 className="text-xl font-bold font-serif text-[#6B1F1F] mb-1">
                ചിങ്ങം / കന്നി 1202
              </h3>
              <p className="text-sm font-serif text-[#4A332B] font-semibold">
                നക്ഷത്രം: ഉത്രം
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D8A43A]/30 text-xs font-serif text-[#4A332B]/75">
              തിഥി: ശുക്ലപക്ഷ പഞ്ചമി
            </div>
          </div>

          {/* 2. Live Sunrise & Sunset */}
          <div className="editorial-frame bg-[#FFFDF7] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] font-bold mb-3">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>സൂര്യോദയം & അസ്തമയം</span>
              </div>
              <div className="grid grid-cols-2 gap-2 my-2">
                <div className="bg-[#FAF7F0] p-2.5 rounded-xl border border-[#D8A43A]/20">
                  <span className="text-[10px] text-[#4A332B]/60 font-serif block">ഉദയം</span>
                  <span className="font-serif font-bold text-sm text-[#4A332B]">{formatAstroTime(sun.sunrise)}</span>
                </div>
                <div className="bg-[#FAF7F0] p-2.5 rounded-xl border border-[#D8A43A]/20">
                  <span className="text-[10px] text-[#4A332B]/60 font-serif block">അസ്തമയം</span>
                  <span className="font-serif font-bold text-sm text-[#4A332B]">{formatAstroTime(sun.sunset)}</span>
                </div>
              </div>
            </div>
            <div className="mt-2 pt-3 border-t border-[#D8A43A]/30 text-xs font-serif text-[#4A332B]/75">
              സന്ധ്യാ വന്ദനം: {formatAstroTime(sun.sunset)}
            </div>
          </div>

          {/* 3. Live Moon Phase */}
          <div className="editorial-frame bg-[#FFFDF7] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] font-bold mb-3">
                <Moon className="w-4 h-4 text-indigo-500" />
                <span>ചന്ദ്രദശ & പ്രകാശം</span>
              </div>
              <h3 className="text-base font-bold font-serif text-[#6B1F1F] mb-1">
                {moon.phaseName}
              </h3>
              <p className="text-sm font-serif text-[#B87418] font-semibold">
                പ്രകാശ തോത്: {Math.round(moon.fraction * 100)}%
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D8A43A]/30 text-xs font-serif text-[#4A332B]/75">
              ചന്ദ്രോദയം: {formatAstroTime(moon.moonrise)}
            </div>
          </div>

          {/* 4. Inauspicious Periods (Rahu / Gulika) */}
          <div className="editorial-frame bg-[#FFFDF7] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] font-bold mb-3">
                <Clock className="w-4 h-4 text-[#B87418]" />
                <span>രാഹു & ഗുളിക കാലങ്ങൾ</span>
              </div>
              <div className="space-y-1 text-xs font-serif">
                <div className="flex justify-between py-1 border-b border-[#D8A43A]/15">
                  <span className="text-[#6B1F1F] font-bold">രാഹുകാലം:</span>
                  <span className="text-[#4A332B]">04:30 PM - 06:00 PM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#D8A43A]/15">
                  <span className="text-[#6B1F1F] font-bold">ഗുളികകാലം:</span>
                  <span className="text-[#4A332B]">03:00 PM - 04:30 PM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#6B1F1F] font-bold">യമഗണ്ഡം:</span>
                  <span className="text-[#4A332B]">12:00 PM - 01:30 PM</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
