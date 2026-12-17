import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, Navigation, Building2 } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandOffice() {
  return (
    <section
      id="grand-office"
      className="relative py-20 sm:py-24 bg-[#FFFDF7] text-[#4A332B] font-malayalam border-t border-[#D8A43A]/35"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-3 border border-[#D8A43A]">
            <Building2 className="w-3.5 h-3.5 text-[#F5C255]" />
            ബന്ധപ്പെടുക
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#6B1F1F] tracking-tight">
            ക്ഷേത്ര കാര്യാലയം
          </h2>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-5" />
        </div>

        {/* Dedicated Temple Office Card */}
        <div className="editorial-frame bg-[#FAF7F0] rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-[#D8A43A]/40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-sm">

            <div className="flex items-start gap-3.5 bg-[#FFFDF7] p-4 rounded-2xl border border-[#D8A43A]/25">
              <MapPin className="w-5 h-5 text-[#B87418] shrink-0 mt-1" />
              <div>
                <span className="font-bold text-[#6B1F1F] block text-xs">ക്ഷേത്ര വിലാസം:</span>
                <p className="text-[#4A332B]/90 mt-1 leading-relaxed">{GRAND_TEMPLE_INFO.addressMl}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-[#FFFDF7] p-4 rounded-2xl border border-[#D8A43A]/25">
              <Clock className="w-5 h-5 text-[#B87418] shrink-0 mt-1" />
              <div>
                <span className="font-bold text-[#6B1F1F] block text-xs">ദർശന സമയം:</span>
                <p className="text-xs sm:text-sm text-[#4A332B]/90 mt-1 leading-relaxed">
                  {GRAND_TEMPLE_INFO.timings.morning.time}<br />
                  {GRAND_TEMPLE_INFO.timings.evening.time}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-[#FFFDF7] p-4 rounded-2xl border border-[#D8A43A]/25">
              <Phone className="w-5 h-5 text-[#B87418] shrink-0" />
              <div>
                <span className="font-bold text-[#6B1F1F] block text-xs">ഫോൺ നമ്പർ:</span>
                <a href={`tel:${GRAND_TEMPLE_INFO.phone}`} className="text-[#4A332B] font-bold hover:text-[#B87418] transition-colors mt-0.5 block">
                  {GRAND_TEMPLE_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-[#FFFDF7] p-4 rounded-2xl border border-[#D8A43A]/25">
              <Mail className="w-5 h-5 text-[#B87418] shrink-0" />
              <div>
                <span className="font-bold text-[#6B1F1F] block text-xs">ഇമെയിൽ:</span>
                <a href={`mailto:${GRAND_TEMPLE_INFO.email}`} className="text-[#4A332B] hover:text-[#B87418] transition-colors mt-0.5 block break-all">
                  {GRAND_TEMPLE_INFO.email}
                </a>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-[#D8A43A]/30 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={GRAND_TEMPLE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-6 rounded-xl bg-[#6B1F1F] hover:bg-[#4A1414] text-[#FAF7F0] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
            >
              <Navigation className="w-4 h-4 text-[#F5C255]" />
              <span>Google Maps വഴി വഴി കാണുക</span>
            </a>

            <a
              href={`https://wa.me/${GRAND_TEMPLE_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-6 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
