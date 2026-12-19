import React from 'react';
import ayyappaSplendorImg from '../../assets/ayyappa-devotional-splendor-hero.webp';

export default function GrandSlokas() {
  return (
    <section
      id="grand-slokas"
      aria-label="ശ്രീ ധർമ്മശാസ്താ ദിവ്യദർശനം"
      className="relative w-full overflow-hidden bg-[#140A07] border-y border-[#D8A43A]/40"
    >
      <img
        src={ayyappaSplendorImg} width="1344" height="756" loading="lazy" decoding="async"
        alt="ശ്രീ ധർമ്മശാസ്താ ദിവ്യദർശനം"
        className="w-full h-auto block"
      />
    </section>
  );
}
