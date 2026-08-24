import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, QrCode, Copy, Check, Sparkles } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandDonation() {
  const [copiedUpi, setCopiedUpi] = useState(false);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(GRAND_TEMPLE_INFO.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  return (
    <section id="grand-donation" className="relative py-20 sm:py-28 lg:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-4xl 2xl:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <Heart className="w-3.5 h-3.5 fill-[#F5C255] text-[#F5C255]" />
            ക്ഷേത്ര സമർപ്പണം
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            പുണ്യ സമർപ്പണം & കാണിക്ക
          </h2>
          <p className="mt-3 sm:mt-4 font-serif text-sm sm:text-base lg:text-lg text-[#4A332B]/80 leading-relaxed">
            നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്ര വികസനത്തിനും നിത്യ അന്നദാനത്തിനുമായി ഭക്തജനങ്ങൾക്ക് താഴെ കാണുന്ന ക്യൂആർ കോഡ് (QR Code) സ്കാൻ ചെയ്ത് നേരിട്ട് സമർപ്പിക്കാം.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-5 sm:mt-6" />
        </div>

        {/* Direct QR Code Sanctuary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="editorial-frame bg-[#FFFDF7] rounded-3xl p-5 sm:p-10 lg:p-14 shadow-2xl border-2 sm:border-4 border-[#6B1F1F] text-center relative overflow-hidden"
        >
          <div className="absolute top-2 right-4 text-7xl sm:text-9xl text-[#D8A43A]/10 font-serif pointer-events-none">ॐ</div>

          {/* Crest */}
          <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#6B1F1F] text-[#F5C255] font-serif font-bold text-xl sm:text-2xl mb-3 sm:mb-4 border-2 border-[#F5C255] shadow-lg">
            ॐ
          </div>

          <h3 className="text-xl sm:text-3xl font-bold font-serif text-[#6B1F1F] mb-1">
            {GRAND_TEMPLE_INFO.nameMl}
          </h3>
          <p className="text-xs sm:text-sm font-serif text-[#B87418] font-bold tracking-wider mb-6 sm:mb-8">
            ഔദ്യോഗിക UPI ക്യൂആർ കോഡ്
          </p>

          {/* Prominent High-Resolution QR Code */}
          <div className="inline-block bg-gradient-to-b from-[#FAF7F0] to-[#E8D9B5]/40 p-4 sm:p-7 rounded-3xl border-2 border-[#D8A43A] shadow-xl relative mb-6 sm:mb-8 max-w-full">
            <img
              src="/qr-code.png"
              alt="Temple Official UPI QR Code"
              className="w-48 h-48 xs:w-56 xs:h-56 sm:w-64 sm:h-64 object-contain mx-auto rounded-2xl bg-white p-2.5 sm:p-3 border border-[#D8A43A]/40 shadow-inner"
            />
            <p className="text-[11px] sm:text-xs font-serif text-[#6B1F1F] font-bold mt-2.5 sm:mt-3">
              Google Pay / PhonePe / Paytm / BHIM വഴി സ്കാൻ ചെയ്യുക
            </p>
          </div>

          {/* UPI ID with Copy Button */}
          <div className="max-w-md mx-auto bg-[#FAF7F0] p-3 sm:p-4 rounded-2xl border border-[#D8A43A]/40 shadow-sm flex flex-col xs:flex-row items-center justify-between gap-3 mb-6">
            <div className="text-center xs:text-left overflow-hidden">
              <span className="text-[10px] uppercase font-serif font-bold text-[#B87418] block">ക്ഷേത്ര UPI ID:</span>
              <span className="font-mono text-xs xs:text-sm sm:text-base font-bold text-[#6B1F1F] break-all">{GRAND_TEMPLE_INFO.upiId}</span>
            </div>
            <button
              onClick={handleCopyUpi}
              className="w-full xs:w-auto px-4 py-2 rounded-xl bg-[#6B1F1F] hover:bg-[#4A1414] text-[#FAF7F0] font-serif text-xs font-bold transition-all shadow flex items-center justify-center gap-1.5 active:scale-95 shrink-0"
            >
              {copiedUpi ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedUpi ? 'പകർത്തി' : 'കോപ്പി ചെയ്യുക'}</span>
            </button>
          </div>

          {/* Devotional Blessing Note */}
          <div className="pt-5 sm:pt-6 border-t border-[#D8A43A]/30 text-xs sm:text-sm font-serif text-[#6B1F1F] font-bold flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F5C255] shrink-0" />
            <span>സ്വാമിയേ ശരണം അയ്യപ്പാ! അങ്ങയുടെ പുണ്യ സമർപ്പണം ഭഗവാൻ സ്വീകരിക്കുമാറാകട്ടെ.</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
