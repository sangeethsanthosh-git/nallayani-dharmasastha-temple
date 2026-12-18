import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Sun, Moon, Sparkles } from 'lucide-react';
import { Kollavarsham } from 'kollavarsham';
import { GRAND_TEMPLE_INFO as temple } from '../data/grandTempleData';
import { daylightPeriods, longitudes, panchangaAt, stars } from '../data/panchanga';
import './GrandPanchangam.css';

const { lat, lng } = temple.coordinates;
const calendar = new Kollavarsham({ system: 'SuryaSiddhanta', latitude: lat, longitude: lng });
const dayMs = 86400000;
const ist = 19800000;
const format = options => new Intl.DateTimeFormat('ml-IN', { timeZone: 'Asia/Kolkata', ...options });
const dateFormat = format({ dateStyle: 'long' });
const weekday = format({ weekday: 'long' });
const clock = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true });
const step = 360 / stars.length;
const number = n => String(n).padStart(2, '0');

function orbit(angle, radius) {
  const radians = angle * Math.PI / 180;
  return { left: (50 + Math.sin(radians) * radius) + '%', top: (50 - Math.cos(radians) * radius) + '%' };
}

function StarWheel({ date, current, sky }) {
  const [picked, setPicked] = useState(null);
  const selected = picked ?? current;
  return (
    <div className="nakshatra">
      <div className="nak-wheel" role="group" aria-label="നക്ഷത്രചക്രം">
        <svg viewBox="-200 -200 400 400" aria-hidden="true" className="nak-gold">
          {[85,90,124,146,150,192,197].map(r => <circle key={r} r={r} />)}
          <circle r="140" strokeDasharray="1 4" />
          {stars.map((star,i) => (
            <g key={star} transform={'rotate(' + i * step + ')'}>
              <path d="M0 -90Q-18-103 0-123Q18-103 0-90Z" fill="#eabd6612" />
              <path d="M0-96V-114M-3-108L0-114L3-108" />
              <path transform={'rotate(' + step/2 + ')'} d="M0-150V-192M0-91L-3-103L0-111L3-103Z" />
            </g>
          ))}
        </svg>
        {stars.map((star,i) => (
          <button key={star} type="button" style={orbit(i*step,42.75)}
            title={star} aria-label={star} aria-current={current === i} aria-pressed={selected === i}
            onClick={() => setPicked(i)}>{number(i+1)}</button>
        ))}
        <Sun className="nak-sun" style={orbit(sky.sun-step/2,33.2)} aria-label="സൂര്യൻ" />
        <Moon className="nak-moon" style={orbit(sky.moon-step/2,27)} aria-label="ചന്ദ്രൻ" />
        <div className="nak-center">
          <small>കൊല്ലവർഷം {date.year}</small>
          <strong>{date.date}</strong>
          <span>{date.mlMasaName}</span>
        </div>
      </div>
      <div className="nak-picker">
        <label htmlFor="nak-select">നക്ഷത്രചക്രം</label>
        <select id="nak-select" value={selected} onChange={e => setPicked(Number(e.target.value))}>
          {stars.map((star,i) => <option key={star} value={i}>{number(i+1)} · {star}{current === i ? ' ✦' : ''}</option>)}
        </select>
      </div>
      <p className="nak-detail" aria-live="polite">{selected === current ? '✦ ' : ''}{stars[selected]} · അടുത്തത് {stars[(selected + 1) % stars.length]}</p>
    </div>
  );
}

export default function GrandPanchangam() {
  const [now, setNow] = useState(Date.now);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 10000);
    return () => clearInterval(id);
  }, []);
  const start = (Math.floor((now + ist) / dayMs) + offset) * dayMs - ist;
  const { date, sunrise, periods } = useMemo(() => {
    const civil = new Date(start + ist);
    const day = new Date(civil.getUTCFullYear(), civil.getUTCMonth(), civil.getUTCDate(), 6);
    return { date: calendar.fromGregorianDate(day), ...daylightPeriods(start, lat, lng) };
  }, [start]);
  const instant = offset ? +sunrise : Math.floor(now / 60000) * 60000;
  const { entries, paksha } = useMemo(() => panchangaAt(instant), [instant]);
  const sky = useMemo(() => longitudes(instant), [instant]);
  const until = end => (end >= start + dayMs ? 'അടുത്ത ദിവസം ' : '') + clock.format(Math.round(end/60000)*60000).toUpperCase();
  const labels = ['നക്ഷത്രം','തിഥി','യോഗം','കരണം'];

  return (
    <section id="grand-panchangam" lang="ml" aria-labelledby="panch-title">
      <div className="panch-inner">
        <div className="panch-heading"><Sparkles size={19} /> വേങ്കടമ്പ് · കേരളം</div>
        <h2 id="panch-title">{offset ? 'ദിനപഞ്ചാംഗം' : 'ഇന്നത്തെ പഞ്ചാംഗം'}</h2>
        <div className="panch-layout">
          <StarWheel key={start} date={date} current={stars.indexOf(entries[0].name)} sky={sky} />
          <div className="panch-data">
            <div className="panch-switch">
              <button aria-label="മുൻ ദിവസം" onClick={() => setOffset(offset-1)}><ChevronLeft /></button>
              <div aria-live="polite"><strong>{dateFormat.format(start)}</strong>
                {offset ? <button className="panch-reset" onClick={() => setOffset(0)}>ഇന്നിലേക്ക് മടങ്ങുക</button> : <p>ഇപ്പോൾ · ഇന്ത്യൻ സമയം</p>}
              </div>
              <button aria-label="അടുത്ത ദിവസം" onClick={() => setOffset(offset+1)}><ChevronRight /></button>
            </div>
            <dl>
              <div><dt>വാരം</dt><dd>{weekday.format(start)}</dd></div>
              {entries.map(({name,end,next},i) => (
                <div key={labels[i]}>
                  <dt>{labels[i]}</dt>
                  <dd>{i === 1 ? paksha + ' · ' : ''}{name}
                    <small>{until(end)} വരെ · തുടർന്ന് {next}</small>
                  </dd>
                </div>
              ))}
            </dl>
            <details className="panch-periods">
              <summary>രാഹുകാലവും മറ്റു സമയങ്ങളും</summary>
              {periods.map(({ label, from, to }) => (
                <p key={label}><span>{label}</span><strong>{until(from)} – {until(to)}</strong></p>
              ))}
            </details>
            <p className="panch-note">{offset !== 0 && 'സൂര്യോദയത്തിലെ വിവരങ്ങൾ · ഇന്ത്യൻ സമയം · '}ദൃക്‌ഗണിതം (ലാഹിരി) · കൊല്ലവർഷം സൂര്യസിദ്ധാന്തപ്രകാരം. പ്രാദേശിക പഞ്ചാംഗവുമായി ചെറിയ വ്യത്യാസങ്ങൾ വരാം.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
