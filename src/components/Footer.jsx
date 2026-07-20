import React from 'react';
import { Flame } from 'lucide-react';
import { templeInfo } from '../data/templeData';

export default function Footer() {
  const quickLinks = [
    { name: "മുഖ്യപൂജ", href: "#home" },
    { name: "ചരിത്രം", href: "#history" },
    { name: "വാസ്തുശില്പം", href: "#architecture" },
    { name: "പൂജകൾ", href: "#timings" },
    { name: "വഴിപാടുകൾ", href: "#offerings" },
    { name: "ശ്ലോകങ്ങൾ", href: "#slokas" },
    { name: "കലണ്ടർ", href: "#calendar" },
    { name: "ചിത്രശാല", href: "#gallery" },
    { name: "സംഭാവന", href: "#donation" },
    { name: "ബന്ധപ്പെടുക", href: "#contact" }
  ];

  return (
    <footer className="bg-[#6B1F1F] text-[#FAF7F0] pt-16 sm:pt-24 pb-10 sm:pb-16 border-t-4 border-[#D8A43A] relative overflow-hidden">
      
      {/* Traditional Kerala border accent at top */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-[#D8A43A] to-transparent"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-16 pb-10 sm:pb-16 border-b border-[#D8A43A]/30">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#D8A43A] flex items-center justify-center text-[#6B1F1F] font-bold shadow-md">
                ॐ
              </div>
              <span className="text-lg sm:text-xl font-bold font-serif text-[#D8A43A]">
                {templeInfo.name}
              </span>
            </div>
            
            <div className="flex items-center gap-2 text-[#D8A43A] mb-4">
              <Flame className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-serif tracking-[0.2em] uppercase font-bold">
                {templeInfo.tagline}
              </span>
            </div>

            <p className="text-sm font-serif text-[#FAF7F0]/80 leading-relaxed">
              ആത്മീയ ശാന്തിയും ഐശ്വര്യവും പ്രദാനം ചെയ്യുന്ന കൊല്ലം ജില്ലയിലെ പുരാതന ധർമ്മശാസ്താ ക്ഷേത്രം.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold font-serif text-[#D8A43A] mb-6">പൂജാസമയങ്ങൾ</h4>
            <div className="space-y-3 text-sm font-serif text-[#FAF7F0]/90">
              <p>{templeInfo.timings.morning}</p>
              <p>{templeInfo.timings.evening}</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold font-serif text-[#D8A43A] mb-6">വഴികൾ & ലിങ്കുകൾ</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-serif text-[#FAF7F0]/80">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-[#D8A43A] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 sm:pt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs font-serif text-[#FAF7F0]/60">
          <div>
            © 2026 {templeInfo.name}. സർവ്വ അവകാശവും സുരക്ഷിതം.
          </div>
          <div className="text-[#D8A43A] font-bold tracking-widest uppercase">
            സ്വാമിയേ ശരണം അയ്യപ്പാ
          </div>
        </div>

      </div>
    </footer>
  );
}
