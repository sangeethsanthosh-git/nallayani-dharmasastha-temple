import React from 'react';
import { MapPin, Phone, Mail, ExternalLink, Clock } from 'lucide-react';
import { templeInfo } from '../data/templeData';

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-32 bg-[#FAF7F0] text-[#4A332B] relative paper-texture">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-24">
          <span className="section-index">[10] വഴികാട്ടി // ബന്ധപ്പെടുക</span>
          <h2 className="text-4xl sm:text-6xl font-bold font-serif text-[#6B1F1F] tracking-tight leading-[1.1] mt-2 mb-6">
            സന്നിധാനത്തേക്ക് എത്തുക
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 editorial-frame bg-[#E8D9B5]/20 p-5 sm:p-12 rounded-2xl shadow-sm">
            <h3 className="text-2xl font-bold font-serif text-[#6B1F1F] mb-8">
              ക്ഷേത്ര വിലാസം & സമയങ്ങൾ
            </h3>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#B87418] shrink-0 mt-1" />
                <p className="text-base font-serif text-[#4A332B]/90 leading-relaxed">
                  {templeInfo.address}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-[#B87418] shrink-0" />
                <p className="text-base font-serif font-bold text-[#4A332B]/90">
                  {templeInfo.phone}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-[#B87418] shrink-0" />
                <p className="text-base font-serif font-bold text-[#4A332B]/90">
                  {templeInfo.email}
                </p>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-[#D8A43A]/30">
                <Clock className="w-5 h-5 text-[#B87418] shrink-0 mt-1" />
                <div className="text-sm font-serif text-[#4A332B]/85 space-y-1">
                  <p>{templeInfo.timings.morning}</p>
                  <p>{templeInfo.timings.evening}</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Kollam+Kerala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center justify-center gap-2 bg-[#6B1F1F] text-[#FAF7F0] px-5 sm:px-6 py-3.5 rounded-full text-center text-xs font-serif tracking-[0.12em] sm:tracking-widest uppercase hover:bg-[#4A1414] transition-colors shadow-md border border-[#D8A43A]"
            >
              ഗൂഗിൾ മാപ്പിൽ വഴി കാണുക
              <ExternalLink className="w-4 h-4 text-[#D8A43A]" />
            </a>
          </div>

          <div className="lg:col-span-7 h-72 sm:h-[450px] rounded-2xl overflow-hidden editorial-frame shadow-xl">
            <iframe
              title="Temple Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126239.38719586146!2d76.54471015!3d8.8932155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fc30f5a7e375%3A0x7d24d9c7e3f8a00!2sKollam%2C%2BKerala!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}
