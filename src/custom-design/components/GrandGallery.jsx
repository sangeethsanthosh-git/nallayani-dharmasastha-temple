import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Flame, Pause, Play, X } from 'lucide-react';
import deity from '../../assets/ayyappa-deity.webp';
import temple from '../../assets/temple-blueprint.webp';
import mural from '../../assets/temple-mural.webp';
import dawn from '../../assets/western-ghats-day.webp';
import dusk from '../../assets/western-ghats-night.webp';
import './GrandGallery.css';

const pictures = [
  [dusk, 'സന്ധ്യാദീപം', 'സന്ധ്യയിൽ തിരിതെളിഞ്ഞ ദീപസ്തംഭവും ക്ഷേത്രവും', '37%'],
  [deity, 'ശ്രീ ധർമ്മശാസ്താവ്', 'ശ്രീ ധർമ്മശാസ്താവിന്റെ തിരുസ്വരൂപം', 'center 15%'],
  [temple, 'ക്ഷേത്രവാസ്തു', 'ക്ഷേത്രസമുച്ചയത്തിന്റെ ആകാശദൃശ്യം', 'center'],
  [mural, 'ചുമർചിത്രകല', 'സുവർണവർണത്തിലുള്ള ചുമർചിത്രം', 'center'],
  [dawn, 'പ്രഭാതശോഭ', 'പ്രഭാതവെളിച്ചത്തിൽ മലനിരകൾക്കു മുന്നിലെ ക്ഷേത്രം', '30%'],
];
const count = pictures.length;
const number = n => String(n).padStart(2, '0');

export default function GrandGallery() {
  const [active, setActive] = useState(0);
  const viewer = useRef(null);
  const touch = useRef(null);
  const [image, title, description] = pictures[active];
  const section = useRef(null);
  const visible = useInView(section, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(!reduced);
  const running = playing && visible;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setActive(i => (i + 1) % count), 8500);
    return () => clearInterval(timer);
  }, [running]);

  function choose(index) {
    setPlaying(false);
    setActive(index);
  }

  const move = step => choose((active + step + count) % count);

  function handleKey(event) {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  const swipe = {
    onTouchStart({ touches }) {
      touch.current = touches.length === 1 ? touches[0] : null;
    },
    onTouchEnd({ changedTouches }) {
      if (!touch.current) return;
      const dx = changedTouches[0].clientX - touch.current.clientX;
      const dy = changedTouches[0].clientY - touch.current.clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      touch.current = null;
    },
  };

  const arrow = step => (
    <button type="button" className="darshan-arrow" onClick={() => move(step)}
      aria-label={step < 0 ? 'മുമ്പത്തെ ചിത്രം' : 'അടുത്ത ചിത്രം'}>
      {step < 0 ? <ChevronLeft /> : <ChevronRight />}
    </button>
  );

  return (
    <section id="grand-gallery" ref={section} lang="ml" aria-labelledby="gallery-title"
      onKeyDown={handleKey} data-running={running}>
      <div className="cinema-stage" {...swipe}>
        {pictures.map(([src, , alt, position], i) => (
          <div key={src} className="cinema-scene" aria-hidden={active !== i}
            data-portrait={src === deity || src === mural}>
            <img src={src} alt={alt} loading="lazy" style={{ objectPosition: position }} />
          </div>
        ))}
        <div className="cinema-sparks" aria-hidden="true">
          {Array.from({length: 22}, (_, i) => (
            <i key={i} style={{left: (i * 37 % 100) + '%', animationDelay: -i * 1.37 + 's'}} />
          ))}
        </div>
        <div className="cinema-caption">
          <h2 id="gallery-title"><Flame aria-hidden="true" /> ചിത്രശാല</h2>
          <div key={image} className="cinema-title" aria-live={playing ? 'off' : 'polite'}>
            {title}
          </div>
          <button type="button" className="cinema-open" onClick={() => {
            setPlaying(false);
            viewer.current.showModal();
          }}>
            <Expand size={19} /> വലുതായി കാണുക
          </button>
        </div>
      </div>
      <div className="cinema-dock">
        <div className="cinema-playback">
          <button type="button" className="darshan-arrow" onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'സ്ലൈഡ്ഷോ നിർത്തുക' : 'സ്ലൈഡ്ഷോ തുടങ്ങുക'}>
            {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
          </button>
          <span>{number(active + 1)} <b>/</b> {number(count)}</span>
        </div>
        <div className="cinema-arches">
          {pictures.map(([src, caption, , position], i) => (
            <button key={src} type="button" aria-label={caption} aria-pressed={i === active}
              onClick={() => choose(i)}>
              <img src={src} alt="" loading="lazy" style={{objectPosition: position}} />
            </button>
          ))}
        </div>
        <div className="darshan-controls">{arrow(-1)}{arrow(1)}</div>
      </div>
      <dialog className="darshan-viewer" ref={viewer} aria-label="ചിത്രശാല" {...swipe}>
        <button type="button" className="darshan-arrow darshan-close" aria-label="അടയ്ക്കുക"
          onClick={() => viewer.current.close()}><X /></button>
        <img src={image} alt={description} />
        <div className="darshan-controls">
          {arrow(-1)}
          <span aria-live="polite">{title} · {active + 1}/{count}</span>
          {arrow(1)}
        </div>
      </dialog>
    </section>
  );
}
