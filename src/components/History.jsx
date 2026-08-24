import React from 'react';
import { motion } from 'framer-motion';
import { historyTimeline } from '../data/templeData';

export default function History() {
  return (
    <section id="history" className="relative bg-[#FAF7F0] py-20 sm:py-24 lg:py-32 text-[#4A332B] paper-texture">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-20 max-w-3xl">
          <span className="section-index">[3] ചരിത്രം // Temple History</span>
          <h2 className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight text-[#6B1F1F] sm:text-6xl">
            ക്ഷേത്ര ചരിത്രം
          </h2>
          <p className="mt-2 font-serif text-xl text-[#B87418]">Temple History & Legend</p>
          <div className="my-6 h-px w-24 bg-[#D8A43A]" />
          <p className="font-serif text-base leading-relaxed text-[#4A332B]/78">
            നൂറ്റാണ്ടുകളുടെ ഭക്തിയും ചരിത്രവും ഐതിഹ്യവും നിറഞ്ഞ നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രത്തിന്റെ കഥ.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[#D8A43A]/30 hidden sm:block" />

          <div className="space-y-10 sm:space-y-12">
            {historyTimeline.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-2 hidden sm:flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#D8A43A] bg-[#FAF7F0] transition-transform duration-300 group-hover:scale-125">
                  <div className="h-2 w-2 rounded-full bg-[#B87418]" />
                </div>

                <div className="editorial-frame rounded-xl bg-[#FFFDF7] p-5 sm:p-7 shadow-temple transition-shadow duration-300 hover:shadow-gold">
                  <span className="section-index">[3.{index + 1}]</span>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#6B1F1F] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-serif text-sm leading-[1.85] text-[#4A332B]/80 sm:text-base">
                    {item.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
