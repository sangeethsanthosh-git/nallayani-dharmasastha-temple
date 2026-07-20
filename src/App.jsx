import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TodaysInfo from './components/TodaysInfo';
import History from './components/History';
//import Architecture from './components/Architecture';
import Timings from './components/Timings';
import Offerings from './components/Offerings';
import Slokas from './components/Slokas';
import Calendar from './components/Calendar';
import Gallery from './components/Gallery';
import Donation from './components/Donation';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#4A332B] font-malayalam antialiased selection:bg-[#F0AB1D]/30 selection:text-[#6B1F1F]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <TodaysInfo />
        <History />
        <Timings />
        <Offerings />
        <Slokas />
        <Calendar />
        <Gallery />
        <Donation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
