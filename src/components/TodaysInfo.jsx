import React from 'react';
import { Sun, Sunset, Calendar as CalendarIcon, Clock, Sparkles, Bell, Moon } from 'lucide-react';
import { useTimeEnvironment } from '../context/TimeEnvironmentContext';
import { DARSHAN_TIMINGS } from '../config/templeConfig';

function isTempleOpenNow() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const { morning, evening } = DARSHAN_TIMINGS;
  return (hour >= morning.openHour && hour <= morning.closeHour) ||
         (hour >= evening.openHour && hour <= evening.closeHour);
}

export default function TodaysInfo() {
  const env = useTimeEnvironment();
  const { sun, moon, formatAstroTime } = env;
  const isOpen = isTempleOpenNow();

  const formattedSunrise = sun.sunrise ? formatAstroTime(sun.sunrise) : '06:12 AM';
  const formattedSunset = sun.sunset ? formatAstroTime(sun.sunset) : '06:45 PM';

  return (
    <section className="relative bg-[#FAF7F0] py-14 sm:py-16 border-y border-[#D8A43A]/30 paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-5 py-2 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 shadow-md border border-[#D8A43A]">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C255]" />
            ഇന്നത്തെ വിശേഷങ്ങൾ // DAILY PANCHANGAM
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#6B1F1F]">
            ഇന്നത്തെ സവിശേഷ വിവരങ്ങൾ
          </h2>
          <div className="w-20 h-px bg-[#D8A43A] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Astronomical & Lunar Phase */}
          <div className="editorial-frame bg-[#FFFDF7] p-6 rounded-2xl shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#6B1F1F] font-serif font-bold text-sm mb-3">
                <Moon className="w-4 h-4 text-[#B87418]" />
                <span>ചന്ദ്രദശ & തിഥി</span>
              </div>
              <div className="text-lg font-bold font-serif text-[#4A332B] mb-1">
                {moon.phaseName}
              </div>
              <div className="text-sm font-serif font-semibold text-[#B87418]">
                പ്രകാശം: {Math.round(moon.fraction * 100)}%
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D8A43A]/25 text-xs font-serif text-[#4A332B]/75">
              ചന്ദ്രോദയം: {formatAstroTime(moon.moonrise)}
            </div>
          </div>

          {/* Sunrise & Sunset (Calculated Live) */}
          <div className="editorial-frame bg-[#FFFDF7] p-6 rounded-2xl shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#6B1F1F] font-serif font-bold text-sm mb-3">
                <Sun className="w-4 h-4 text-[#B87418]" />
                <span>സൂര്യോദയം & അസ്തമയം</span>
              </div>
              <div className="flex items-center justify-between my-2">
                <div className="flex items-center gap-1.5 text-sm font-serif font-bold text-[#4A332B]">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>{formattedSunrise}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm font-serif font-bold text-[#4A332B]">
                  <Sunset className="w-4 h-4 text-orange-600" />
                  <span>{formattedSunset}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D8A43A]/25 text-xs font-serif text-[#4A332B]/75">
              സന്ധ്യാ വന്ദനം: {formattedSunset}
            </div>
          </div>

          {/* Temple Live Open Status */}
          <div className="editorial-frame bg-[#FFFDF7] p-6 rounded-2xl shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#6B1F1F] font-serif font-bold text-sm mb-3">
                <Clock className="w-4 h-4 text-[#B87418]" />
                <span>ക്ഷേത്ര നടാവസ്ഥ</span>
              </div>
              <div className={`text-base font-bold font-serif mb-1 ${isOpen ? 'text-emerald-700' : 'text-red-700'}`}>
                {isOpen ? '✓ നട തുറന്നിരിക്കുന്നു' : '✕ നട അടച്ചിരിക്കുന്നു'}
              </div>
              <div className="text-xs font-serif text-[#4A332B]/80 mt-1">
                പ്രഭാതം & സായാഹ്നം ദർശനം ലഭ്യമാണ്.
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D8A43A]/25 text-xs font-serif text-[#4A332B]/75">
              സായാഹ്ന പൂജ: {DARSHAN_TIMINGS.evening.open}
            </div>
          </div>

          {/* Daily Special Pooja */}
          <div className="editorial-frame bg-[#FFFDF7] p-6 rounded-2xl shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#6B1F1F] font-serif font-bold text-sm mb-3">
                <Bell className="w-4 h-4 text-[#B87418]" />
                <span>പ്രത്യേക പൂജാവിശേഷം</span>
              </div>
              <div className="text-sm font-serif font-bold text-[#4A332B] leading-relaxed">
                വിശേഷാൽ ശാസ്താ പൂജയും ദീപാരാധനയും
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#D8A43A]/25 text-xs font-serif text-[#6B1F1F] font-semibold">
              സ്വാമിയേ ശരണം അയ്യപ്പാ
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
