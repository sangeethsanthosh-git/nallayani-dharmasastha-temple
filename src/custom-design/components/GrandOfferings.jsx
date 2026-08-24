import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageCircle, Clock, X, Flower2 } from 'lucide-react';
import { GRAND_OFFERINGS, GRAND_TEMPLE_INFO } from '../data/grandTempleData';

const CATEGORIES = [
  { id: 'all', name: 'എല്ലാം' },
  { id: 'daily', name: 'നിത്യ വഴിപാടുകൾ' },
  { id: 'special', name: 'വിശേഷാൽ വഴിപാടുകൾ' },
  { id: 'homam', name: 'ഹോമങ്ങൾ' },
  { id: 'seva', name: 'അന്നദാനം & സേവ' },
];

export default function GrandOfferings() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedOffering, setSelectedOffering] = useState(null);
  const [devoteeName, setDevoteeName] = useState('');
  const [devoteeStar, setDevoteeStar] = useState('');

  const filteredOfferings = selectedCategory === 'all'
    ? GRAND_OFFERINGS
    : GRAND_OFFERINGS.filter((item) => item.category === selectedCategory);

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
    <section id="grand-offerings" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <Flower2 className="w-3.5 h-3.5 text-[#F5C255]" />
            ക്ഷേത്ര വഴിപാടുകൾ
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            ഭക്തിസാന്ദ്രമായ സമർപ്പണങ്ങൾ
          </h2>
          <p className="mt-4 font-serif text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            ഭഗവാൻ ശ്രീ ധർമ്മശാസ്താവിന്റെയും നല്ലായണി ഭഗവതിയുടെയും അനുഗ്രഹത്തിനായി ഭക്തജനങ്ങൾക്ക് സമർപ്പിക്കാവുന്ന വിശേഷാൽ വഴിപാടുകൾ.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-6" />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-14">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-serif font-bold transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A] shadow-lg scale-105'
                  : 'bg-[#FFFDF7] text-[#4A332B] border-[#D8A43A]/30 hover:bg-[#E8D9B5]/40'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredOfferings.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="editorial-frame bg-[#FFFDF7] rounded-2xl p-6 shadow-xl flex flex-col justify-between group hover:border-[#B87418] hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8D9B5]/20 rounded-bl-[4rem] -z-0 pointer-events-none" />

              <div>
                {/* Badge & Price Header */}
                <div className="flex items-start justify-between gap-2 mb-4 relative z-10">
                  <span className="bg-[#E8D9B5]/40 text-[#6B1F1F] border border-[#D8A43A]/30 text-[11px] font-serif font-bold px-2.5 py-1 rounded-full">
                    {item.badge}
                  </span>
                  <div className="text-right">
                    <span className="font-serif text-xl font-extrabold text-[#6B1F1F]">₹{item.price}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl font-bold text-[#6B1F1F] group-hover:text-[#B87418] transition-colors mb-3">
                  {item.nameMl}
                </h3>

                {/* Description */}
                <p className="font-serif text-sm text-[#4A332B]/85 leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#D8A43A]/25 flex items-center justify-between gap-2">
                <span className="text-[11px] font-serif text-[#4A332B]/70 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#B87418]" />
                  {item.time}
                </span>

                <button
                  onClick={() => setSelectedOffering(item)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#6B1F1F] text-[#FAF7F0] hover:bg-[#4A1414] font-serif text-xs font-bold transition-colors shadow-md flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-[#F5C255]" />
                  <span>ബുക്കിംഗ്</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedOffering && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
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
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#6B1F1F] text-[#F5C255] font-serif font-bold text-xl mb-3 border border-[#F5C255]">
                  ॐ
                </span>
                <p className="text-xs font-serif text-[#B87418] font-bold">
                  വഴിപാട് സങ്കല്പം & ബുക്കിംഗ്
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#6B1F1F] mt-1">
                  {selectedOffering.nameMl}
                </h3>
                <p className="text-sm font-serif font-bold text-[#B87418] mt-1">
                  വഴിപാട് തുക: ₹{selectedOffering.price}
                </p>
              </div>

              <div className="bg-[#FFFDF7] p-4 rounded-xl border border-[#D8A43A]/30 mb-6 text-sm font-serif text-[#4A332B]/85 leading-relaxed">
                <span className="font-bold text-[#6B1F1F] block mb-1">ആത്മീയ പ്രാധാന്യം:</span>
                {selectedOffering.significance}
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-serif font-bold text-[#4A332B] mb-1.5">
                    ഭക്തന്റെ പേര്:
                  </label>
                  <input
                    type="text"
                    value={devoteeName}
                    onChange={(e) => setDevoteeName(e.target.value)}
                    placeholder="ഉദാ: രാജേഷ് കുമാർ"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white font-serif text-sm text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-serif font-bold text-[#4A332B] mb-1.5">
                    ജന്മ നക്ഷത്രം:
                  </label>
                  <input
                    type="text"
                    value={devoteeStar}
                    onChange={(e) => setDevoteeStar(e.target.value)}
                    placeholder="ഉദാ: രോഹിണി, അശ്വതി..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white font-serif text-sm text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>
              </div>

              <a
                href={generateWhatsAppUrl(selectedOffering, devoteeName, devoteeStar)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-serif font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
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
