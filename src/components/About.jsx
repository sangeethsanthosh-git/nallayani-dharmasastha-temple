import React from 'react';
import { motion } from 'framer-motion';
import { aboutData } from '../data/templeData';
import { TEMPLE_NAME_ML } from '../config/templeConfig';
import ayyappaDeity from '../assets/temple/ayyappa.webp';

export default function About() {
  return (
    <section id="about" className="relative bg-[#FAF7F0] py-20 sm:py-24 lg:py-32 text-[#4A332B] paper-texture">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-20 max-w-3xl">
          <span className="section-index">[1] ആമുഖം // Temple Introduction</span>
          <h2 className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight text-[#6B1F1F] sm:text-6xl">
            {TEMPLE_NAME_ML}
          </h2>
          <p className="mt-2 font-serif text-xl text-[#B87418]">About the Temple</p>
          <div className="my-6 h-px w-24 bg-[#D8A43A]" />
        </div>

        {/* Main content */}
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-start">
          {/* Text */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-index">[1.1] ആമുഖം</span>
              <p className="font-serif text-base leading-[1.85] text-[#4A332B]/85 sm:text-lg">
                {aboutData.intro}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="section-index">[1.2] പ്രാധാന്യം</span>
              <p className="font-serif text-base leading-[1.85] text-[#4A332B]/85">
                {aboutData.importance}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="section-index">[1.3] പ്രധാന പ്രതിഷ്ഠ</span>
              <p className="font-serif text-base leading-[1.85] text-[#4A332B]/85">
                {aboutData.mainDeity}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p className="font-serif text-base leading-[1.85] text-[#4A332B]/85">
                {aboutData.spiritualSignificance}
              </p>
            </motion.div>
          </div>

          {/* Image + Verse */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="editorial-frame overflow-hidden rounded-2xl shadow-xl"
            >
              <img
                src={ayyappaDeity}
                alt="Lord Ayyappa - Dharmasastha deity illustration"
                loading="lazy"
                className="w-full object-cover aspect-[3/4]"
              />
            </motion.div>

            {/* Verse card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="editorial-frame relative rounded-2xl bg-[#FFFDF7] p-6 sm:p-8 shadow-lg overflow-hidden"
            >
              <div className="absolute right-4 top-4 text-6xl text-[#D8A43A]/10 font-serif">ॐ</div>
              <p className="font-serif text-xs uppercase tracking-[0.25em] text-[#B87418] mb-4">
                ശാസ്താ ധ്യാന ശ്ലോകം
              </p>
              <blockquote className="font-serif text-base leading-[2] text-[#6B1F1F] whitespace-pre-line font-semibold">
                {aboutData.sanskritVerse}
              </blockquote>
              <div className="my-4 h-px bg-[#D8A43A]/30" />
              <p className="font-serif text-sm leading-relaxed text-[#4A332B]/75 italic">
                {aboutData.meaning}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
