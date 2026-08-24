import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Clock, QrCode } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';
import { useGrandCelestial } from '../context/GrandCelestialContext';

const NAV_ITEMS = [
  { name: 'ഹോം', href: '#grand-home' },
  { name: 'വാസ്തുവിദ്യ', href: '#grand-sanctum' },
  { name: 'വഴിപാടുകൾ', href: '#grand-offerings' },
  { name: 'പഞ്ചാംഗം', href: '#grand-panchangam' },
  { name: 'ചരിത്രം', href: '#grand-history' },
  { name: 'ശ്ലോകങ്ങൾ', href: '#grand-slokas' },
  { name: 'ചിത്രശാല', href: '#grand-gallery' },
  { name: 'ബന്ധപ്പെടുക', href: '#grand-contact' },
];

export default function GrandNavbar({ onBookDarshan }) {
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
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 overflow-hidden">
        
        {/* Brand Crest */}
        <a href="#grand-home" className="flex min-w-0 max-w-[34rem] items-center gap-2.5 group outline-none shrink-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#F5C255] to-[#B87418] p-0.5 shadow-[0_0_15px_rgba(245,194,85,0.4)] transition-transform duration-300 group-hover:scale-105 shrink-0">
            <div className="w-full h-full rounded-full bg-[#3D1414] flex items-center justify-center text-[#F5C255] font-serif font-bold text-sm sm:text-base border border-[#F5C255]/40">
              ॐ
            </div>
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-serif font-bold text-sm sm:text-base text-[#FAF7F0] tracking-wide group-hover:text-[#F5C255] transition-colors leading-tight">
              {GRAND_TEMPLE_INFO.nameMl}
            </span>
            <span className="hidden truncate font-serif text-[11px] text-[#D8A43A] opacity-90 sm:block leading-tight">
              {GRAND_TEMPLE_INFO.subtitleMl}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className="group min-w-0 py-1 transition-colors relative"
              >
                <span
                  className={`block max-w-[7.4rem] truncate font-serif text-xs 2xl:max-w-none 2xl:text-sm font-bold transition-colors whitespace-nowrap ${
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

        {/* Action Header Items */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Live Temple Clock */}
          <div className="hidden lg:flex items-center gap-1.5 bg-black/40 border border-[#D8A43A]/30 rounded-full px-2.5 py-1 backdrop-blur-md">
            <Clock className="w-3.5 h-3.5 text-[#F5C255] animate-pulse" />
            <span className="font-mono text-xs text-[#FAF7F0] font-medium tracking-wide">
              {formattedLiveClock}
            </span>
          </div>

          {/* Book Darshan Action */}
          <button
            onClick={onBookDarshan}
            className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-[#8B2E2E] to-[#6B1F1F] hover:from-[#6B1F1F] hover:to-[#4A1414] text-[#FAF7F0] border border-[#F5C255]/70 px-3.5 py-1.5 rounded-full font-serif text-xs font-bold shadow-md transition-all duration-300 hover:scale-105 active:scale-95 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F5C255]" />
            <span>ദർശനം</span>
          </button>

          {/* Direct QR Donation Button */}
          <a
            href="#grand-donation"
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#D8A43A] to-[#B87418] text-[#24120C] font-serif font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md transition-transform hover:scale-105 active:scale-95 shrink-0"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>സംഭാവന QR</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-full bg-[#3D1414]/80 border border-[#D8A43A]/40 text-[#F5C255] transition-colors"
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
            className="xl:hidden bg-[#1E0E08]/98 border-b border-[#D8A43A]/40 backdrop-blur-2xl px-6 py-5 overflow-hidden shadow-2xl max-h-[85vh] overflow-y-auto"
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
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookDarshan();
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8B2E2E] to-[#6B1F1F] text-[#FAF7F0] border border-[#F5C255] font-serif font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-[#F5C255]" />
                  ദർശനം ബുക്ക് ചെയ്യുക
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
