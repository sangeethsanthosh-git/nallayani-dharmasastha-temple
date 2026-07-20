import React from 'react';
import { Sun, Sunset, Calendar as CalendarIcon, Clock, Sparkles, AlertCircle } from 'lucide-react';
import { todaysInfo } from '../data/templeData';

export default function TodaysInfo() {
  return (
    <section className="py-12 bg-softcream/60 border-y border-gold/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-maroon text-gold px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-saffron" />
            ഇന്നത്തെ വിശേഷങ്ങൾ
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-maroon">
            ഇന്നത്തെ വിവര കാർഡ് (Today's Information)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Malayalam Date & Nakshatram */}
          <div className="bg-ivory p-6 rounded-2xl border-2 border-gold/40 shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-maroon font-bold text-sm mb-2">
                <CalendarIcon className="w-4 h-4 text-saffron" />
                <span>തീയതി & നക്ഷത്രം</span>
              </div>
              <div className="text-lg font-extrabold text-darkbrown mb-1">
                {todaysInfo.malayalamDate}
              </div>
              <div className="text-sm font-semibold text-maroon">
                നക്ഷത്രം: {todaysInfo.nakshatram}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gold/20 text-xs text-darkbrown/70 font-medium">
              തിഥി: {todaysInfo.tithi}
            </div>
          </div>

          {/* Sunrise & Sunset */}
          <div className="bg-ivory p-6 rounded-2xl border-2 border-gold/40 shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-maroon font-bold text-sm mb-2">
                <Sun className="w-4 h-4 text-saffron" />
                <span>സൂര്യോദയം & അസ്തമയം</span>
              </div>
              <div className="flex items-center justify-between my-2">
                <div className="flex items-center gap-1.5 text-sm font-bold text-darkbrown">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>{todaysInfo.sunrise}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-darkbrown">
                  <Sunset className="w-4 h-4 text-orange-600" />
                  <span>{todaysInfo.sunset}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gold/20 text-xs text-darkbrown/70 font-medium">
              രാഹുകാലം: {todaysInfo.rahuKalam}
            </div>
          </div>

          {/* Temple Status */}
          <div className="bg-ivory p-6 rounded-2xl border-2 border-gold/40 shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-maroon font-bold text-sm mb-2">
                <Clock className="w-4 h-4 text-saffron" />
                <span>ക്ഷേത്ര സമയം</span>
              </div>
              <div className="text-base font-extrabold text-emerald-700 mb-1">
                ✓ {todaysInfo.openTime}
              </div>
              <div className="text-xs text-darkbrown/80 font-medium mt-1">
                പ്രഭാതം & സായാഹ്നം ദർശനം ലഭ്യമാണ്.
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gold/20 text-xs text-darkbrown/70 font-medium">
              ഗുളികൻ: {todaysInfo.gulikaKalam}
            </div>
          </div>

          {/* Special Pooja Notice */}
          <div className="bg-ivory p-6 rounded-2xl border-2 border-gold/40 shadow-temple flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-maroon font-bold text-sm mb-2">
                <AlertCircle className="w-4 h-4 text-saffron" />
                <span>പ്രത്യേക ചടങ്ങ്</span>
              </div>
              <div className="text-sm font-bold text-darkbrown leading-relaxed">
                {todaysInfo.specialEvent}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gold/20 text-xs text-maroon font-semibold">
              എല്ലാ ഭക്തരെയും സ്വാഗതം ചെയ്യുന്നു.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
