import React, { useEffect, useRef } from 'react';
import { Compass } from 'lucide-react';
import droneVideo from '../../assets/temple-drone-opt.mp4';
import posterImg from '../../assets/western-ghats-day.webp';

export default function GrandSanctumTour() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="grand-sanctum"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#2A100D] via-[#3D1612] to-[#240D0A] text-[#FAF7F0] border-y border-[#D8A43A]/35 font-malayalam overflow-hidden"
    >
      {/* Subtle Ambient Gold Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,194,85,0.10)_0%,transparent_70%)]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-[#6B1F1F] text-[#F5C255] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-3 border border-[#D8A43A]">
            <Compass className="w-3.5 h-3.5 text-[#F5C255]" />
            വാസ്തുവിദ്യ & ക്ഷേത്ര സമുച്ചയം
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#F5C255] tracking-tight">
            ക്ഷേത്ര വാസ്തുവിദ്യാ ദർശനം
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]/80 mx-auto mt-5" />
        </div>

        {/* Full-Width Video Frame (plays only when scrolled into view) */}
        <div className="bg-[#120705] rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.75)] border-2 border-[#D8A43A]/50 overflow-hidden">
          <video
            ref={videoRef}
            src={droneVideo}
            poster={posterImg}
            preload="metadata"
            controls
            muted
            loop
            playsInline
            className="w-full aspect-video object-cover block"
          />
        </div>

      </div>
    </section>
  );
}
