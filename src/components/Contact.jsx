import React from 'react';
import { MapPin, Phone, Mail, ExternalLink, Clock, MessageCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import {
  TEMPLE_NAME_ML,
  TEMPLE_ADDRESS_ML,
  TEMPLE_ADDRESS_EN,
  TEMPLE_PHONE,
  TEMPLE_EMAIL,
  WHATSAPP_NUMBER,
  GOOGLE_MAPS_URL,
  GOOGLE_MAPS_EMBED_URL,
  DARSHAN_TIMINGS
} from '../config/templeConfig';

const Contact = () => {
  return (
    <section id="contact" className="py-20 paper-texture relative border-y-2 border-brassgold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 editorial-frame">
        {/* Section Header */}
        <div className="mb-4">
          <span className="section-index text-sm tracking-widest text-templemaroon uppercase font-bold">
            [10] വഴികാട്ടി // Contact Us
          </span>
        </div>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-malayalam text-templebrown mb-12 border-b-2 border-brassgold pb-4 inline-block">
          സന്നിധാനത്തേക്ക് എത്തുക
        </h2>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* LEFT: Contact Information (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-ivory/50 p-6 rounded-lg border border-brassgold/30 shadow-sm backdrop-blur-sm">
              <h3 className="text-2xl font-malayalam text-templemaroon mb-6 border-b border-brassgold/30 pb-2">
                വിവരങ്ങൾ
              </h3>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-brassgold mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-templebrown font-malayalam text-lg">{TEMPLE_NAME_ML}</h4>
                    <p className="text-templebrown/80 font-malayalam leading-relaxed whitespace-pre-line mt-1">
                      {TEMPLE_ADDRESS_ML}
                    </p>
                    <p className="text-templebrown/60 text-sm mt-2">
                      {TEMPLE_ADDRESS_EN}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-brassgold mr-4 flex-shrink-0" />
                  <a href={`tel:${TEMPLE_PHONE}`} className="text-templebrown hover:text-templemaroon transition-colors duration-200">
                    {TEMPLE_PHONE}
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-brassgold mr-4 flex-shrink-0" />
                  <a href={`mailto:${TEMPLE_EMAIL}`} className="text-templebrown hover:text-templemaroon transition-colors duration-200">
                    {TEMPLE_EMAIL}
                  </a>
                </div>

                {/* Timings */}
                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-brassgold mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-templebrown mb-1">ദർശന സമയം / Darshan Timings</h4>
                    <div className="space-y-1 text-templebrown/80 font-malayalam">
                      {Object.values(DARSHAN_TIMINGS).map((slot) => (
                        <p key={slot.label_en}>
                          {slot.label_ml} / {slot.label_en}: {slot.open} - {slot.close}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-4">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3 px-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-md transition-colors duration-200 font-medium shadow-md"
                >
                  <FaWhatsapp className="w-5 h-5 mr-2" />
                  <span className="font-malayalam mr-2">വാട്സാപ്പിൽ സംസാരിക്കുക</span>
                  <span className="text-sm opacity-90">/ Chat on WhatsApp</span>
                </a>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-full py-3 px-4 bg-templemaroon hover:bg-templemaroon/90 text-ivory rounded-md transition-colors duration-200 font-medium shadow-md border border-brassgold/50"
                >
                  <MapPin className="w-5 h-5 mr-2" />
                  <span className="font-malayalam mr-2">വഴി കണ്ടെത്തുക</span>
                  <span className="text-sm opacity-90">/ Get Directions</span>
                  <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Google Maps (7 columns) */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto rounded-lg overflow-hidden border-2 border-brassgold shadow-lg relative bg-ivory">
            <iframe
              src={GOOGLE_MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${TEMPLE_NAME_ML} Map`}
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
