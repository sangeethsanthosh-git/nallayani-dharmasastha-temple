import React, { useState } from 'react';
import { Sun, Sunset, ChevronLeft, ChevronRight, Moon, Sparkles } from 'lucide-react';
import * as SunCalc from 'suncalc';
import { TEMPLE_COORDINATES } from '../config/templeConfig';
import { calendarMonthlyData } from '../data/templeData';

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState("2026-07-19");
  const [currentMonthKey] = useState("2026-07");

  // Calculate local astronomical times for the selected date
  const selDateObj = new Date(selectedDate);
  const sunTimes = SunCalc.getTimes(selDateObj, TEMPLE_COORDINATES.latitude, TEMPLE_COORDINATES.longitude);
  const moonIllum = SunCalc.getMoonIllumination(selDateObj);

  const formatTime = (d) => {
    if (!d || Number.isNaN(d.getTime())) return '--';
    return new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(d);
  };

  const calculatedSunrise = formatTime(sunTimes.sunrise);
  const calculatedSunset = formatTime(sunTimes.sunset);

  const monthData = calendarMonthlyData[currentMonthKey] || {
    monthName: "കർക്കടകം 1201",
    days: {}
  };

  const currentDayInfo = monthData.days[selectedDate] || {
    malayalamDate: "കർക്കടകം 04",
    tithi: "ചതുർത്ഥി",
    nakshatram: "ഉത്രം",
    sunrise: calculatedSunrise,
    sunset: calculatedSunset,
    rahu: "04:30 PM - 06:00 PM",
    gulika: "03:00 PM - 04:30 PM",
    yamagandam: "12:00 PM - 01:30 PM",
    pooja: "സാധാരണ പൂജകൾ & ഗണപതി ഹോമം",
    festival: "പ്രത്യേക വിശേഷങ്ങൾ ഒന്നുമില്ല"
  };

  const daysInJuly2026 = [
    { date: "2026-07-16", dayNum: 1, malayalam: "കർക്കടകം 01", isSpecial: true },
    { date: "2026-07-17", dayNum: 2, malayalam: "കർക്കടകം 02", isSpecial: false },
    { date: "2026-07-18", dayNum: 3, malayalam: "കർക്കടകം 03", isSpecial: false },
    { date: "2026-07-19", dayNum: 4, malayalam: "കർക്കടകം 04", isSpecial: true, isToday: true },
    { date: "2026-07-20", dayNum: 5, malayalam: "കർക്കടകം 05", isSpecial: false },
    { date: "2026-07-21", dayNum: 6, malayalam: "കർക്കടകം 06", isSpecial: false },
    { date: "2026-07-22", dayNum: 7, malayalam: "കർക്കടകം 07", isSpecial: false },
    { date: "2026-07-23", dayNum: 8, malayalam: "കർക്കടകം 08", isSpecial: false },
    { date: "2026-07-24", dayNum: 9, malayalam: "കർക്കടകം 09", isSpecial: false },
    { date: "2026-07-25", dayNum: 10, malayalam: "കർക്കടകം 10", isSpecial: true },
  ];

  return (
    <section id="calendar" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <span className="section-index">[7] പഞ്ചാംഗം // കലണ്ടർ</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            ഡിജിറ്റൽ ക്ഷേത്ര കലണ്ടർ
          </h2>
          <p className="font-serif text-xl text-[#B87418]">Temple Digital Calendar & Panchangam</p>
          <div className="w-24 h-px bg-[#D8A43A] my-6"></div>
        </div>

        <div className="editorial-frame bg-[#FAF7F0] rounded-2xl p-5 sm:p-10 lg:p-14 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative">
          
          <div className="lg:col-span-1 lg:border-r border-[#E8D9B5] pr-0 lg:pr-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8 pb-4 border-b border-[#E8D9B5]">
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#6B1F1F]">
                  {monthData.monthName}
                </h3>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-[#E8D9B5]/40 text-[#4A332B] hover:bg-[#D8A43A]/20 transition-colors" aria-label="Previous month">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg bg-[#E8D9B5]/40 text-[#4A332B] hover:bg-[#D8A43A]/20 transition-colors" aria-label="Next month">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="text-xs font-serif uppercase tracking-widest text-[#4A332B]/70 mb-4">
                തീയതി തിരഞ്ഞെടുക്കുക
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
                {daysInJuly2026.map((d) => {
                  const isSelected = selectedDate === d.date;
                  return (
                    <button
                      key={d.date}
                      onClick={() => setSelectedDate(d.date)}
                      className={`p-3.5 rounded-xl text-left font-serif transition-all border relative ${
                        isSelected
                          ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-md'
                          : 'bg-[#FFFDF7] text-[#4A332B] hover:bg-[#E8D9B5]/40 border-[#D8A43A]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{d.malayalam}</span>
                        {d.isSpecial && (
                          <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#F5C255]' : 'bg-[#6B1F1F]'}`} />
                        )}
                      </div>
                      <div className={`text-[11px] mt-1 ${isSelected ? 'text-[#F5C255]' : 'text-[#4A332B]/60'}`}>
                        {d.date}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8D9B5] text-xs font-serif text-[#4A332B]/70">
              * ഉത്സവങ്ങളും പൂജാവിശേഷങ്ങളും തീയതിക്കനുസരിച്ച് മാറാവുന്നതാണ്.
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E8D9B5]">
              <div>
                <span className="text-xs font-serif uppercase tracking-widest text-[#B87418]">തിരഞ്ഞെടുത്ത ദിവസം</span>
                <h4 className="text-2xl sm:text-3xl font-bold font-serif text-[#6B1F1F] mt-1">
                  {currentDayInfo.malayalamDate}
                </h4>
              </div>
              <div className="text-right">
                <span className="text-xs font-serif text-[#4A332B]/60">നക്ഷത്രം & തിഥി</span>
                <p className="text-base font-serif font-bold text-[#4A332B]">
                  {currentDayInfo.nakshatram} ({currentDayInfo.tithi})
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="editorial-frame bg-[#FFFDF7] p-4 rounded-xl">
                <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] mb-1">
                  <Sun className="w-4 h-4 text-amber-500" />
                  <span>സൂര്യോദയം</span>
                </div>
                <p className="font-serif font-bold text-lg text-[#4A332B]">{calculatedSunrise}</p>
              </div>

              <div className="editorial-frame bg-[#FFFDF7] p-4 rounded-xl">
                <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] mb-1">
                  <Sunset className="w-4 h-4 text-orange-600" />
                  <span>സൂര്യാസ്തമയം</span>
                </div>
                <p className="font-serif font-bold text-lg text-[#4A332B]">{calculatedSunset}</p>
              </div>

              <div className="editorial-frame bg-[#FFFDF7] p-4 rounded-xl">
                <div className="flex items-center gap-2 text-xs font-serif text-[#B87418] mb-1">
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span>ചന്ദ്രിക (Illum)</span>
                </div>
                <p className="font-serif font-bold text-lg text-[#4A332B]">{Math.round(moonIllum.fraction * 100)}%</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#E8D9B5]/20 p-4 rounded-xl border border-[#D8A43A]/30">
                <span className="text-xs font-serif uppercase tracking-wider text-[#6B1F1F] font-bold block mb-1">രാഹുകാലം</span>
                <span className="text-sm font-serif text-[#4A332B]">{currentDayInfo.rahu}</span>
              </div>
              <div className="bg-[#E8D9B5]/20 p-4 rounded-xl border border-[#D8A43A]/30">
                <span className="text-xs font-serif uppercase tracking-wider text-[#6B1F1F] font-bold block mb-1">ഗുളികകാലം</span>
                <span className="text-sm font-serif text-[#4A332B]">{currentDayInfo.gulika}</span>
              </div>
              <div className="bg-[#E8D9B5]/20 p-4 rounded-xl border border-[#D8A43A]/30">
                <span className="text-xs font-serif uppercase tracking-wider text-[#6B1F1F] font-bold block mb-1">യമഗണ്ഡം</span>
                <span className="text-sm font-serif text-[#4A332B]">{currentDayInfo.yamagandam}</span>
              </div>
            </div>

            <div className="editorial-frame bg-[#FFFDF7] p-5 rounded-xl space-y-3 mt-4">
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#6B1F1F]">
                <Sparkles className="w-4 h-4 text-[#B87418]" />
                <span>പ്രത്യേക പൂജകളും ചടങ്ങുകളും</span>
              </div>
              <p className="text-sm font-serif text-[#4A332B]/85 leading-relaxed">
                {currentDayInfo.pooja}
              </p>
              {currentDayInfo.festival && (
                <div className="pt-2 border-t border-[#D8A43A]/20 text-xs font-serif text-[#B87418] font-semibold">
                  വിശേഷം: {currentDayInfo.festival}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
