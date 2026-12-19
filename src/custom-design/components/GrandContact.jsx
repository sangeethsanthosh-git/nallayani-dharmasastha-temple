import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const TempleMap = lazy(() => import('./TempleMap'));

export default function GrandContact() {
  const section = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '900px' });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  const placeholder = <div aria-hidden="true" style={{ height: 'clamp(min(22.5rem, 90vw), 37vw, 75svh)' }} />;
  return (
    <section ref={section} id="grand-contact" className="relative w-full bg-[#26534a] border-y-4 border-[#D8A43A]/40">
      {near ? <Suspense fallback={placeholder}><TempleMap /></Suspense> : placeholder}
    </section>
  );
}
