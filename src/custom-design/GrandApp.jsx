import React, { useState, useEffect, useRef } from 'react';
import { GrandCelestialProvider } from './context/GrandCelestialContext';
import GrandNavbar from './components/GrandNavbar';
import GrandHero from './components/GrandHero';
import GrandSanctumTour from './components/GrandSanctumTour';
import GrandOfferings from './components/GrandOfferings';
import GrandVazhipaduPage from './components/GrandVazhipaduPage';
import GrandPanchangam from './components/GrandPanchangam';
import GrandChronicle from './components/GrandChronicle';
import GrandHistoryPage from './components/GrandHistoryPage';
import GrandSlokas from './components/GrandSlokas';
import GrandGallery, { GalleryPage } from './components/GrandGallery';
import GrandDonation from './components/GrandDonation';
import GrandContact from './components/GrandContact';
import GrandFooter from './components/GrandFooter';
import GrandDarshanPass from './components/GrandDarshanPass';

function getPageFromHash() {
  if (window.location.hash === '#/vazhipadu') return 'vazhipadu';
  if (window.location.hash === '#/history') return 'history';
  if (window.location.hash === '#/gallery') return 'gallery';
  return 'home';
}

export default function GrandApp() {
  const [darshanPassOpen, setDarshanPassOpen] = useState(false);
  const [activePage, setActivePage] = useState(getPageFromHash);
  const activePageRef = useRef(activePage);
  const returnTargetRef = useRef(null);

  useEffect(() => {
    activePageRef.current = activePage;
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const prev = activePageRef.current;
      const next = getPageFromHash();
      if (next === 'home' && !returnTargetRef.current) {
        if (prev === 'vazhipadu') returnTargetRef.current = 'grand-offerings';
        else if (prev === 'gallery') returnTargetRef.current = 'grand-gallery';
        else if (prev === 'history') returnTargetRef.current = 'grand-history';
      }
      setActivePage(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (activePage !== 'home' || !returnTargetRef.current) return;
    const targetId = returnTargetRef.current;
    returnTargetRef.current = null;
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const header = document.querySelector('header.fixed');
        const offset = header ? header.offsetHeight : 0;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      }
    });
  }, [activePage]);

  const openVazhipaduPage = () => {
    returnTargetRef.current = 'grand-offerings';
    window.location.hash = '#/vazhipadu';
    setActivePage('vazhipadu');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openHistoryPage = () => {
    returnTargetRef.current = 'grand-history';
    window.location.hash = '#/history';
    setActivePage('history');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const backToHome = (sectionId) => {
    returnTargetRef.current = sectionId;
    window.location.hash = `#${sectionId}`;
    setActivePage('home');
  };

  if (activePage === 'vazhipadu') {
    return (
      <GrandCelestialProvider>
        <GrandVazhipaduPage onBack={() => backToHome('grand-offerings')} />
      </GrandCelestialProvider>
    );
  }

  if (activePage === 'gallery') {
    return <GalleryPage onBack={() => backToHome('grand-gallery')} />;
  }

  if (activePage === 'history') {
    return (
      <GrandCelestialProvider>
        <GrandHistoryPage onBack={() => backToHome('grand-history')} />
      </GrandCelestialProvider>
    );
  }

  return (
    <GrandCelestialProvider>
      <div className="min-h-screen bg-[#FAF7F0] text-[#4A332B] font-malayalam antialiased selection:bg-[#F5C255]/30 selection:text-[#6B1F1F]">
        
        {/* Luxury Top Navigation */}
        <GrandNavbar onBookDarshan={() => setDarshanPassOpen(true)} />

        {/* Master Content Flow */}
        <main>
          {/* 1. Cinematic Celestial Western Ghats Hero */}
          <GrandHero onBookDarshan={() => setDarshanPassOpen(true)} />

          {/* 2. Drone View & Sanctum Architecture */}
          <GrandSanctumTour />

          {/* 3. Historical Chronicles & Temple Origin */}
          <GrandChronicle onReadMore={openHistoryPage} />

          {/* 4. Lord Ayyappa Devotional Showcase */}
          <GrandSlokas />

          {/* 5. Astronomical Panchangam Observatory */}
          <GrandPanchangam />

          {/* 6. Sacred Offerings Ledger */}
          <GrandOfferings onViewMore={openVazhipaduPage} />

          {/* 7. Devotional Photo & Sanctum Gallery */}
          <GrandGallery />

          {/* 8. Peaceful Donation Sanctuary */}
          <GrandDonation />

          {/* 9. Route Navigator */}
          <GrandContact />
        </main>

        {/* Regal Footer */}
        <GrandFooter />

        {/* Digital Darshan E-Pass Booking Modal */}
        <GrandDarshanPass
          isOpen={darshanPassOpen}
          onClose={() => setDarshanPassOpen(false)}
        />

      </div>
    </GrandCelestialProvider>
  );
}

