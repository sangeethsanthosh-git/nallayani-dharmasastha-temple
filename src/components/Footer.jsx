import React from 'react';
import { Flame, Heart, MapPin, Phone, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { 
  TEMPLE_NAME_ML, 
  TEMPLE_NAME_EN, 
  TEMPLE_TAGLINE_ML, 
  TEMPLE_TAGLINE_EN, 
  TEMPLE_ADDRESS_ML, 
  TEMPLE_PHONE, 
  TEMPLE_EMAIL, 
  WHATSAPP_NUMBER, 
  GOOGLE_MAPS_URL, 
  NAV_LINKS, 
  DARSHAN_TIMINGS 
} from '../config/templeConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const filteredLinks = NAV_LINKS.filter(link => link.href !== '#architecture');

  return (
    <footer className="bg-[#6B1F1F] text-[#FAF7F0] border-t-4 border-[#D8A43A]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* COLUMN 1: Temple Identity */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full border-2 border-[#D8A43A] flex items-center justify-center text-[#D8A43A] text-2xl font-bold font-malayalam">
                ഓം
              </div>
              <div>
                <h2 className="text-[#D8A43A] text-xl font-bold font-malayalam">{TEMPLE_NAME_ML}</h2>
                <p className="text-xs tracking-wider opacity-80">{TEMPLE_NAME_EN}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-[#D8A43A]">
              <Flame size={20} />
              <span className="font-malayalam font-medium">{TEMPLE_TAGLINE_ML}</span>
            </div>
            
            <p className="text-sm opacity-90 font-malayalam leading-relaxed">
              ശ്രീ നല്ലായണി ധർമ്മശാസ്താ ക്ഷേത്രം ഭക്തർക്ക് ശാന്തിയും സമാധാനവും നൽകുന്ന ഒരു പുണ്യ സങ്കേതമാണ്.
            </p>
          </div>

          {/* COLUMN 2: Quick Links + Timings */}
          <div className="flex flex-col space-y-6">
            <div>
              <h3 className="text-[#D8A43A] text-lg font-bold font-malayalam mb-3">പൂജാസമയങ്ങൾ</h3>
              <div className="space-y-1 text-sm opacity-90">
                <p className="flex justify-between">
                  <span className="font-malayalam">{DARSHAN_TIMINGS.morning.label_ml} / {DARSHAN_TIMINGS.morning.label_en}:</span>
                  <span>{DARSHAN_TIMINGS.morning.open} - {DARSHAN_TIMINGS.morning.close}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-malayalam">{DARSHAN_TIMINGS.evening.label_ml} / {DARSHAN_TIMINGS.evening.label_en}:</span>
                  <span>{DARSHAN_TIMINGS.evening.open} - {DARSHAN_TIMINGS.evening.close}</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-[#D8A43A] text-lg font-bold mb-3 font-malayalam">പെട്ടെന്നുള്ള ലിങ്കുകൾ</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {filteredLinks.map((link) => (
                  <a key={link.href} href={link.href} className="hover:text-[#D8A43A] transition-colors font-malayalam">
                    {link.ml}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 3: Contact & Actions */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-[#D8A43A] text-lg font-bold font-malayalam mb-1">ബന്ധപ്പെടുക</h3>
            
            <div className="space-y-3 text-sm opacity-90">
              <p className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#D8A43A] shrink-0 mt-1" />
                <span className="font-malayalam">{TEMPLE_ADDRESS_ML}</span>
              </p>
              
              <a href={`tel:${TEMPLE_PHONE.replace(/[^0-9+]/g, '')}`} className="flex items-center space-x-3 hover:text-[#D8A43A] transition-colors">
                <Phone size={18} className="text-[#D8A43A] shrink-0" />
                <span>{TEMPLE_PHONE}</span>
              </a>
              
              <a href={`mailto:${TEMPLE_EMAIL}`} className="flex items-center space-x-3 hover:text-[#D8A43A] transition-colors">
                <Mail size={18} className="text-[#D8A43A] shrink-0" />
                <span>{TEMPLE_EMAIL}</span>
              </a>
            </div>

            <div className="pt-2 flex flex-col space-y-3">
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors w-full"
              >
                <FaWhatsapp size={20} />
                <span className="font-bold">WhatsApp Chat</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a 
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 border border-[#D8A43A] hover:bg-[#D8A43A] hover:text-[#6B1F1F] text-[#D8A43A] py-2 px-2 rounded-md transition-colors text-sm"
                >
                  <MapPin size={16} />
                  <span>Map</span>
                </a>
                
                <a 
                  href="#donation"
                  className="flex items-center justify-center space-x-2 bg-[#D8A43A] hover:bg-[#B87418] text-[#6B1F1F] py-2 px-2 rounded-md transition-colors text-sm font-bold"
                >
                  <Heart size={16} />
                  <span>Donate</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#D8A43A]/30 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm opacity-80">
          <p className="font-malayalam">
            &copy; {currentYear} {TEMPLE_NAME_ML}
          </p>
          <p className="font-malayalam text-[#D8A43A] font-medium tracking-wide">
            {TEMPLE_TAGLINE_ML} / {TEMPLE_TAGLINE_EN}
          </p>
        </div>
      </div>
    </footer>
  );
}
