import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#120704] text-[#FAF7F0] pt-20 pb-12 border-t-4 border-[#D8A43A] relative overflow-hidden font-malayalam">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#F5C255] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-[#D8A43A]/25">
          
          {/* Col 1: Temple Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F5C255] to-[#B87418] p-0.5 shadow-lg">
                <div className="w-full h-full rounded-full bg-[#3D1414] flex items-center justify-center text-[#F5C255] font-serif font-bold text-xl">
                  ॐ
                </div>
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#F5C255] leading-tight">
                  {GRAND_TEMPLE_INFO.nameMl}
                </h4>
              </div>
            </div>

            <p className="font-serif text-xs text-[#FAF7F0]/80 leading-relaxed pt-2">
              കൊല്ലം ജില്ലയിലെ പവിത്രമായ പുണ്യ അയ്യപ്പ സന്നിധാനം. ആത്മീയ ശാന്തിയും സർവ്വൈശ്വര്യവും പ്രദാനം ചെയ്യുന്ന പുണ്യക്ഷേത്രം.
            </p>

            <div className="text-xs font-serif text-[#F5C255] font-bold tracking-widest">
              {GRAND_TEMPLE_INFO.taglineMl}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h5 className="font-serif font-bold text-sm text-[#F5C255] mb-4 pb-2 border-b border-[#D8A43A]/30">
              പ്രധാന വഴികൾ
            </h5>
            <ul className="space-y-2.5 font-serif text-xs text-[#FAF7F0]/80">
              <li><a href="#grand-home" className="hover:text-[#F5C255] transition-colors">ഹോം</a></li>
              <li><a href="#grand-sanctum" className="hover:text-[#F5C255] transition-colors">വാസ്തുവിദ്യ & നക്ഷ</a></li>
              <li><a href="#grand-offerings" className="hover:text-[#F5C255] transition-colors">വഴിപാടുകൾ</a></li>
              <li><a href="#grand-panchangam" className="hover:text-[#F5C255] transition-colors">നിത്യ പഞ്ചാംഗം</a></li>
              <li><a href="#grand-slokas" className="hover:text-[#F5C255] transition-colors">പവിത്ര ശ്ലോകങ്ങൾ</a></li>
              <li><a href="#grand-gallery" className="hover:text-[#F5C255] transition-colors">ചിത്രശാല</a></li>
              <li><a href="#grand-donation" className="hover:text-[#F5C255] transition-colors">സമർപ്പണം (QR)</a></li>
            </ul>
          </div>

          {/* Col 3: Darshan Timings */}
          <div>
            <h5 className="font-serif font-bold text-sm text-[#F5C255] mb-4 pb-2 border-b border-[#D8A43A]/30">
              ദർശന സമയം
            </h5>
            <div className="space-y-3 font-serif text-xs text-[#FAF7F0]/85">
              <div className="bg-white/5 p-3 rounded-xl border border-[#D8A43A]/20">
                <span className="text-[#F5C255] font-bold block mb-1">പ്രഭാത ദർശനം:</span>
                <p>{GRAND_TEMPLE_INFO.timings.morning.time}</p>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-[#D8A43A]/20">
                <span className="text-[#F5C255] font-bold block mb-1">സായാഹ്ന ദർശനം:</span>
                <p>{GRAND_TEMPLE_INFO.timings.evening.time}</p>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Location */}
          <div>
            <h5 className="font-serif font-bold text-sm text-[#F5C255] mb-4 pb-2 border-b border-[#D8A43A]/30">
              ബന്ധപ്പെടുക
            </h5>
            <div className="space-y-2.5 font-serif text-xs text-[#FAF7F0]/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F5C255] shrink-0 mt-0.5" />
                <span>{GRAND_TEMPLE_INFO.addressMl}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F5C255] shrink-0" />
                <span>{GRAND_TEMPLE_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F5C255] shrink-0" />
                <span>{GRAND_TEMPLE_INFO.email}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 font-serif text-xs text-[#FAF7F0]/60">
          <div>
            © {currentYear} {GRAND_TEMPLE_INFO.nameMl}. സർവ്വ അവകാശങ്ങളും നിക്ഷിപ്തം.
          </div>
          <div className="text-[#F5C255] font-bold tracking-widest">
            സ്വാമിയേ ശരണം അയ്യപ്പാ
          </div>
        </div>

      </div>
    </footer>
  );
}
