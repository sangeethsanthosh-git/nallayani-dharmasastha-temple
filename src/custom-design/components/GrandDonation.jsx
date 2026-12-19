import { useRef, useState } from 'react';
import { ArrowUpRight, Copy, QrCode, X } from 'lucide-react';
import { GRAND_TEMPLE_INFO as temple } from '../data/grandTempleData';
import tray from '../../assets/offering-tray.webp';
import './GrandDonation.css';

export default function GrandDonation() {
  const [amount, setAmount] = useState('');
  const [custom, setCustom] = useState(false);
  const [message, setMessage] = useState('');
  const qr = useRef(null);
  const valid = /^\d{1,8}$/.test(amount) && Number(amount) > 0;
  const payee = 'NALLAYANI SREEDHARMASASTHA TEMPLE YOGA TRUST';
  const uri = 'upi://pay?pa=' + temple.upiId + '&pn=' + encodeURIComponent(payee)
    + '&mc=8661&cu=INR&am=' + Number(amount);

  async function copy() {
    try {
      await navigator.clipboard.writeText(temple.upiId);
      setMessage('യുപിഐ ഐഡി പകർത്തി');
    } catch {
      setMessage('മുകളിലെ യുപിഐ ഐഡി തിരഞ്ഞെടുത്ത് പകർത്തുക');
    }
  }

  return (
    <section id="grand-donation" lang="ml" aria-labelledby="offering-title">
      <div className="offering-layout">
        <div className="offering-art">
          <h2 id="offering-title">പുണ്യ സമർപ്പണം <span>&amp; കാണിക്ക</span></h2>
          <p>ക്ഷേത്ര വികസനത്തിനും നിത്യ അന്നദാനത്തിനുമായി<br /> നിങ്ങളുടെ സമർപ്പണം സ്വീകരിക്കുന്നു.</p>
          <div className="offering-bowl">
            <img src={tray} alt="" loading="lazy" />
          </div>
        </div>
        <div className="offering-panel">
          <div className="offering-bloom" aria-hidden="true" key={custom ? String(valid) : amount} data-lit={valid}>
            <svg width="60" height="38" viewBox="0 0 80 50">
              {[-76, 76, -48, 48, -24, 24, 0].map(angle => (
                <path key={angle} style={{ '--tilt': angle + 'deg' }}
                  d="M40 44 Q22 26 40 4 Q58 26 40 44Z" />
              ))}
            </svg>
            {valid && [-2,-1,1,2].map(n => <i key={n} style={{ '--drift': (n * 49) + 'px' }} />)}
          </div>
          <h3>ഭക്തിപൂർവ്വം സമർപ്പിക്കുക</h3>
          <p>{temple.nameMl}</p>
          <fieldset>
            <legend>തുക തിരഞ്ഞെടുക്കുക</legend>
            <div className="offering-amounts">
              {['51','101','501','1001'].map(value => (
                <button type="button" key={value} aria-pressed={!custom && amount === value}
                  onClick={() => { setCustom(false); setAmount(value); }}>
                  ₹{value}
                </button>
              ))}
            </div>
            <label className="offering-custom">
              ₹
              <input aria-label="മറ്റൊരു തുക രൂപയിൽ" placeholder="മറ്റൊരു തുക" inputMode="numeric"
                maxLength={8} value={custom ? amount : ''}
                onChange={e => { setCustom(true); setAmount(e.target.value); }} />
            </label>
            {custom && !valid && <p role="alert">പൂർണ രൂപയിൽ തുക നൽകുക</p>}
          </fieldset>
          <p>പണം സ്വീകരിക്കുന്ന UPI ഐഡി</p>
          <button type="button" className="offering-id" onClick={copy} aria-label="UPI ഐഡി പകർത്തുക">
            <span>{temple.upiId}</span><Copy size={17} />
          </button>
          <div role="status">{message}</div>
          <a className="offering-pay" aria-disabled={!valid} href={valid ? uri : undefined}>
            {valid && '₹' + Number(amount) + ' '}കാണിക്ക സമർപ്പിക്കുക <ArrowUpRight size={21} />
          </a>
          <p>Google Pay, PhonePe അല്ലെങ്കിൽ മറ്റ് UPI ആപ്പുകൾ വഴി</p>
          <div className="offering-divider">അല്ലെങ്കിൽ</div>
          <button type="button" className="offering-scan" onClick={() => qr.current.showModal()}>
            <QrCode size={24} /> QR കോഡ് കാണുക
          </button>

        </div>
      </div>
      <dialog ref={qr} className="offering-qr" aria-label="കാണിക്ക QR കോഡ്">
        <button type="button" aria-label="അടയ്ക്കുക" onClick={() => qr.current.close()}><X /></button>
        <p>സ്കാൻ ചെയ്ത ശേഷം {valid ? '₹' + Number(amount) : 'തുക'} ആപ്പിൽ നൽകുക</p>
        <img loading="lazy" decoding="async" src={import.meta.env.BASE_URL + 'qr-code.png'} alt="ക്ഷേത്രത്തിന്റെ UPI QR കോഡ്" />
        <p>{temple.upiId}</p>
      </dialog>
    </section>
  );
}
