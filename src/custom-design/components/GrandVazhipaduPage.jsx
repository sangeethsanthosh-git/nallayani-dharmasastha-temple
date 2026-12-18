import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Flower2, Search, Clock, Sparkles, MessageCircle, X } from 'lucide-react';
import { GRAND_OFFERINGS, GRAND_TEMPLE_INFO } from '../data/grandTempleData';

const CATEGORIES = [
  { id: 'all', name: 'എല്ലാം' },
  { id: 'daily', name: 'നിത്യ വഴിപാടുകൾ' },
  { id: 'special', name: 'വിശേഷാൽ വഴിപാടുകൾ' },
  { id: 'homam', name: 'ഹോമങ്ങൾ' },
  { id: 'seva', name: 'അന്നദാനം & സേവ' },
];

export default function GrandVazhipaduPage({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOffering, setSelectedOffering] = useState(null);
  const [devoteeName, setDevoteeName] = useState('');
  const [devoteeStar, setDevoteeStar] = useState('');

  const filteredOfferings = GRAND_OFFERINGS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.nameMl.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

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
    <div className="min-h-screen bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      {/* Top Page Bar */}
      <header className="sticky top-0 z-40 bg-[#180e0a]/95 backdrop-blur-xl border-b border-[#D8A43A]/40 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3D1414] hover:bg-[#521B1B] text-[#FAF7F0] border border-[#D8A43A]/50 text-xs sm:text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#F5C255]" />
            <span>ഹോം പേജിലേക്ക് മടങ്ങുക</span>
          </button>

          <div className="flex items-center gap-2.5 text-right">
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-[#F5C255] leading-tight">
                {GRAND_TEMPLE_INFO.nameMl}
              </p>
              <p className="text-[0.6875rem] text-[#FAF7F0]/75 leading-tight">
                സമ്പൂർണ്ണ വഴിപാട് നിരക്ക് പട്ടിക
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#3D1414] border border-[#F5C255]/50 flex items-center justify-center text-[#F5C255] font-bold text-sm">
              ॐ
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-3 border border-[#D8A43A]">
            <Flower2 className="w-3.5 h-3.5 text-[#F5C255]" />
            സമ്പൂർണ്ണ വഴിപാട് വിവരങ്ങൾ
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#6B1F1F] tracking-tight">
            ക്ഷേത്ര വഴിപാട് പട്ടിക
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4A332B]/80 leading-relaxed">
            നിത്യ വഴിപാടുകൾ, വിശേഷാൽ പൂജകൾ, ഹോമങ്ങൾ, അന്നദാനം എന്നിവയുടെ സമ്പൂർണ്ണ നിരക്കും ഓൺലൈൻ വാട്സാപ്പ് ബുക്കിംഗും.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-5" />
        </div>

        {/* Category Pills + Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                  selectedCategory === cat.id
                    ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-md'
                    : 'bg-[#FFFDF7] text-[#4A332B] border-[#D8A43A]/35 hover:bg-[#E8D9B5]/40'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-[#B87418] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="വഴിപാട് തിരയുക..."
              aria-label="വഴിപാട് തിരയുക"
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#FFFDF7] border border-[#D8A43A]/45 text-xs sm:text-sm text-[#4A332B] placeholder:text-[#4A332B]/50 outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
            />
          </div>
        </div>

        {/* Full Vazhipadu Ledger */}
        <div className="editorial-frame bg-[#FFFDF7] rounded-3xl shadow-xl border border-[#D8A43A]/45 overflow-hidden">
          <div className="bg-[#6B1F1F] text-[#FAF7F0] px-5 sm:px-7 py-3.5 flex items-center justify-between text-xs font-bold tracking-wide border-b border-[#D8A43A]/40">
            <span>വഴിപാട് & സമയക്രമം ({filteredOfferings.length})</span>
            <span className="text-[#F5C255]">നിരക്ക് / ബുക്കിംഗ്</span>
          </div>

          {filteredOfferings.length > 0 ? (
            <div className="divide-y divide-[#D8A43A]/20">
              {filteredOfferings.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedOffering(item)}
                  className="px-5 sm:px-7 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF7F0] transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base sm:text-lg font-bold text-[#6B1F1F] group-hover:text-[#B87418] transition-colors">
                        {item.nameMl}
                      </h2>
                      <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-[#B87418] bg-[#FAF7F0] px-2.5 py-0.5 rounded-full border border-[#D8A43A]/30">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A332B]/75 mt-1">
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
          ) : (
            <div className="py-12 text-center text-sm text-[#4A332B]/70">
              തിരച്ചിലിന് അനുയോജ്യമായ വഴിപാടുകൾ കണ്ടെത്താനായില്ല.
            </div>
          )}
        </div>
      </main>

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
    </div>
  );
}
