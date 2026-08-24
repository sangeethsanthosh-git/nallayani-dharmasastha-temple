import React from 'react';
import { motion } from 'framer-motion';
import { Sunrise, Sunset, Calendar, Bell } from 'lucide-react';
import { poojaTimings } from '../data/templeData';
import { DARSHAN_TIMINGS } from '../config/templeConfig';

const iconMap = {
  Sunrise,
  Sunset,
  Calendar,
  Bell,
};

function isTempleOpen() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const { morning, evening } = DARSHAN_TIMINGS;
  return (hour >= morning.openHour && hour <= morning.closeHour) ||
         (hour >= evening.openHour && hour <= evening.closeHour);
}

export default function Timings() {
  const open = isTempleOpen();

  return (
    <section id="timings" className="relative bg-[#FAF7F0] py-20 sm:py-24 lg:py-32 text-[#4A332B] paper-texture">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <div className="mb-12 sm:mb-16 lg:mb-20 max-w-3xl">
          <span className="section-index">[5] ദർശനം // Darshanam</span>
          <h2 className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight text-[#6B1F1F] sm:text-6xl">
            ദർശന & പൂജാ സമയങ്ങൾ
          </h2>
          <p className="mt-2 font-serif text-xl text-[#B87418]">Darshan & Pooja Timings</p>
          <div className="my-6 h-px w-24 bg-[#D8A43A]" />

          {/* Current Status */}
          <div className={`inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-sm font-serif font-bold ${
            open
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
              : 'bg-red-50 text-red-800 border border-red-300'
          }`}>
            <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
            {open ? 'ക്ഷേത്രം തുറന്നിരിക്കുന്നു / Temple Open' : 'ക്ഷേത്രം അടച്ചിരിക്കുന്നു / Temple Closed'}
          </div>
        </div>

        {/* Darshan time cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="editorial-frame rounded-2xl bg-[#FFFDF7] p-6 sm:p-8 shadow-temple"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8A43A] bg-[#FAF7F0] text-[#B87418]">
                <Sunrise className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#6B1F1F]">
                  {DARSHAN_TIMINGS.morning.label_ml}
                </h3>
                <p className="text-xs text-[#4A332B]/60 uppercase tracking-wider">{DARSHAN_TIMINGS.morning.label_en}</p>
              </div>
            </div>
            <div className="rounded-xl bg-[#E8D9B5]/20 border border-[#D8A43A]/25 px-5 py-4 text-center">
              <p className="font-serif text-2xl font-bold text-[#6B1F1F]">
                {DARSHAN_TIMINGS.morning.open} – {DARSHAN_TIMINGS.morning.close}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="editorial-frame rounded-2xl bg-[#FFFDF7] p-6 sm:p-8 shadow-temple"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8A43A] bg-[#FAF7F0] text-[#B87418]">
                <Sunset className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#6B1F1F]">
                  {DARSHAN_TIMINGS.evening.label_ml}
                </h3>
                <p className="text-xs text-[#4A332B]/60 uppercase tracking-wider">{DARSHAN_TIMINGS.evening.label_en}</p>
              </div>
            </div>
            <div className="rounded-xl bg-[#E8D9B5]/20 border border-[#D8A43A]/25 px-5 py-4 text-center">
              <p className="font-serif text-2xl font-bold text-[#6B1F1F]">
                {DARSHAN_TIMINGS.evening.open} – {DARSHAN_TIMINGS.evening.close}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Pooja timings grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {poojaTimings.map((item, index) => {
            const Icon = iconMap[item.icon] || Bell;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="editorial-frame rounded-2xl bg-[#FFFDF7] p-5 sm:p-7 shadow-temple"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D8A43A] bg-[#FAF7F0] text-[#B87418]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#6B1F1F]">{item.title}</h3>
                    <p className="mt-1 font-serif text-sm font-semibold text-[#B87418]">{item.time}</p>
                    <p className="mt-2 font-serif text-sm leading-relaxed text-[#4A332B]/78">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
