import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  CalendarDays,
  Clock3,
  Flame,
  Flower2,
  HeartHandshake,
  Info,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { offerings } from '../data/templeData';
import { WHATSAPP_NUMBER, TEMPLE_NAME_ML } from '../config/templeConfig';

const whatsappNumber = WHATSAPP_NUMBER;

const offeringDetails = {
  0: {
    duration: 'Morning pooja time',
    availability: 'Usually available on temple open days',
    purpose: 'A sacred ghee offering made with devotion to Lord Dharma Sastha.',
    benefits: 'Traditionally offered for inner clarity, protection, and family wellbeing.',
    days: 'Usually performed during morning pooja, subject to temple schedule.',
    requiredInfo: 'Devotee name, nakshatra, mobile number, and preferred date.',
    notes: 'Please confirm availability and final donation amount with the temple committee before visiting.',
  },
  1: {
    duration: 'As per flower availability',
    availability: 'Subject to fresh flower arrangements',
    purpose: 'A floral offering expressing devotion, gratitude, and surrender.',
    benefits: 'Offered for peace, prosperity, and auspicious beginnings.',
    days: 'Usually arranged on regular pooja days and special occasions.',
    requiredInfo: 'Devotee name, nakshatra, purpose, and preferred date.',
    notes: 'Flower selections may vary based on season and temple arrangements.',
  },
  2: {
    duration: 'Evening pooja time',
    availability: 'Commonly performed on Saturdays',
    purpose: 'A lamp offering associated with prayers for relief from obstacles.',
    benefits: 'Traditionally offered for protection, steadiness, and removal of difficulties.',
    days: 'Usually performed on Saturdays and selected auspicious days.',
    requiredInfo: 'Devotee name, nakshatra, mobile number, and prayer intention.',
    notes: 'Timings may change during festival days and special temple events.',
  },
  3: {
    duration: 'Homa schedule based',
    availability: 'Requires prior confirmation',
    purpose: 'A Ganapathi homa offered before important beginnings and family occasions.',
    benefits: 'Traditionally performed for removing obstacles and invoking auspiciousness.',
    days: 'Usually performed in the morning after temple confirmation.',
    requiredInfo: 'Names, nakshatra, family details if applicable, and preferred date.',
    notes: 'Advance booking is recommended for homa offerings.',
  },
  4: {
    duration: 'Temple annadanam schedule',
    availability: 'Based on temple arrangements',
    purpose: 'A sacred food offering made in service of devotees and the temple.',
    benefits: 'Regarded as a noble offering for gratitude, remembrance, and blessings.',
    days: 'Usually arranged on selected days, festivals, and family observances.',
    requiredInfo: 'Devotee name, occasion, preferred date, and contact number.',
    notes: 'Please speak with the committee about arrangements and expected count.',
  },
  5: {
    duration: 'Evening worship',
    availability: 'Subject to temple calendar',
    purpose: 'A devotional worship offering for Nallayani Bhagavathi.',
    benefits: 'Traditionally offered for family wellbeing, protection, and prosperity.',
    days: 'Usually performed during evening worship or selected auspicious days.',
    requiredInfo: 'Devotee name, nakshatra, purpose, and preferred date.',
    notes: 'Temple committee can clarify the exact procedure and timing.',
  },
  6: {
    duration: 'Prasadam preparation time',
    availability: 'Subject to kitchen arrangements',
    purpose: 'A sweet prasadam offering made with devotion and distributed as blessing.',
    benefits: 'Offered for gratitude, fulfilment of prayers, and family auspiciousness.',
    days: 'Usually available on regular pooja days with prior confirmation.',
    requiredInfo: 'Devotee name, quantity if applicable, and preferred date.',
    notes: 'Preparation depends on temple kitchen schedule and festival crowd.',
  },
  7: {
    duration: 'Special homa schedule',
    availability: 'Advance confirmation required',
    purpose: 'A special Ganapathi homa with traditional dravya offerings.',
    benefits: 'Traditionally performed for auspicious beginnings, success, and removal of obstacles.',
    days: 'Usually performed on special days after temple confirmation.',
    requiredInfo: 'Devotee/family names, nakshatra, sankalpam details, and preferred date.',
    notes: 'Please contact the committee in advance for procedure and arrangements.',
  },
};

function buildWhatsAppUrl(offeringName) {
  const message = `🙏 സ്വാമിയേ ശരണം അയ്യപ്പാ

Hello,

I would like to know more about the following temple offering.

Offering Name:
${offeringName}

I would like information regarding

• Booking
• Availability
• Donation Amount
• Procedure

Thank you.`;

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function OfferingIcon({ index }) {
  const icons = [Flame, Flower2, Bell, Sparkles, HeartHandshake, Flower2, Sparkles, Flame];
  const Icon = icons[index % icons.length];
  return <Icon className="h-5 w-5" />;
}

function InfoBlock({ icon: Icon, title, children }) {
  return (
    <div className="rounded-xl border border-[#D8A43A]/35 bg-[#FFFDF7] p-5">
      <div className="mb-2 flex items-center gap-2 font-serif text-sm font-bold text-[#6B1F1F]">
        <Icon className="h-4 w-4 text-[#B87418]" />
        {title}
      </div>
      <p className="font-serif text-sm leading-relaxed text-[#4A332B]/80">{children}</p>
    </div>
  );
}

export default function Offerings() {
  const [selectedOffering, setSelectedOffering] = useState(null);

  const enrichedOfferings = useMemo(
    () =>
      offerings.map((item, index) => ({
        ...item,
        ...offeringDetails[index],
        id: index,
      })),
    []
  );

  return (
    <section id="offerings" className="relative bg-[#FAF7F0] py-20 sm:py-24 lg:py-32 text-[#4A332B] paper-texture">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-16">
        <div className="mb-12 sm:mb-16 lg:mb-20 max-w-3xl">
          <span className="section-index">[5] വഴിപാടുകൾ // Temple Guide</span>
          <h2 className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight text-[#6B1F1F] sm:text-6xl">
            ക്ഷേത്ര വഴിപാടുകൾ
          </h2>
          <p className="mt-2 font-serif text-xl text-[#B87418]">Temple Offerings</p>
          <div className="my-6 h-px w-24 bg-[#D8A43A]" />
          <p className="font-serif text-base leading-relaxed text-[#4A332B]/78">
            Devotees may explore the available offerings of {TEMPLE_NAME_ML} and contact the temple committee through WhatsApp for booking, availability, suggested donation amount, procedure, or any clarification.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {enrichedOfferings.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              onClick={() => setSelectedOffering(item)}
              className="group relative min-h-[280px] sm:min-h-[320px] overflow-hidden rounded-2xl border border-[#D8A43A]/55 bg-[#FFFDF7] p-5 sm:p-7 text-left shadow-temple transition duration-300 hover:-translate-y-1 hover:border-[#B87418] hover:shadow-gold"
            >
              <div className="absolute inset-3 rounded-xl border border-[#D8A43A]/25" />
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full border border-[#D8A43A]/25 bg-[#E8D9B5]/20" />
              <div className="absolute bottom-4 right-5 text-5xl font-serif text-[#D8A43A]/10">ॐ</div>

              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8A43A] bg-[#FAF7F0] text-[#B87418] shadow-sm">
                    <OfferingIcon index={index} />
                  </span>
                  {item.price && (
                    <span className="max-w-[11rem] rounded-full border border-[#D8A43A]/45 bg-[#E8D9B5]/25 px-3 sm:px-4 py-2 text-center font-serif text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#6B1F1F]">
                      Suggested {item.price}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl font-bold leading-tight text-[#6B1F1F]">{item.name}</h3>
                <p className="mt-4 flex-1 font-serif text-sm leading-relaxed text-[#4A332B]/80">{item.desc}</p>

                <div className="mt-6 grid gap-3 border-t border-[#D8A43A]/25 pt-5 font-serif text-xs text-[#4A332B]/68">
                  {item.duration && (
                    <div className="flex items-center gap-2">
                      <Clock3 className="h-3.5 w-3.5 text-[#B87418]" />
                      {item.duration}
                    </div>
                  )}
                  {item.availability && (
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-3.5 w-3.5 text-[#B87418]" />
                      {item.availability}
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedOffering && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#30211C]/70 px-3 py-5 sm:px-4 sm:py-8 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOffering(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="offering-modal-title"
              className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border-4 sm:border-[8px] border-[#6B1F1F] bg-[#FAF7F0] p-4 shadow-2xl sm:p-10"
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 18 }}
              transition={{ duration: 0.22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="absolute inset-3 rounded-xl border-2 border-[#D8A43A] pointer-events-none" />
              <button
                type="button"
                onClick={() => setSelectedOffering(null)}
                className="absolute right-5 top-5 z-20 rounded-full border border-[#D8A43A]/50 bg-[#FFFDF7] p-2 text-[#6B1F1F] transition hover:bg-[#E8D9B5]/40"
                aria-label="Close offering details"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative z-10">
                <div className="mb-6 sm:mb-8 rounded-xl bg-[#6B1F1F] px-4 sm:px-6 py-7 sm:py-8 text-center text-[#FAF7F0] shadow-md">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D8A43A] bg-[#FAF7F0] text-[#B87418]">
                    <OfferingIcon index={selectedOffering.id} />
                  </div>
                  <p className="font-serif text-xs uppercase tracking-[0.28em] text-[#F5C255]">Temple Offering Guide</p>
                  <h3 id="offering-modal-title" className="mt-3 font-serif text-2xl font-bold sm:text-4xl">
                    {selectedOffering.name}
                  </h3>
                </div>

                <p className="mb-6 font-serif text-base leading-relaxed text-[#4A332B]/82">
                  {selectedOffering.desc}
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  <InfoBlock icon={Sparkles} title="Purpose of the Offering">
                    {selectedOffering.purpose}
                  </InfoBlock>
                  <InfoBlock icon={HeartHandshake} title="Benefits">
                    {selectedOffering.benefits}
                  </InfoBlock>
                  <InfoBlock icon={CalendarDays} title="Usually Performed On">
                    {selectedOffering.days}
                  </InfoBlock>
                  <InfoBlock icon={Info} title="Required Information">
                    {selectedOffering.requiredInfo}
                  </InfoBlock>
                  <div className="md:col-span-2">
                    <InfoBlock icon={Bell} title="Important Notes">
                      {selectedOffering.notes}
                    </InfoBlock>
                  </div>
                </div>

                <div className="mt-8 rounded-xl border border-[#D8A43A]/40 bg-[#FFFDF7] p-5 text-center">
                  <a
                    href={buildWhatsAppUrl(selectedOffering.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-[#D8A43A] bg-[#6B1F1F] px-4 sm:px-6 py-4 text-center font-serif text-xs sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-widest text-[#FAF7F0] shadow-md transition hover:-translate-y-0.5 hover:bg-[#4A1414] sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5 text-[#25D366]" />
                    Contact Temple Committee on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
