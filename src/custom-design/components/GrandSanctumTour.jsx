import React, { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import tour from '../../assets/temple/temple-tour.mp4';
import pooja from '../../assets/temple/pooja.mp4';
import tourPoster from '../../assets/tour-poster.webp';
import mobileTour from '../../assets/tour-mobile.mp4';
import poojaPoster from '../../assets/temple/pooja.webp';

const clips = [
  { title: 'ആകാശദൃശ്യം', src: tour, poster: tourPoster },
  { title: 'പൂജാദൃശ്യങ്ങൾ', src: pooja, poster: poojaPoster },
];

export default function GrandSanctumTour() {
  const [clip, setClip] = useState(clips[0]);
  const [compact] = useState(() => window.matchMedia('(max-width: 768px)').matches ||
    navigator.connection?.saveData || ['slow-2g', '2g', '3g'].includes(navigator.connection?.effectiveType));
  const [near, setNear] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prepare = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        prepare.disconnect();
      }
    }, { rootMargin: '160px' });
    prepare.observe(video);
    const autoplay = !navigator.connection?.saveData &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let inView = false;
    let resume = autoplay;
    const sync = () => {
      if (!inView || document.hidden) {
        if (!video.paused) {
          resume = true;
          video.pause();
        }
      } else if (resume) {
        resume = false;
        video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.2;
      sync();
    }, { threshold: 0.2 });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    return () => {
      prepare.disconnect();
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [clip]);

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
            ക്ഷേത്രദർശനം
          </h2>
          <div className="w-24 h-px bg-[#D8A43A]/80 mx-auto mt-5" />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-5" role="group" aria-label="ക്ഷേത്ര വീഡിയോകൾ">
          {clips.map(item => (
            <button type="button" key={item.src} aria-pressed={clip === item}
              onClick={() => setClip(item)}
              className="rounded-full border border-[#D8A43A]/60 min-h-11 px-4 py-2 text-sm font-bold text-[#FAF7F0] aria-pressed:bg-[#F5C255] aria-pressed:text-[#30130e]">
              {item.title}
            </button>
          ))}
        </div>
        <div className="flex justify-center bg-[#120705] rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.75)] border-2 border-[#D8A43A]/50 overflow-hidden">
          <video
            ref={videoRef}
            key={clip.src}
            aria-label={clip.title}
            src={compact && clip.src === tour ? mobileTour : clip.src}
            poster={near ? clip.poster : undefined}
            preload="none"
            controls
            muted
            loop
            playsInline
            className="w-full aspect-video object-contain block"
          />
        </div>

      </div>
    </section>
  );
}
