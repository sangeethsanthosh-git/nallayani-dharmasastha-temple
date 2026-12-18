import { useEffect, useRef, useState } from 'react';
import { BookOpen, ChevronDown, Flame, Headphones, Square, X } from 'lucide-react';
import early from '../../assets/archive-early.png';
import late from '../../assets/archive-late.png';
import './GrandChronicle.css';

const HISTORY_CHAPTERS = [
  {
    id: 'legend',
    title: 'ചരിത്രവും ഐതിഹ്യവും',
    paragraphs: [
      'ഭാരതത്തിന്റെ ആത്മീയ പൈതൃകത്തിൽ അനശ്വര സ്ഥാനമലങ്കരിക്കുന്ന, സഹസ്രാബ്ദങ്ങളുടെ ദിവ്യചരിത്രം പേറുന്ന അപൂർവ ദേവാലയങ്ങളിൽ ഒന്നാണ് നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം.',
      'പുരാതന കാലത്ത് വേദപാരായണവും യജ്ഞയാഗാദികളും കൊണ്ട് വിശുദ്ധമായിരുന്ന കോവിൽ വിളാകം എന്ന ബ്രാഹ്മണ ഗ്രാമമായ ഈ പുണ്യഭൂമിയിൽ, യോഗീശ്വര തുല്യനായ മഹർഷിക്ക് ദിവ്യദർശനത്തിലൂടെ പ്രത്യക്ഷപ്പെട്ട ആദി ധർമ്മശാസ്താവിനെ അഗസ്ത്യമഹർഷി പ്രതിഷ്ഠിച്ചുവെന്നാണ് തലമുറകളിലൂടെ കൈമാറിവരുന്ന ഐതിഹ്യവും വിശ്വാസവും.',
      'ഇവിടെ ശ്രീധർമ്മശാസ്താവ് ധന്വന്തരീ–മോഹിനീ സങ്കൽപ്പത്തിൽ വൈദ്യനാഥനായ മഹാവൈദ്യനായി ആരാധിക്കപ്പെടുന്നു. വലതുകൈയിൽ സർവരോഗശാന്തിയും സർവൈശ്വര്യവും പ്രദാനം ചെയ്യുന്ന അമൃതും ഇടതുകൈയിൽ നീലത്താമരയും ധരിച്ച്, ആത്മീയ ഉണർവും ശാരീരികാരോഗ്യവും ഒരുപോലെ അനുഗ്രഹിക്കുന്ന കാരുണ്യമൂർത്തിയായാണ് ഭഗവാൻ ഇവിടെ വിരാജിക്കുന്നത്.',
      'ഭക്തിപൂർവ്വം ഭഗവാനെ ദർശിച്ച് ആരംഭിക്കുന്ന സത്കർമ്മങ്ങൾ വിജയകരമായി പൂർത്തീകരിക്കപ്പെടുകയും, രോഗദുരിതങ്ങൾക്ക് ആശ്വാസവും ജീവിതത്തിൽ ഐശ്വര്യവും കൈവരുകയും ചെയ്യുമെന്നത് തലമുറകളായി ഭക്തജനങ്ങൾ അനുഭവിച്ചറിഞ്ഞ വിശ്വാസമാണ്.',
    ],
  },
  {
    id: 'name-origin',
    title: "'നല്ലായണി' എന്ന പേരിന്റെ ഉത്ഭവം",
    paragraphs: [
      'കച്ചവടത്തിലും കാർഷികസമൃദ്ധിയിലും പ്രശസ്തമായിരുന്ന ഈ പ്രദേശത്ത്, എല്ലാ മംഗളകർമ്മങ്ങൾക്കും "നല്ല യാനം" (നല്ല തുടക്കം) പ്രദാനം ചെയ്യുന്ന ദേവനെന്ന നിലയിൽ ശ്രീധർമ്മശാസ്താവ് ആരാധിക്കപ്പെട്ടു. കാലക്രമേണ "നല്ല യാനം" എന്ന നാമം രൂപാന്തരപ്പെട്ട് "നല്ലായണി" എന്ന പേരിൽ പ്രസിദ്ധമായി.',
      'ഭഗവാന്റെ അഭിഷേകതൈലം ഇന്നും വാതസംബന്ധമായ രോഗങ്ങൾക്ക് ഔഷധമാണെന്ന വിശ്വാസത്തോടെ ഭക്തജനങ്ങൾ സ്വീകരിച്ചുവരുന്നു.',
    ],
  },
  {
    id: 'grandeur',
    title: 'മഹാക്ഷേത്രത്തിന്റെ പ്രൗഢി',
    paragraphs: [
      'പൂർണമായും കരിങ്കല്ലിൽ നിർമ്മിച്ച ശ്രീകോവിൽ, നാലമ്പലം, ബലിക്കൽമണ്ഡപം, വലിയമ്പലം, ആനക്കൊട്ടിൽ, വിശാലമായ ക്ഷേത്രക്കുളം, ഏക്കറുകണക്കിന് ദേവസ്വം ഭൂമികൾ എന്നിവയാൽ സമ്പന്നമായിരുന്ന ഈ മഹാക്ഷേത്രം തിരുവിതാംകൂർ രാജവംശം, ചോളരാജവംശം എന്നിവയുൾപ്പെടെ നിരവധി രാജപരമ്പരകളുടെയും മഹാതപസ്വികളുടെയും ദർശനപുണ്യം ലഭിച്ച ദിവ്യക്ഷേത്രമായിരുന്നു.',
    ],
  },
  {
    id: 'decline',
    title: 'കാലത്തിന്റെ പരീക്ഷണം',
    paragraphs: [
      'കാലത്തിന്റെ പ്രവാഹത്തിൽ ക്ഷേത്രത്തിന്റെ ഭൂമികളും സ്വത്തുക്കളും അന്യാധീനമാവുകയും, പരിപാലനത്തിന്റെ അഭാവത്തിൽ ക്ഷേത്രം ജീർണാവസ്ഥയിലേക്കു നീങ്ങുകയും ചെയ്തു. ശ്രീകോവിൽ ഒഴികെയുള്ള മിക്ക നിർമ്മിതികളും കാലപ്പഴക്കത്താലും പ്രകൃതിക്ഷോഭങ്ങളാലും തകർന്നു. ബലിക്കല്ലുകൾ ഉൾപ്പെടെയുള്ള അനേകം പുരാതന അവശിഷ്ടങ്ങൾ മണ്ണിനടിയിൽ മറഞ്ഞുപോയി.',
      '1995-ന് മുമ്പ് പഴമക്കാരുടെ അറിവനുസരിച്ച് ശ്രീകോവിലിൽ ശ്രീധർമ്മശാസ്താവിന്റെ പ്രതിഷ്ഠയും, നിരൃതിമൂലയിൽ ഗണപതി പ്രതിഷ്ഠയും, വായുമൂലയിൽ മേരു രൂപത്തിലുള്ള യോഗീശ്വരഗുരു പ്രതിഷ്ഠയും, ഇന്നത്തെ ഗണപതി ക്ഷേത്രത്തിന്റെ ഭാഗത്ത് നാഗപ്രതിഷ്ഠയും നിലനിന്നിരുന്നു. കൂടാതെ ശ്രീകോവിലിന് മുൻവശത്ത് ഓടുമേഞ്ഞ ഭജനമണ്ഡപവും മണിക്കിണറും മാത്രമാണ് അവശേഷിച്ചിരുന്നത്.',
    ],
  },
  {
    id: 'revival',
    title: 'പുനരുജ്ജീവനത്തിന്റെ തുടക്കം',
    paragraphs: [
      '1995-ൽ ക്ഷേത്രത്തിന് മുൻവശത്തെ മണ്ണ് നീക്കം ചെയ്തപ്പോൾ മണ്ണിനടിയിൽ മറഞ്ഞുകിടന്നിരുന്ന ബലിക്കല്ല് കണ്ടെത്തിയത് ക്ഷേത്രത്തിന്റെ പുനരുജ്ജീവനത്തിന് വഴിത്തിരിവായി.',
      'തുടർന്ന് ദേവപ്രശ്നം നടത്തുകയും, മഹാക്ഷേത്രത്തിന്റെ പൂർവപ്രതാപവും ദിവ്യചൈതന്യവും വീണ്ടെടുക്കുക എന്ന ലക്ഷ്യത്തോടെ 1997-ൽ ഒരു ട്രസ്റ്റ് രൂപീകരിക്കുകയും ചെയ്തു.',
      'നാട്ടുകാരുടെയും ഭക്തജനങ്ങളുടെയും ആത്മാർത്ഥ സഹകരണത്തോടെ ക്ഷേത്രപരിസരം ശുചീകരിച്ചപ്പോൾ സപ്തമാതൃക്കല്ലുകൾ, ചെറുബലിക്കല്ലുകൾ തുടങ്ങി പുരാതന മഹാക്ഷേത്രത്തിന്റെ അനേകം അവശിഷ്ടങ്ങൾ കണ്ടെത്തുകയുണ്ടായി. ക്ഷേത്രത്തിന്റെ മഹത്തായ ചരിത്രപൈതൃകത്തിന് ഇവ ശക്തമായ തെളിവുകളായി മാറി.',
    ],
  },
  {
    id: 'renaissance',
    title: 'പുനരുദ്ധാരണത്തിന്റെ നവയുഗം',
    paragraphs: [
      'തുടർന്നുള്ള വർഷങ്ങളിൽ തിടപ്പള്ളി, നമസ്കാരമണ്ഡപം, അർഥമണ്ഡപം, ഉപദേവതാക്ഷേത്രങ്ങൾ, അകമതിൽ, ചുറ്റുമതിൽ തുടങ്ങി നിരവധി നിർമ്മിതികൾ ഘട്ടംഘട്ടമായി പൂർത്തീകരിക്കപ്പെട്ടു.',
      'നൂറ്റാണ്ടുകൾക്ക് ശേഷം 2012-ൽ ശ്രീധർമ്മശാസ്താവിന്റെ അഷ്ടബന്ധ മഹാകലശം ഭക്തിസാന്ദ്രമായി നിർവഹിക്കപ്പെടുകയും, ക്ഷേത്രം തന്റെ പൂർവചൈതന്യവും മഹത്വവും വീണ്ടും വീണ്ടെടുക്കുകയും ചെയ്തു.',
      'എന്നിരുന്നാലും നാലമ്പലം, വലിയമ്പലം, ബലിക്കൽമണ്ഡപം, ക്ഷേത്രക്കുളം തുടങ്ങിയ മഹത്തായ പുനരുദ്ധാരണ പ്രവർത്തനങ്ങൾ ഇനിയും പൂർത്തീകരിക്കപ്പെടേണ്ടവയാണ്.',
    ],
  },
  {
    id: 'today',
    title: 'ഇന്നത്തെ നല്ലായണി',
    paragraphs: [
      'ഇന്ന് നല്ലായണി ശ്രീധർമ്മശാസ്താ ക്ഷേത്രം ഒരു ആരാധനാലയം മാത്രമല്ല; വിശ്വാസത്തിന്റെയും പാരമ്പര്യത്തിന്റെയും ആത്മീയതയുടെയും സംസ്കാരത്തിന്റെയും ജീവിക്കുന്ന സാക്ഷ്യമാണ്.',
      'അനേകം ഭക്തരുടെ പ്രാർത്ഥനകൾക്ക് ആശ്വാസവും രോഗദുരിതങ്ങൾക്ക് ശാന്തിയും ജീവിതത്തിന് പ്രത്യാശയും പകരുന്ന ഈ ദിവ്യക്ഷേത്രം, വരും തലമുറകൾക്കും ആത്മീയപ്രകാശവും സാംസ്കാരിക പൈതൃകവും പകരുന്ന വിശുദ്ധ തീർത്ഥാടനകേന്ദ്രമായി യുഗയുഗാന്തരം നിലനിൽക്കട്ടെ എന്നതാണ് ഏവരുടെയും പ്രാർത്ഥന.',
    ],
  },
];

const number = index => String(index + 1).padStart(2, '0');

const plates = [
  'കാവും ആൽമരവും', 'പഴയ ഗ്രാമവീഥി', 'ക്ഷേത്രത്തിലെ മരപ്പണി',
  'കാടുമൂടിയ ശിലകൾ', 'ബലിക്കല്ലിന്റെ കണ്ടെത്തൽ', 'പുനരുദ്ധാരണ പ്രവർത്തനങ്ങൾ', 'ദീപാലങ്കാരം',
];

function ArchivePrint({ index }) {
  return (
    <div className="history-frame">
      <div className="history-art" key={index} aria-hidden="true" style={{
        backgroundImage: 'url(' + (index < 4 ? early : late) + ')',
        backgroundPosition: (index % 2 ? 100 : 0) + '% ' + (index % 4 < 2 ? 0 : 100) + '%',
      }} />
      <div className="print-caption">
        <span>{plates[index]}</span><small>AI ഭാവനാചിത്രം</small>
      </div>
    </div>
  );
}

function Narration({ chapter }) {
  const [playing, setPlaying] = useState(false);
  const [notice, setNotice] = useState('');
  const synth = window.speechSynthesis;
  useEffect(() => {
    if (!playing || !synth) return;
    const voice = synth.getVoices().find(v => /^ml(-|_)/i.test(v.lang));
    const lines = [chapter.title, ...chapter.paragraphs.flatMap(p => p.split(/(?<=\.)\s+/))];
    let stopped = false;
    function read() {
      if (stopped) return;
      if (!lines.length) return setPlaying(false);
      const speech = new SpeechSynthesisUtterance(lines.shift());
      speech.lang = 'ml-IN';
      if (voice) speech.voice = voice;
      speech.rate = 0.9;
      speech.onend = read;
      speech.onerror = () => {
        if (stopped) return;
        setNotice('മലയാള ശബ്ദം ലഭ്യമല്ല.');
        setPlaying(false);
      };
      synth.speak(speech);
    }
    read();
    return () => { stopped = true; synth.cancel(); };
  }, [chapter, playing, synth]);

  return (
    <button type="button" onClick={() => {
      if (!synth || (synth.getVoices().length && !synth.getVoices().some(v => /^ml(-|_)/i.test(v.lang)))) {
        setNotice('മലയാള ശബ്ദം ലഭ്യമല്ല.');
        return;
      }
      setNotice('');
      setPlaying(!playing);
    }} aria-live="polite">
      {playing ? <Square size={16} /> : <Headphones size={18} />}
      {notice || (playing ? 'നിർത്തുക' : 'കഥ കേൾക്കാം')}
    </button>
  );
}

export default function GrandChronicle() {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState(18);
  const [reading, setReading] = useState(false);
  const chapters = useRef([]);
  const toolbar = useRef(null);

  useEffect(() => {
    function update() {
      const line = Math.max(window.innerHeight * .4, toolbar.current.getBoundingClientRect().bottom + 30);
      const index = chapters.current.findLastIndex(el => el.getBoundingClientRect().top <= line);
      setActive(Math.max(0, index));
    }
    update();
    window.addEventListener('scroll', update, { passive:true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [size, reading]);

  useEffect(() => {
    const header = document.querySelector('header.fixed');
    if (!header) return;
    const observer = new ResizeObserver(() => {
      toolbar.current?.parentElement.style.setProperty('--bar-top', header.offsetHeight + 'px');
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  function jump(index) {
    const chapter = chapters.current[index];
    const bar = toolbar.current;
    const inset = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight + 14;
    window.scrollBy({ top:chapter.getBoundingClientRect().top - inset, behavior:'instant' });
    chapter.focus({ preventScroll:true });
    setActive(index);
  }

  return (
    <section id="grand-history" lang="ml" aria-labelledby="history-title"
      className={reading ? 'history-reading' : ''} style={{ '--reading-size': size / 16 + 'rem' }}>
      <header className="history-heading">
        <div className="archive-edition"><span>നല്ലായണി</span><Flame size={22} fill="currentColor" /><span>വേങ്കടമ്പ്</span></div>
        <h2 id="history-title">ക്ഷേത്രചരിത്രം</h2>
        <p>നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം · ഏഴ് അധ്യായങ്ങൾ</p>
      </header>
      <div className="history-tools" ref={toolbar}>
        <label>
          <BookOpen size={19} />
          അധ്യായം {number(active)} / 07
          <ChevronDown size={16} />
          <select aria-label="അധ്യായം തിരഞ്ഞെടുക്കുക" value={active} onChange={e => jump(Number(e.target.value))}>
            {HISTORY_CHAPTERS.map((c,i) => <option key={c.id} value={i}>{number(i)} · {c.title}</option>)}
          </select>
        </label>
        <div>
          <button type="button" disabled={size <= 16} aria-label="അക്ഷരം ചെറുതാക്കുക" onClick={() => setSize(size-2)}>A−</button>
          <button type="button" disabled={size >= 26} aria-label="അക്ഷരം വലുതാക്കുക" onClick={() => setSize(size+2)}>A+</button>
          <button type="button" className="history-mode" aria-label="വായനാമോഡ്" aria-pressed={reading}
            onClick={() => { setReading(!reading); requestAnimationFrame(() => jump(active)); }}>
            {reading ? <X size={18} /> : <BookOpen size={18} />} <span>വായനാമോഡ്</span>
          </button>
        </div>
      </div>
      <div className="history-pages">
        <aside className="history-plate" aria-label="അധ്യായ ചിത്രങ്ങൾ">
          <ArchivePrint index={active} />
          <div className="history-steps">
            {HISTORY_CHAPTERS.map((c,i) => (
              <button type="button" key={c.id} title={c.title} aria-label={c.title}
                aria-current={active === i ? 'step' : undefined} onClick={() => jump(i)}>
                {active === i ? <Flame size={22} fill="currentColor" /> : number(i)}
              </button>
            ))}
          </div>
        </aside>
        <div>
          {HISTORY_CHAPTERS.map((chapter,index) => (
            <article key={chapter.id} tabIndex={-1} ref={el => { chapters.current[index] = el; }}>
              <div className="history-chapter">
                <span>{number(index)} · {index < 2 ? 'ഐതിഹ്യം' : 'ചരിത്രം'}</span>
                <Narration chapter={chapter} />
              </div>
              {(index === 4 || index === 5) && <div className="archive-year">{index === 4 ? '1995' : '2012'}</div>}
              <h3>{chapter.title}</h3>
              <figure><ArchivePrint index={index} /></figure>
              {chapter.paragraphs.map((paragraph,i) => <p key={i}>{paragraph}</p>)}
            </article>
          ))}
        </div>
      </div>
      <p className="history-end">സ്വാമിയേ ശരണം അയ്യപ്പാ</p>
    </section>
  );
}
