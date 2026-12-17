import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
﻿import { ArrowUp, ArrowUpRight, Mail, Phone, Sunrise, Sunset } from 'lucide-react';
import { GRAND_TEMPLE_INFO as temple } from '../data/grandTempleData';
import './GrandFooter.css';

const contactLinks = [
  [FaInstagram, 'Instagram', temple.instagramUrl],
  [FaWhatsapp, 'WhatsApp', 'https://wa.me/' + temple.whatsapp],
  [FaFacebookF, 'Facebook', temple.facebookUrl],
  [Mail, 'ഇമെയിൽ', 'mailto:' + temple.email],
];

function Nilavilakku() {
  return (
    <svg width="64" height="84" viewBox="0 0 64 84" aria-hidden="true">
      <defs>
        <linearGradient id="brass">
          <stop stopColor="#ae6828" /><stop offset=".42" stopColor="#ffdf90" />
          <stop offset=".72" stopColor="#c58730" /><stop offset="1" stopColor="#ffc868" />
        </linearGradient>
      </defs>
      <g fill="#ffcb62">
        <path d="M32 1C34 11 44 18 32 24C20 18 32 11 32 1Z" />
        <path d="M9 17Q22 29 13 32Q7 31 9 17M55 17Q42 29 51 32Q57 31 55 17" />
      </g>
      <path fill="#fff3cd" d="M32 13Q38 23 32 24Q26 23 32 13" />
      <g fill="url(#brass)">
        <path d="M32 23L38 33H60Q54 42 36 43L34 49H30L28 43Q10 42 4 33H26Z" />
        <path d="M29 50H35L36 62Q36 68 49 72H15Q28 68 28 62Z" />
        <ellipse cx="32" cy="50" rx="8" ry="3" />
        <ellipse cx="32" cy="62" rx="6" ry="2" />
        <path d="M15 74H49L55 78H9Z" />
      </g>
    </svg>
  );
}

export default function GrandFooter() {
  return (
    <footer id="grand-footer" lang="ml" className="temple-footer">
      <div className="footer-columns">
        <div className="footer-identity">
          <div className="footer-brand"><Nilavilakku /><h2>{temple.nameMl}</h2></div>
          <p>{temple.taglineMl}</p>
          <a className="footer-route" href={temple.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            വഴി കാണുക <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
          <div className="footer-hours" role="group" aria-label="ദർശന സമയം">
            <h3>ദർശന സമയം</h3>
            {[ [Sunrise, temple.timings.morning], [Sunset, temple.timings.evening] ].map(([Icon, period]) => (
              <div key={period.titleMl} className="flex gap-2">
                <Icon aria-hidden="true" size={23} />
                <div>
                  <p className="font-semibold mb-1">{period.titleMl}</p>
                  <p>{period.time}</p>
                </div>
              </div>
            ))}
          </div>

          <address className="not-italic">
            <h3>ബന്ധപ്പെടുക</h3>
            <p>{temple.locationMl}</p>
            <a className="footer-contact" href={'tel:' + temple.phone.replace(/\s/g, '')}>
              <Phone size={16} aria-hidden="true" />{temple.phone}
            </a>
            <a className="footer-contact" href={'mailto:' + temple.email}>
              <Mail size={16} aria-hidden="true" /><span>{temple.email}</span>
            </a>
            <div className="footer-socials">
              {contactLinks.map(([Icon, label, href]) => (
                <a key={label} href={href || undefined} aria-disabled={!href || undefined}
                  title={href ? label : label + ' — ഉടൻ ലഭ്യമാകും'}
                  aria-label={href ? label : label + ' — ഉടൻ ലഭ്യമാകും'}
                  target={href?.startsWith('https:') ? '_blank' : undefined}
                  rel="noopener noreferrer">
                  <Icon size={19} aria-hidden="true" />
                </a>
              ))}
            </div>
          </address>
      </div>
      <div className="footer-landscape">
        <div className="footer-word" aria-hidden="true">നല്ലായണി</div>
        <img src={import.meta.env.BASE_URL + 'footer-lotus.webp'} width="2172" height="724" alt="" loading="lazy" decoding="async" />
        <div className="footer-base">
          <small>© {new Date().getFullYear()} {temple.nameMl}</small>
          <a href="#grand-home" aria-label="മുകളിലേക്ക്"><ArrowUp size={19} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
