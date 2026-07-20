import React from 'react';

export default function Architecture() {
  return (
    <section id="architecture" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <span className="section-index">[3] വാസ്തുശില്പം // പൈതൃകം</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            ദാരുശില്പങ്ങളും ചുവർച്ചിത്രങ്ങളും
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          <div className="lg:col-span-6 editorial-frame p-3 bg-[#FAF7F0] rounded-xl shadow-2xl">
            <img
              src="./temple-mural.png"
              alt="Kerala Temple Mural & Wood Carving"
              className="w-full h-72 sm:h-[420px] lg:h-[520px] object-cover rounded filter brightness-95"
            />
          </div>

          <div className="lg:col-span-6 space-y-8">
            <span className="section-index">[3.1] കേരളീയ തച്ചുശാസ്ത്രം</span>
            <h3 className="text-3xl font-bold font-serif text-[#6B1F1F] leading-tight">
              പഴമയുടെ തനിമ ചോരാത്ത ശില്പവേലകൾ
            </h3>
            <p className="text-base sm:text-lg font-serif leading-[1.95] sm:leading-[2.2] text-[#4A332B]/90">
              കേരളീയ തച്ചുശാസ്ത്രത്തിന്റെയും വാസ്തുശില്പകലാ ശൈലിയുടെയും ഉത്തമ ഉദാഹരണമാണ് നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം. തേക്ക് മരത്തിൽ കൊത്തുപണി ചെയ്ത ദാരുശില്പങ്ങളും, ചുവർച്ചിത്രങ്ങളും ഈ പുണ്യസന്നിധിയുടെ പൈതൃകം വിളിച്ചോതുന്നു.
            </p>
            <p className="text-base font-serif leading-[2.2] text-[#4A332B]/80">
              നിലവിളക്കിന്റെ സ്വർണ്ണപ്രഭയിലും പ്രഭാത സൂര്യവെളിച്ചത്തിലും തിളങ്ങുന്ന ഈ ശില്പങ്ങൾ ഭക്തജനങ്ങൾക്ക് ഒരു മ്യൂസിയം സന്ദർശിക്കുന്നതിനു തുല്യമായ ആത്മീയ അനുഭൂതിയാണ് സമ്മാനിക്കുന്നത്.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
