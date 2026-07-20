import React, { useState, useEffect } from 'react';
import { Sun, Sunset, ChevronLeft, ChevronRight } from 'lucide-react';
import { calendarMonthlyData } from '../data/templeData';

export default function Calendar() {
  const [selectedDate, setSelectedDate] = useState("2026-07-19");
  const [currentMonthKey] = useState("2026-07");
  const [apiSunrise, setApiSunrise] = useState(null);
  const [apiSunset, setApiSunset] = useState(null);

  useEffect(() => {
    fetch('https://api.sunrise-sunset.org/json?lat=8.8932&lng=76.6141&formatted=0')
      .then(res => res.json())
      .then(data => {
        if (data && data.results) {
          const sunriseUTC = new Date(data.results.sunrise);
          const sunsetUTC = new Date(data.results.sunset);
          setApiSunrise(sunriseUTC.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          setApiSunset(sunsetUTC.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }
      })
      .catch(err => {
        console.log("Sunrise API offline fallback:", err);
      });
  }, []);

  const monthData = calendarMonthlyData[currentMonthKey] || {
    monthName: "കർക്കടകം 1201",
    days: {}
  };

  const currentDayInfo = monthData.days[selectedDate] || {
    malayalamDate: "കർക്കടകം 04",
    tithi: "ചതുർത്ഥി",
    nakshatram: "ഉത്രം",
    sunrise: apiSunrise || "06:12 AM",
    sunset: apiSunset || "06:45 PM",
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
          <div className="w-24 h-px bg-[#D8A43A]"></div>
        </div>

        <div className="editorial-frame bg-[#FAF7F0] rounded-2xl p-5 sm:p-10 lg:p-20 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 relative">
          
          <div className="lg:col-span-1 lg:border-r border-[#E8D9B5] pr-0 lg:pr-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8 pb-4 border-b border-[#E8D9B5]">
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#6B1F1F]">
                  {monthData.monthName}
                </h3>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-[#E8D9B5]/40 text-[#4A332B] hover:bg-[#D8A43A]/20 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="p-2 rounded-lg bg-[#E8D9B5]/40 text-[#4A332B] hover:bg-[#D8A43A]/20 transition-colors">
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
                          ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-md font-bold'
                          : d.isToday
                          ? 'bg-[#E8D9B5]/50 text-[#4A332B] border-[#D8A43A] shadow-gold font-bold'
                          : 'bg-[#FAF7F0] text-[#4A332B] border-[#E8D9B5] hover:bg-[#D8A43A]/10'
                      }`}
                    >
                      {d.isSpecial && (
                        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#D8A43A]" title="വിശേഷ ദിവസം"></span>
                      )}
                      <div className="text-[11px] opacity-80">ജൂലൈ {d.dayNum}</div>
                      <div className="text-sm font-bold">{d.malayalam}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#E8D9B5] text-xs font-serif text-[#4A332B]/70 text-center">
              സ്വർണ്ണ നിറത്തിൽ കാണിച്ചിരിക്കുന്നവ വിശേഷ ദിവസങ്ങൾ
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E8D9B5]">
                <div>
                  <span className="section-index">[7.1] പഞ്ചാംഗ വിവരങ്ങൾ</span>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#6B1F1F]">
                    {currentDayInfo.malayalamDate}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                
                <div className="bg-[#E8D9B5]/30 p-6 rounded-xl border border-[#D8A43A]/40">
                  <div className="text-xs font-serif font-bold text-[#6B1F1F] uppercase tracking-wider mb-2">നക്ഷത്രം & തിഥി</div>
                  <div className="text-base font-serif font-bold text-[#4A332B] mb-1">നക്ഷത്രം: {currentDayInfo.nakshatram}</div>
                  <div className="text-sm font-serif text-[#4A332B]/80">തിഥി: {currentDayInfo.tithi}</div>
                </div>

                <div className="bg-[#E8D9B5]/30 p-6 rounded-xl border border-[#D8A43A]/40">
                  <div className="text-xs font-serif font-bold text-[#6B1F1F] uppercase tracking-wider mb-2">സൂര്യോദയം & അസ്തമയം</div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 mt-3">
                    <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#4A332B]">
                      <Sun className="w-4 h-4 text-[#D8A43A]" />
                      <span>{apiSunrise || currentDayInfo.sunrise}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#4A332B]">
                      <Sunset className="w-4 h-4 text-[#D8A43A]" />
                      <span>{apiSunset || currentDayInfo.sunset}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#E8D9B5]/30 p-6 rounded-xl border border-[#D8A43A]/40 sm:col-span-2">
                  <div className="text-xs font-serif font-bold text-[#6B1F1F] uppercase tracking-wider mb-3">മുഹൂർത്തങ്ങൾ</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-serif text-[#4A332B]">
                    <div className="bg-[#FAF7F0] p-3 rounded-lg border border-[#E8D9B5]">
                      <strong>രാഹുകാലം:</strong> {currentDayInfo.rahu}
                    </div>
                    <div className="bg-[#FAF7F0] p-3 rounded-lg border border-[#E8D9B5]">
                      <strong>ഗുളികൻ:</strong> {currentDayInfo.gulika}
                    </div>
                    <div className="bg-[#FAF7F0] p-3 rounded-lg border border-[#E8D9B5]">
                      <strong>യമഗണ്ഡം:</strong> {currentDayInfo.yamagandam}
                    </div>
                  </div>
                </div>

                <div className="bg-[#E8D9B5]/30 p-6 rounded-xl border border-[#D8A43A]/40 sm:col-span-2">
                  <div className="text-xs font-serif font-bold text-[#6B1F1F] uppercase tracking-wider mb-1">വിശേഷ പൂജകളും ഉത്സവവും</div>
                  <div className="text-sm font-serif font-bold text-[#4A332B] mb-1">പൂജ: {currentDayInfo.pooja}</div>
                  <div className="text-xs font-serif text-[#B87418] font-bold">ഉത്സവം: {currentDayInfo.festival}</div>
                </div>

              </div>
            </div>

            <div className="pt-4 border-t border-[#E8D9B5] text-xs font-serif text-[#6B1F1F] text-center font-bold">
              സ്വാമിയേ ശരണം അയ്യപ്പാ
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
