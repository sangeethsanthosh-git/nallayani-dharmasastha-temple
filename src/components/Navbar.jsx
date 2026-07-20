import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { templeInfo } from '../data/templeData';

const navLinks = [
  { name: 'മുഖപൂജ', href: '#home' },
  { name: 'ചരിത്രം', href: '#history' },
  { name: 'വാസ്തുശില്പം', href: '#architecture' },
  { name: 'പൂജകൾ', href: '#timings' },
  { name: 'വഴിപാടുകൾ', href: '#offerings' },
  { name: 'ശ്ലോകങ്ങൾ', href: '#slokas' },
  { name: 'കലണ്ടർ', href: '#calendar' },
  { name: 'ചിത്രശാല', href: '#gallery' },
  { name: 'ബന്ധപ്പെടുക', href: '#contact' },
];

const menuVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      duration: 0.36,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.045,
      delayChildren: 0.08,
    },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.28 } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`heritage-navbar fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'heritage-navbar-scrolled' : ''
      }`}
    >
      <div className="heritage-navbar-container">
        <a href="#home" className="heritage-brand group" aria-label={`${templeInfo.name} home`}>
          <span className="heritage-logo" aria-hidden="true">
            ഓം
          </span>
          <span className="heritage-brand-name">{templeInfo.name}</span>
        </a>

        <nav className="heritage-desktop-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="heritage-nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="heritage-actions">
          <a href="#donation" className="heritage-donate-button">
            <Heart className="h-4 w-4 text-[#F5C255]" />
            <span>സംഭാവന</span>
          </a>

          <button
            type="button"
            className="heritage-menu-button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="heritage-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
          >
            <motion.nav
              id="mobile-navigation"
              className="heritage-mobile-menu"
              aria-label="Mobile navigation"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="heritage-logo" aria-hidden="true">
                  ഓം
                </span>
                <button
                  type="button"
                  className="heritage-menu-button"
                  aria-label="Close navigation menu"
                  onClick={closeMenu}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="heritage-mobile-link"
                    variants={itemVariants}
                    onClick={closeMenu}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.a
                  href="#donation"
                  className="heritage-mobile-donate"
                  variants={itemVariants}
                  onClick={closeMenu}
                >
                  <Heart className="h-5 w-5 text-[#F5C255]" />
                  സംഭാവന ചെയ്യുക
                </motion.a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
