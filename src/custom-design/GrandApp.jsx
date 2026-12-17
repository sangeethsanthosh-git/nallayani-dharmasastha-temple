import React, { useState, useEffect } from 'react';
import { GrandCelestialProvider } from './context/GrandCelestialContext';
import GrandNavbar from './components/GrandNavbar';
import GrandHero from './components/GrandHero';
import GrandSanctumTour from './components/GrandSanctumTour';
import GrandOfferings from './components/GrandOfferings';
import GrandVazhipaduPage from './components/GrandVazhipaduPage';
import GrandPanchangam from './components/GrandPanchangam';
import GrandChronicle from './components/GrandChronicle';
import GrandSlokas from './components/GrandSlokas';
import GrandGallery from './components/GrandGallery';
import GrandDonation from './components/GrandDonation';
import GrandContact from './components/GrandContact';
import GrandFooter from './components/GrandFooter';
import GrandDarshanPass from './components/GrandDarshanPass';

export default function GrandApp() {
  const [darshanPassOpen, setDarshanPassOpen] = useState(false);
  const [activePage, setActivePage] = useState(() =>
    window.location.hash === '#/vazhipadu' ? 'vazhipadu' : 'home'
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash === '#/vazhipadu' ? 'vazhipadu' : 'home';
      setActivePage(next);
      if (next === 'vazhipadu') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openVazhipaduPage = () => {
    window.location.hash = '#/vazhipadu';
    setActivePage('vazhipadu');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const backToHome = () => {
    window.location.hash = '#grand-offerings';
    setActivePage('home');
  };

  if (activePage === 'vazhipadu') {
    return (
      <GrandCelestialProvider>
        <GrandVazhipaduPage onBack={backToHome} />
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
          <GrandChronicle />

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

