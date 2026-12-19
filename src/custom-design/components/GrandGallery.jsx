import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, Flame, Pause, Play, X } from 'lucide-react';
import { collection, highlights } from './templeMedia';
import './GrandGallery.css';

const number = n => String(n).padStart(2, '0');

function Arrows({ move }) {
  return [-1, 1].map(step => (
    <button key={step} type="button" className="darshan-arrow" onClick={() => move(step)}
      aria-label={step < 0 ? 'മുമ്പത്തേത്' : 'അടുത്തത്'}>
      {step < 0 ? <ChevronLeft /> : <ChevronRight />}
    </button>
  ));
}

function useNavigation(move) {
  const touch = useRef(null);
  return {
    onKeyDown(event) {
      if (event.target.tagName === 'VIDEO') return;
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    },
    onTouchStart({ touches, target }) {
      touch.current = touches.length === 1 && target.tagName !== 'VIDEO' ? touches[0] : null;
    },
    onTouchEnd({ changedTouches }) {
      if (!touch.current) return;
      const dx = changedTouches[0].clientX - touch.current.clientX;
      const dy = changedTouches[0].clientY - touch.current.clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      touch.current = null;
    },
  };
}

function MediaViewer({ items, start, close }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(start);
  const item = items[index];
  const move = step => setIndex(i => (i + step + items.length) % items.length);
  const navigation = useNavigation(move);
  useEffect(() => { dialog.current.showModal(); }, []);
  return (
    <dialog className="darshan-viewer" ref={dialog} aria-label="ചിത്രശാല" onClose={close} {...navigation}>
      <button type="button" className="darshan-arrow darshan-close" aria-label="അടയ്ക്കുക"
        onClick={() => dialog.current.close()}><X /></button>
      {item.video
        ? <video key={item.id} src={item.video} poster={item.image} aria-label={item.title} controls playsInline autoPlay />
        : <img src={item.image} alt={item.title} />}
      <div className="darshan-controls">
        <span aria-live="polite">{item.title} · {index + 1}/{items.length}</span>
        <Arrows move={move} />
      </div>
    </dialog>
  );
}

function MediaGrid({ items, open }) {
  return (
    <div className="temple-grid">
      {items.map(({ id, title, thumb, video }, i) => (
        <button type="button" key={id} onClick={() => open(i)}
          aria-label={title + (video ? ' · വീഡിയോ ' : ' · ചിത്രം ') + (i + 1)}>
          <img className={id === 36 ? "album-deity" : undefined} src={thumb} alt="" loading="lazy" decoding="async" />
          {video && <span><Play size={17} fill="currentColor" /></span>}
          <strong>{title}</strong>
        </button>
      ))}
    </div>
  );
}

const groups = [
  ['എല്ലാം', collection],
  ['ചിത്രങ്ങൾ', collection.filter(item => !item.video)],
  ['വീഡിയോകൾ', collection.filter(item => item.video)],
];

export function GalleryPage({ onBack }) {
  const [group, setGroup] = useState(0);
  const [viewer, setViewer] = useState(null);
  const items = groups[group][1];
  return (
    <main className="temple-album" lang="ml">
      <button className="album-link" type="button" onClick={onBack}><ArrowLeft size={19} /> തിരികെ</button>
      <h1><Flame aria-hidden="true" /> ചിത്രശാല</h1>
      <div className="album-filters" role="group" aria-label="വിഭാഗങ്ങൾ">
        {groups.map(([label, list], i) => (
          <button key={label} type="button" aria-pressed={i === group} onClick={() => setGroup(i)}>
            {label} <span>{list.length}</span>
          </button>
        ))}
      </div>
      <MediaGrid items={items} open={setViewer} />
      {viewer !== null && <MediaViewer items={items} start={viewer} close={() => setViewer(null)} />}
    </main>
  );
}

export default function GrandGallery() {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState(null);
  const section = useRef(null);
  const visible = useInView(section, { amount: 0.15 });
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(!reduced && !navigator.connection?.saveData);
  const [tabVisible, setTabVisible] = useState(!document.hidden);
  useEffect(() => {
    const sync = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);
  const running = playing && visible && tabVisible && viewer === null;
  const count = highlights.length;
  const current = highlights[active];
  const strip = useRef(null);
  const preview = useRef(null);

  useEffect(() => {
    const row = strip.current;
    const button = row.children[active];
    row.scrollTo({
      left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
      behavior: reduced ? 'instant' : 'smooth',
    });
  }, [active, reduced]);

  useEffect(() => {
    const video = preview.current;
    if (!running) return;
    if (video) video.play().catch(() => {});
    const timer = setTimeout(() => setActive(i => (i + 1) % count), video ? 12000 : 6500);
    return () => {
      clearTimeout(timer);
      video?.pause();
    };
  }, [running, active, count]);

  function choose(index) {
    setActive(index);
  }

  function open(index) {
    choose(index);
    setViewer(index);
  }

  const move = step => choose((active + step + count) % count);
  const navigation = useNavigation(move);
  return (
    <section id="grand-gallery" lang="ml" aria-labelledby="gallery-title" data-running={running}>
      <div className="cinema-feature" ref={section} onKeyDown={navigation.onKeyDown}>
        <div className="cinema-stage" onTouchStart={navigation.onTouchStart} onTouchEnd={navigation.onTouchEnd}>
          {highlights.map(({ id, image, title, portrait, video }, i) => (
            Math.min(Math.abs(i - active), count - Math.abs(i - active)) <= 1 &&
            <div key={id} className="cinema-scene" aria-hidden={active !== i} data-portrait={portrait}>
              {video && active === i
                ? <video ref={preview} src={current.preview || video} poster={image} muted playsInline loop preload="none" aria-label={title} />
                : <img src={image} alt={title} loading="lazy" />}
            </div>
          ))}
          <div className="cinema-sparks" aria-hidden="true">
            {Array.from({length: 22}, (_, i) => (
              <i key={i} style={{left: (i * 37 % 100) + '%', animationDelay: -i * 1.37 + 's'}} />
            ))}
          </div>
          <div className="cinema-caption">
            <h2 id="gallery-title"><Flame aria-hidden="true" /> ചിത്രശാല</h2>
            <div key={current.id} className="cinema-title" aria-live={playing ? 'off' : 'polite'}>
              {current.title}
            </div>
            <button type="button" className="cinema-open" onClick={() => open(active)}>
              {current.video ? <><Play size={19} /> വീഡിയോ കാണുക</> : <><Expand size={19} /> വലുതായി കാണുക</>}
            </button>
          </div>
        </div>
        <div className="cinema-dock">
          <div className="cinema-playback">
            <button type="button" className="darshan-arrow" onClick={() => setPlaying(!playing)}
              aria-label={playing ? 'സ്ലൈഡ്ഷോ നിർത്തുക' : 'സ്ലൈഡ്ഷോ തുടങ്ങുക'}>
              {playing ? <Pause size={19} /> : <Play size={19} />}
            </button>
            <span>{number(active + 1)} <b>/</b> {count}</span>
          </div>
          <div className="cinema-arches" ref={strip}>
            {highlights.map(({ id, thumb, title, video }, i) => (
              <button key={id} type="button" aria-label={title} aria-pressed={i === active}
                onClick={() => choose(i)}>
                {video && <Play size={15} fill="currentColor" aria-hidden="true" />}
                <img className={id === 36 ? "album-deity" : undefined} src={thumb} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="darshan-controls"><Arrows move={move} /></div>
        </div>
      </div>
      <div className="album-preview">
        <a className="album-link" href="#/gallery">കൂടുതൽ കാണുക <ArrowRight size={19} /></a>
      </div>
      {viewer !== null && <MediaViewer items={highlights} start={viewer} close={() => setViewer(null)} />}
    </section>
  );
}
