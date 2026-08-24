import React, { useState } from 'react';
import { GrandCelestialProvider } from './context/GrandCelestialContext';
import GrandNavbar from './components/GrandNavbar';
import GrandHero from './components/GrandHero';
import GrandSanctumTour from './components/GrandSanctumTour';
import GrandOfferings from './components/GrandOfferings';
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

  return (
    <GrandCelestialProvider>
      <div className="min-h-screen bg-[#FAF7F0] text-[#4A332B] font-malayalam antialiased selection:bg-[#F5C255]/30 selection:text-[#6B1F1F]">
        
        {/* Luxury Top Navigation */}
        <GrandNavbar onBookDarshan={() => setDarshanPassOpen(true)} />

        {/* Master Content Flow */}
        <main>
          {/* 1. Cinematic Celestial Western Ghats Hero */}
          <GrandHero onBookDarshan={() => setDarshanPassOpen(true)} />

          {/* 2. Interactive Sanctum Sanctorum & Architectural Blueprint Tour */}
          <GrandSanctumTour />

          {/* 3. Sacred Offerings Boutique */}
          <GrandOfferings />

          {/* 4. Astronomical Panchangam Observatory */}
          <GrandPanchangam />

          {/* 5. Historical Chronicles & Temple Origin */}
          <GrandChronicle />

          {/* 6. Sacred Slokas & Mantras Sanctuary */}
          <GrandSlokas />

          {/* 7. Devotional Photo & Sanctum Gallery */}
          <GrandGallery />

          {/* 8. Peaceful Donation Sanctuary & Certificate Generator */}
          <GrandDonation />

          {/* 9. Route Navigator & Temple Office Contact */}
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

