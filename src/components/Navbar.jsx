import React, { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, X } from 'lucide-react';
import { NAV_LINKS, TEMPLE_NAME_SHORT_ML, TEMPLE_SUBTITLE_ML, TEMPLE_NAME_EN } from '../config/templeConfig';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Handle scroll event for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle intersection observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let currentSection = '';
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            currentSection = entry.target.id;
          }
        });
        
        if (currentSection) {
            setActiveSection(currentSection);
        }
      },
      { rootMargin: '-20% 0px -79% 0px' }
    );

    const sections = NAV_LINKS.map(link => link.href.replace('#', ''))
                              .map(id => document.getElementById(id))
                              .filter(Boolean);

    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Handle body scroll lock for mobile menu
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const scrollToSection = (href) => {
    setIsMobileMenuOpen(false);
    
    if (href === '#' || href === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleDonate = () => {
    scrollToSection('#donate');
  };

  return (
    <>
      <nav className={`heritage-navbar z-50 fixed top-0 w-full transition-all duration-300 ${isScrolled ? 'heritage-navbar-scrolled bg-cream/90 backdrop-blur-md shadow-md py-2 border-b border-templegold/20' : 'bg-transparent py-4'}`}>
        <div className="heritage-navbar-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo and Brand */}
          <div className="heritage-brand flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('#hero')}>
            <div className="heritage-logo flex items-center justify-center bg-templegold/20 rounded-full w-10 h-10 border border-templegold shadow-inner flex-shrink-0">
              <span className="text-xl font-bold text-templemaroon">ॐ</span>
            </div>
            <div className="heritage-brand-name">
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-bold text-templemaroon font-malayalam leading-tight">{TEMPLE_NAME_SHORT_ML}</span>
                <span className="text-sm md:text-base text-templebrown font-malayalam leading-tight">{TEMPLE_SUBTITLE_ML}</span>
                <span className="text-[10px] md:text-xs text-templebrown opacity-80 mt-0.5 tracking-wider font-semibold uppercase">{TEMPLE_NAME_EN}</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="heritage-desktop-nav hidden lg:flex items-center space-x-6 xl:space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`heritage-nav-link group relative flex flex-col items-center justify-center transition-colors duration-300 ${isActive ? 'text-templemaroon' : 'text-templebrown hover:text-templemaroon'}`}
                >
                  <span className="text-base font-malayalam font-medium">{link.ml}</span>
                  <span className="text-[10px] tracking-wider uppercase opacity-70 group-hover:opacity-100 font-semibold">{link.en}</span>
                  
                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-templegold"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {/* Hover indicator for non-active links */}
                  {!isActive && (
                    <div className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-templegold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="heritage-actions hidden lg:flex items-center">
            <button onClick={handleDonate} className="heritage-donate-button flex items-center gap-2 bg-templemaroon text-cream px-6 py-2 rounded-full font-medium hover:bg-templemaroon/90 transition-all duration-300 border border-templegold shadow-sm hover:shadow-md transform hover:-translate-y-0.5">
              <Heart size={18} className="text-templegold fill-current" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-sm font-malayalam font-bold mb-0.5">സംഭാവന</span>
                <span className="text-[9px] uppercase tracking-widest text-templegold">Donate</span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <button onClick={handleDonate} className="flex lg:hidden items-center justify-center bg-templemaroon text-cream w-9 h-9 rounded-full border border-templegold shadow-sm">
              <Heart size={16} className="text-templegold fill-current" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="heritage-menu-button text-templebrown hover:text-templemaroon p-1 bg-cream/50 rounded-md backdrop-blur-sm"
              aria-label="Open Menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="heritage-menu-backdrop fixed inset-0 bg-templebrown/60 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="heritage-mobile-menu fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-cream z-[60] lg:hidden flex flex-col shadow-2xl border-l border-templegold/30 overflow-y-auto"
            >
              <div className="flex justify-between items-center p-5 border-b border-templegold/20">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-templegold/20 flex items-center justify-center border border-templegold text-templemaroon font-bold text-sm">ॐ</div>
                    <span className="font-malayalam text-lg font-bold text-templemaroon">{TEMPLE_NAME_SHORT_ML}</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-templebrown hover:text-templemaroon rounded-full bg-templegold/10 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 py-8 px-6 flex flex-col space-y-6">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href.replace('#', '');
                  return (
                    <button
                      key={link.href}
                      onClick={() => scrollToSection(link.href)}
                      className={`heritage-mobile-link group flex flex-col items-start w-full text-left py-2 border-b border-templebrown/10 transition-colors ${isActive ? 'text-templemaroon border-b-templemaroon' : 'text-templebrown hover:text-templemaroon'}`}
                    >
                      <span className="text-xl font-malayalam mb-1 font-medium group-hover:translate-x-2 transition-transform">{link.ml}</span>
                      <span className="text-xs uppercase tracking-widest opacity-70 font-semibold group-hover:translate-x-2 transition-transform">{link.en}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 border-t border-templegold/20 pb-10">
                <button 
                  onClick={handleDonate}
                  className="heritage-mobile-donate w-full flex items-center justify-center gap-3 bg-templemaroon text-cream py-4 rounded-xl border border-templegold shadow-md active:scale-95 transition-transform"
                >
                  <Heart size={20} className="text-templegold fill-current" />
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-malayalam font-bold leading-none">സംഭാവന</span>
                    <span className="text-xs uppercase tracking-widest text-templegold mt-1">Donate Now</span>
                  </div>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
