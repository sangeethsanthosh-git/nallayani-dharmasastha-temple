import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Clock, QrCode } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';
import { useGrandCelestial } from '../context/GrandCelestialContext';

const NAV_ITEMS = [
  { name: 'ഹോം', href: '#grand-home' },
  { name: 'വാസ്തുവിദ്യ', href: '#grand-sanctum' },
  { name: 'ചരിത്രം', href: '#grand-history' },
  { name: 'പഞ്ചാംഗം', href: '#grand-panchangam' },
  { name: 'വഴിപാടുകൾ', href: '#grand-offerings' },
  { name: 'ചിത്രശാല', href: '#grand-gallery' },
  { name: 'ബന്ധപ്പെടുക', href: '#grand-contact' },
];

export default function GrandNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('grand-home');
  const { effectiveDate } = useGrandCelestial();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_ITEMS.map((item) => item.href.slice(1));
      const scrollPos = window.scrollY + 250;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(s);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const formattedLiveClock = new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).format(effectiveDate);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 font-malayalam ${
        scrolled
          ? 'bg-[#180e0a]/95 backdrop-blur-xl border-b border-[#D8A43A]/40 shadow-2xl py-2.5'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-3 sm:py-4'
      }`}
    >
      <div className="w-full max-w-[107.5rem] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        
        {/* Brand Crest */}
        <a href="#grand-home" className="flex min-w-0 items-center gap-2 sm:gap-2.5 group outline-none shrink">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#F5C255] to-[#B87418] p-0.5 shadow-[0_0_15px_rgba(245,194,85,0.4)] transition-transform duration-300 group-hover:scale-105 shrink-0">
            <div className="w-full h-full rounded-full bg-[#3D1414] flex items-center justify-center text-[#F5C255] font-serif font-bold text-sm sm:text-base border border-[#F5C255]/40">
              ॐ
            </div>
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="font-serif font-bold text-[12px] sm:text-sm xl:text-base text-[#FAF7F0] tracking-wide group-hover:text-[#F5C255] transition-colors leading-snug xl:leading-tight xl:whitespace-nowrap">
              നല്ലായണി ശ്രീ <br className="sm:hidden" />
              ധർമ്മശാസ്താ ക്ഷേത്രം
            </span>
            <span className="hidden font-serif text-[0.6875rem] text-[#D8A43A] opacity-90 2xl:block leading-tight whitespace-nowrap">
              {GRAND_TEMPLE_INFO.subtitleMl}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden flex-1 items-center justify-center gap-3.5 min-[1360px]:flex 2xl:gap-5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className="group shrink-0 py-1 transition-colors relative"
              >
                <span
                  className={`block font-serif text-xs 2xl:text-sm font-bold transition-colors whitespace-nowrap ${
                    isActive ? 'text-[#F5C255]' : 'text-[#FAF7F0]/85 hover:text-[#F5C255]'
                  }`}
                >
                  {item.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#F5C255] to-transparent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Header Items: Live Clock + QR Donation */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Live Temple Clock */}
          <div className="hidden md:flex items-center gap-1.5 bg-black/40 border border-[#D8A43A]/30 rounded-full px-3 py-1.5 backdrop-blur-md">
            <Clock className="w-3.5 h-3.5 text-[#F5C255] animate-pulse" />
            <span className="font-mono text-xs text-[#FAF7F0] font-medium tracking-wide whitespace-nowrap">
              {formattedLiveClock}
            </span>
          </div>

          {/* Direct QR Donation Button */}
          <a
            href="#grand-donation"
            className="inline-flex items-center justify-center max-[419px]:size-11 max-[419px]:px-0 gap-1.5 bg-gradient-to-r from-[#D8A43A] to-[#B87418] text-[#24120C] font-serif font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md transition-transform hover:scale-105 active:scale-95 shrink-0 whitespace-nowrap"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span className="max-[419px]:sr-only">സംഭാവന QR</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[1360px]:hidden p-2 rounded-full bg-[#3D1414]/80 border border-[#D8A43A]/40 text-[#F5C255] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Slide-down Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="min-[1360px]:hidden bg-[#1E0E08]/98 border-b border-[#D8A43A]/40 backdrop-blur-2xl px-6 py-5 overflow-hidden shadow-2xl max-h-[calc(100dvh-6rem)] overflow-y-auto"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 border-b border-[#D8A43A]/15 text-[#FAF7F0] hover:text-[#F5C255] font-serif font-bold text-sm sm:text-base transition-colors"
                >
                  {item.name}
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="#grand-donation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D8A43A] to-[#B87418] text-[#24120C] font-serif font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <QrCode className="w-4 h-4" />
                  സംഭാവന QR
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
