import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Clock, X, Flower2, ArrowRight } from 'lucide-react';
import { GRAND_OFFERINGS, GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandOfferings({ onViewMore }) {
  const [selectedOffering, setSelectedOffering] = useState(null);
  const [devoteeName, setDevoteeName] = useState('');
  const [devoteeStar, setDevoteeStar] = useState('');

  // Show top 4 featured offerings on the home page; full list lives on the independent Vazhipadu page
  const featuredOfferings = GRAND_OFFERINGS.slice(0, 4);

  const generateWhatsAppUrl = (offering, name, star) => {
    const text = `🙏 സ്വാമിയേ ശരണം അയ്യപ്പാ!

നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രത്തിൽ വഴിപാട് ബുക്ക് ചെയ്യാൻ ആഗ്രഹിക്കുന്നു.

• വഴിപാട്: ${offering.nameMl}
• തുക: ₹${offering.price}
• ഭക്തന്റെ പേര്: ${name || 'നൽകിയിട്ടില്ല'}
• നക്ഷത്രം: ${star || 'നൽകിയിട്ടില്ല'}

ദയവായി ലഭ്യമായ തീയതിയും തുടർവിവരങ്ങളും അറിയിക്കുമല്ലോ. നന്ദി!`;

    return `https://wa.me/${GRAND_TEMPLE_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="grand-offerings"
      className="relative py-16 sm:py-24 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-3 border border-[#D8A43A]">
            <Flower2 className="w-3.5 h-3.5 text-[#F5C255]" />
            ക്ഷേത്ര വഴിപാടുകൾ
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#6B1F1F] tracking-tight">
            വഴിപാട് നിരക്ക് പട്ടിക
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            ഭഗവാൻ ശ്രീ ധർമ്മശാസ്താവിന്റെയും നല്ലായണി ഭഗവതിയുടെയും അനുഗ്രഹത്തിനായി സമർപ്പിക്കാവുന്ന പ്രധാന വഴിപാടുകൾ.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-5" />
        </div>

        {/* Clean Vazhipadu Ledger Board (Featured Preview) */}
        <div className="editorial-frame bg-[#FFFDF7] rounded-3xl shadow-xl border border-[#D8A43A]/45 overflow-hidden">
          {/* Ledger Header */}
          <div className="bg-[#6B1F1F] text-[#FAF7F0] px-5 sm:px-7 py-3.5 flex items-center justify-between text-xs font-bold tracking-wide border-b border-[#D8A43A]/40">
            <span>പ്രധാന വഴിപാടുകൾ ({featuredOfferings.length})</span>
            <span className="text-[#F5C255]">നിരക്ക് / ബുക്കിംഗ്</span>
          </div>

          {/* Ledger Rows */}
          <div className="divide-y divide-[#D8A43A]/20">
            {featuredOfferings.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedOffering(item)}
                className="px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF7F0] transition-colors cursor-pointer group"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#6B1F1F] group-hover:text-[#B87418] transition-colors">
                      {item.nameMl}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-[#B87418] bg-[#FAF7F0] px-2.5 py-0.5 rounded-full border border-[#D8A43A]/30">
                      <Clock className="w-3 h-3" />
                      {item.time}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A332B]/75 mt-1 line-clamp-1">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-1 sm:pt-0">
                  <span className="text-lg sm:text-xl font-extrabold text-[#6B1F1F] tabular-nums">
                    ₹{item.price}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedOffering(item);
                    }}
                    className="px-4 py-2 rounded-full bg-[#6B1F1F] text-[#FAF7F0] hover:bg-[#4A1414] text-xs font-bold transition-colors shadow-sm inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#F5C255]" />
                    <span>ബുക്കിംഗ്</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View More -> Independent Vazhipadu Page */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onViewMore}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#6B1F1F] hover:bg-[#4A1414] text-[#FAF7F0] border border-[#D8A43A] text-sm font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            <span>എല്ലാ വഴിപാടുകളും കാണുക (View More)</span>
            <ArrowRight className="w-4 h-4 text-[#F5C255]" />
          </button>
        </div>

      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedOffering && (
          <div className="fixed inset-0 z-50 flex overflow-y-auto items-start [&>*]:my-auto justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-[#FAF7F0] border-4 border-[#6B1F1F] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setSelectedOffering(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[#E8D9B5]/40 text-[#4A332B] hover:bg-[#D8A43A]/30 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#6B1F1F] text-[#F5C255] font-bold text-xl mb-3 border border-[#F5C255]">
                  ॐ
                </span>
                <p className="text-xs text-[#B87418] font-bold">
                  വഴിപാട് സങ്കല്പം & ബുക്കിംഗ്
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#6B1F1F] mt-1">
                  {selectedOffering.nameMl}
                </h3>
                <p className="text-sm font-bold text-[#B87418] mt-1">
                  വഴിപാട് തുക: ₹{selectedOffering.price}
                </p>
              </div>

              <div className="bg-[#FFFDF7] p-4 rounded-xl border border-[#D8A43A]/30 mb-6 text-sm text-[#4A332B]/85 leading-relaxed">
                <span className="font-bold text-[#6B1F1F] block mb-1">ആത്മീയ പ്രാധാന്യം:</span>
                {selectedOffering.significance}
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-[#4A332B] mb-1.5">
                    ഭക്തന്റെ പേര്:
                  </label>
                  <input
                    type="text"
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    placeholder="ഉദാ: രാജേഷ് കുമാർ"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-sm text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A332B] mb-1.5">
                    ജന്മ നക്ഷത്രം:
                  </label>
                  <input
                    type="text"
                    value={devoteeStar}
                    onChange={(e) => setDevoteeStar(e.target.value)}
                    placeholder="ഉദാ: രോഹിണി, അശ്വതി..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-sm text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>
              </div>

              <a
                href={generateWhatsAppUrl(selectedOffering, devoteeName, devoteeStar)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>വാട്സാപ്പ് വഴി വഴിപാട് ബുക്ക് ചെയ്യുക</span>
              </a>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
