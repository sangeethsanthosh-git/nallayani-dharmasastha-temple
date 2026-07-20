import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Heart } from 'lucide-react';
import { templeInfo } from '../data/templeData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('മലയാളം');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "മുഖ്യപൂജ", href: "#home" },
    { name: "ചരിത്രം", href: "#history" },
    { name: "വാസ്തുശില്പം", href: "#architecture" },
    { name: "പൂജകൾ", href: "#timings" },
    { name: "വഴിപാടുകൾ", href: "#offerings" },
    { name: "ശ്ലോകങ്ങൾ", href: "#slokas" },
    { name: "കലണ്ടർ", href: "#calendar" },
    { name: "ചിത്രശാല", href: "#gallery" },
    { name: "സംഭാവന", href: "#donation" },
    { name: "ബന്ധപ്പെടുക", href: "#contact" }
  ];

  const toggleLanguage = () => {
    setLang(prev => prev === 'മലയാളം' ? 'English' : 'മലയാളം');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#D8A43A]/40 py-3.5 shadow-sm' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        
        {/* Temple Logo & Name */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-[#6B1F1F] border border-[#D8A43A] flex items-center justify-center text-[#D8A43A] font-serif font-bold text-sm shadow-sm group-hover:rotate-12 transition-transform">
            ॐ
          </div>
          <span className="max-w-[54vw] truncate text-base sm:max-w-[28rem] sm:text-lg font-serif font-bold text-[#4A332B] tracking-wide">
            {templeInfo.name}
          </span>
        </a>

        {/* Centered Navigation Items */}
        <nav className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-serif font-medium tracking-widest text-[#4A332B] hover:text-[#D8A43A] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#D8A43A] hover:after:w-full after:transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right side: Language switch and menu button */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="hidden sm:flex items-center gap-1.5 text-xs font-serif text-[#4A332B] border border-[#D8A43A]/50 px-3 py-1.5 rounded-full hover:bg-[#D8A43A]/10 transition-colors"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-[#D8A43A]" />
            <span>{lang}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-[#4A332B] hover:bg-[#D8A43A]/10 transition-colors"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-[#FAF7F0] border-b border-[#D8A43A]/40 shadow-2xl py-8 px-8 transition-all animate-fadeIn">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-serif font-semibold text-[#4A332B] hover:text-[#D8A43A] border-b border-[#E8D9B5]/60 pb-3"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-xs font-serif text-[#4A332B] border border-[#D8A43A] px-4 py-2 rounded-full"
              >
                <Globe className="w-4 h-4 text-[#D8A43A]" />
                <span>{lang}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
