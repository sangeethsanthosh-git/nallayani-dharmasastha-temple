import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, Compass, Navigation } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandContact() {
  return (
    <section id="grand-contact" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#4A332B] paper-texture font-malayalam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-serif font-bold uppercase tracking-widest mb-3 border border-[#D8A43A]">
            <Compass className="w-3.5 h-3.5 text-[#F5C255]" />
            സന്നിധാന വഴി & വിവരങ്ങൾ
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-[#6B1F1F] tracking-tight">
            സന്നിധാനത്തേക്ക് എത്തിച്ചേരാൻ
          </h2>
          <p className="mt-4 font-serif text-base sm:text-lg text-[#4A332B]/80 leading-relaxed">
            ക്ഷേത്ര സമിതിയുമായി ബന്ധപ്പെടാനും ഗൂഗിൾ മാപ്പ് വഴി ക്ഷേത്രത്തിലേക്ക് എത്തിച്ചേരാനും ഉള്ള വിവരങ്ങൾ.
          </p>
          <div className="w-24 h-px bg-[#D8A43A] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Contact Details Card */}
          <div className="lg:col-span-5 editorial-frame bg-[#FFFDF7] rounded-3xl p-6 sm:p-10 shadow-2xl border-2 border-[#D8A43A]/40 space-y-6">
            <h3 className="text-2xl font-bold font-serif text-[#6B1F1F] pb-4 border-b border-[#D8A43A]/30">
              ക്ഷേത്ര കാര്യാലയം
            </h3>

            <div className="space-y-5 font-serif text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#B87418] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#6B1F1F] block text-xs">ക്ഷേത്ര വിലാസം:</span>
                  <p className="text-[#4A332B]/90 mt-0.5 leading-relaxed">{GRAND_TEMPLE_INFO.addressMl}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-[#B87418] shrink-0" />
                <div>
                  <span className="font-bold text-[#6B1F1F] block text-xs">ഫോൺ നമ്പർ:</span>
                  <a href={`tel:${GRAND_TEMPLE_INFO.phone}`} className="text-[#4A332B] font-bold hover:text-[#B87418] transition-colors">
                    {GRAND_TEMPLE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Mail className="w-5 h-5 text-[#B87418] shrink-0" />
                <div>
                  <span className="font-bold text-[#6B1F1F] block text-xs">ഇമെയിൽ:</span>
                  <a href={`mailto:${GRAND_TEMPLE_INFO.email}`} className="text-[#4A332B] hover:text-[#B87418] transition-colors">
                    {GRAND_TEMPLE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-[#D8A43A]/25">
                <Clock className="w-5 h-5 text-[#B87418] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#6B1F1F] block text-xs">ദർശന സമയം:</span>
                  <p className="text-xs text-[#4A332B]/85 mt-0.5">{GRAND_TEMPLE_INFO.timings.morning.time} | {GRAND_TEMPLE_INFO.timings.evening.time}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <a
                href={GRAND_TEMPLE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-[#6B1F1F] hover:bg-[#4A1414] text-[#FAF7F0] font-serif font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
              >
                <Navigation className="w-4 h-4 text-[#F5C255]" />
                <span>Google Maps വഴി വഴി കാണുക</span>
              </a>

              <a
                href={`https://wa.me/${GRAND_TEMPLE_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-serif font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Embedded Google Map */}
          <div className="lg:col-span-7 h-[380px] sm:h-[460px] rounded-3xl overflow-hidden editorial-frame shadow-2xl border-4 border-[#D8A43A]/40">
            <iframe
              title="ക്ഷേത്ര സ്ഥാനം Google Maps"
              src={GRAND_TEMPLE_INFO.googleMapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
