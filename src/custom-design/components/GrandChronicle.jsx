import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Flame, Shield, Heart } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandChronicle() {
  return (
    <section id="grand-history" className="relative py-20 sm:py-28 lg:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <BookOpen className="w-3.5 h-3.5 text-[#F5C255]" />
            ക്ഷേത്ര ഐതിഹ്യവും ചരിത്രവും
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            നൂറ്റാണ്ടുകളുടെ പുണ്യചരിത്രം
          </h2>
          <p className="mt-3 sm:mt-4 font-serif text-sm sm:text-base lg:text-lg text-[#4A332B]/80 leading-relaxed">
            നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രത്തിന്റെ പവിത്രമായ ഉത്ഭവവും ആത്മീയ പാരമ്പര്യവും.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-5 sm:mt-6" />
        </div>

        {/* Editorial Paragraph Reading Sanctuary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="editorial-frame bg-[#FFFDF7] rounded-3xl p-6 sm:p-12 lg:p-16 shadow-2xl border-2 sm:border-4 border-[#D8A43A]/40 relative overflow-hidden space-y-8"
        >
          {/* Subtle Background Watermark */}
          <div className="absolute -top-10 -right-10 text-[14rem] text-[#D8A43A]/5 font-serif pointer-events-none select-none">
            ॐ
          </div>

          {/* Paragraph 1: Ancient Legend */}
          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#6B1F1F] mb-3 flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#B87418] shrink-0" />
              <span>പവിത്രമായ തപോഭൂമിയുടെ ഉത്ഭവം</span>
            </h3>
            <p className="font-serif text-base sm:text-lg text-[#4A332B]/90 leading-[2] sm:leading-[2.2] text-justify">
              നൂറ്റാണ്ടുകൾക്ക് മുൻപ് പശ്ചിമഘട്ട മലനിരകളുടെ താഴ്‌വരയിൽ നിബിഡമായ വനങ്ങളാൽ ചുറ്റപ്പെട്ട ഒരു പുണ്യഭൂമിയായിരുന്നു നല്ലായണി. കഠിനമായ വ്രതാനുഷ്ഠാനങ്ങളോടെ ഋഷീശ്വരന്മാരും സിദ്ധന്മാരും ധർമ്മശാസ്താവിന്റെ സാന്നിധ്യം തേടി ഇവിടെ ഘോരതപസ്സ് അനുഷ്ഠിച്ചിരുന്നതായി പഴമക്കാർ സാക്ഷ്യപ്പെടുത്തുന്നു. കാനനവാസിയായ അയ്യപ്പന്റെ ദിവ്യചൈതന്യം ഈ ഭൂമിയിൽ സ്വയംഭൂവായി കുടികൊള്ളുന്നുവെന്ന തിരിച്ചറിവാണ് ക്ഷേത്ര നിർമ്മിതിക്ക് തുടക്കം കുറിച്ചത്.
            </p>
          </div>

          {/* Paragraph 2: Deity & Mother Goddess */}
          <div className="relative z-10 pt-4 border-t border-[#D8A43A]/25">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#6B1F1F] mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#B87418] shrink-0" />
              <span>നല്ലായണി അമ്മയുടെയും ശാസ്താവിന്റെയും അനുഗ്രഹ സങ്കേതം</span>
            </h3>
            <p className="font-serif text-base sm:text-lg text-[#4A332B]/90 leading-[2] sm:leading-[2.2] text-justify">
              രാജഭരണകാലത്ത് നാട്ടുപ്രമാണികളുടെയും ഭക്തജനങ്ങളുടെയും നേതൃത്വത്തിൽ ശാസ്താവിന് ഉചിതമായ ശ്രീകോവിൽ പണികഴിപ്പിച്ചു. അതോടൊപ്പം സർവ്വ ദുരിതങ്ങളും അകറ്റി നാടിന് സംരക്ഷണം നൽകുന്ന മാതൃഭാവത്തിൽ നല്ലായണി ഭഗവതിയുടെ പ്രതിഷ്ഠയും സ്ഥാപിതമായി. ശാസ്താവിന്റെ കനിവും ഭഗവതിയുടെ മാതൃവാത്സല്യവും ഒത്തുചേരുന്ന ഈ പുണ്യസങ്കേതം ഭക്തർക്ക് സർവ്വാഭീഷ്ടവരദായകമായി മാറി.
            </p>
          </div>

          {/* Paragraph 3: Revival & Modern Era */}
          <div className="relative z-10 pt-4 border-t border-[#D8A43A]/25">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#6B1F1F] mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B87418] shrink-0" />
              <span>പുനരുത്ഥാനവും ഇന്നത്തെ പുണ്യസന്നിധിയും</span>
            </h3>
            <p className="font-serif text-base sm:text-lg text-[#4A332B]/90 leading-[2] sm:leading-[2.2] text-justify">
              കാലത്തിന്റെ ഒഴുക്കിൽ ഒരു ഘട്ടത്തിൽ ക്ഷേത്രം കാടുകയറി ജീർണ്ണാവസ്ഥയിലായെങ്കിലും, നാട്ടുകൂട്ടായ്മയും തന്ത്രിമുഖ്യരും ചേർന്ന് നടത്തിയ ദേവപ്രശ്ന വിധിപ്രകാരം ക്ഷേത്രം പൂർണ്ണ തേജസ്സോടെ പുനർനിർമ്മിക്കുകയുണ്ടായി. പരമ്പരാഗത കേരളീയ വാസ്തുവിദ്യയിൽ ചെമ്പ് മേഞ്ഞ ശ്രീകോവിലും, ദീപസ്തംഭവും, നമസ്കാര മണ്ഡപവും പുനർനിർമ്മിച്ച് നിത്യനിദാന പൂജകളും ഉത്സവങ്ങളും പുനരാരംഭിച്ചു. ഇന്ന് മധ്യതിരുവിതാംകൂറിലെ പ്രമുഖ അയ്യപ്പ സങ്കേതങ്ങളിൽ ഒന്നായി ഭക്തിസാന്ദ്രമായി ഈ ക്ഷേത്രം നിലകൊള്ളുന്നു.
            </p>
          </div>

          {/* Devotional Callout Banner */}
          <div className="relative z-10 bg-[#6B1F1F] text-[#FAF7F0] rounded-2xl p-5 sm:p-8 border border-[#F5C255]/50 shadow-xl text-center">
            <p className="font-serif text-sm sm:text-base italic leading-relaxed text-[#FAF7F0]/95">
              "ജാതിമത ഭേദമന്യേ സർവ്വ ജീവജാലങ്ങൾക്കും അഭയമേകുന്ന പരമകാരുണികനായ നല്ലായണി ശാസ്താവിന്റെ തിരുസന്നിധിയിലേക്ക് എല്ലാ ഭക്തജനങ്ങളെയും സാദരം സ്വാഗതം ചെയ്യുന്നു."
            </p>
            <div className="mt-3 text-xs sm:text-sm font-serif text-[#F5C255] font-bold tracking-widest uppercase">
              സ്വാമിയേ ശരണം അയ്യപ്പാ
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
