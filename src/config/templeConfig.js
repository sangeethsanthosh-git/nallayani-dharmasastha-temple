/**
 * Nallayani Sree Dharmasastha Temple — Central Configuration
 * ──────────────────────────────────────────────────────────
 * ALL configurable values live here.
 * Components import from this file instead of hardcoding values.
 */

// ── Temple Identity ──────────────────────────────────────
export const TEMPLE_NAME_ML = 'നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം';
export const TEMPLE_NAME_EN = 'NALLAYANI SREE DHARMASASTHA TEMPLE';
export const TEMPLE_NAME_SHORT_ML = 'നല്ലായണി';
export const TEMPLE_SUBTITLE_ML = 'ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം';
export const TEMPLE_TAGLINE_ML = 'സ്വാമിയേ ശരണം അയ്യപ്പാ';
export const TEMPLE_TAGLINE_EN = 'SWAMIYE SHARANAM AYYAPPA';

// ── Location & Coordinates ──────────────────────────────
export const TEMPLE_COORDINATES = {
  latitude: 8.34195,
  longitude: 77.10428,
};

export const TEMPLE_ADDRESS_ML =
  'നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം, വേങ്കടമ്പ്, നെയ്യാറ്റിൻകര, തിരുവനന്തപുരം ജില്ല, കേരളം - 695583';
export const TEMPLE_ADDRESS_EN =
  '84R3+XG2, Udiyankulangara Vlathankara Rd, Kulathoor, Kerala 695506';
export const TEMPLE_LOCATION_ML = 'വേങ്കടമ്പ്, നെയ്യാറ്റിൻകര, തിരുവനന്തപുരം';
export const GOOGLE_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=84R3%2BXG2%2C%20Udiyankulangara%20Vlathankara%20Rd%2C%20Kulathoor%2C%20Kerala%20695506';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?ll=8.34195,77.10428&q=84R3%2BXG2%2C%20Udiyankulangara%20Vlathankara%20Rd%2C%20Kulathoor%2C%20Kerala%20695506&z=17&output=embed';

// ── Contact ──────────────────────────────────────────────
export const TEMPLE_PHONE = '+91 94470 12345';
export const TEMPLE_EMAIL = 'info@nallayanidharmasastha.org';
export const WHATSAPP_NUMBER = '919447012345'; // without + prefix for wa.me links

// ── Timings ──────────────────────────────────────────────
export const DARSHAN_TIMINGS = {
  morning: {
    label_ml: 'പ്രഭാതം',
    label_en: 'Morning',
    open: '05:00 AM',
    close: '12:30 PM',
    openHour: 5,
    closeHour: 12.5,
  },
  evening: {
    label_ml: 'സായാഹ്നം',
    label_en: 'Evening',
    open: '4:30 PM',
    close: '8:30 PM',
    openHour: 16.5,
    closeHour: 20.5,
  },
};

// ── Payment ──────────────────────────────────────────────
export const UPI_ID = 'nallayanisreedharmasastha@sbi';
export const BANK_DETAILS = {
  name: 'Nallayani Sree Dharmasastha Temple Trust',
  accNo: '12345678901234',
  ifsc: 'SBIN0070123',
  bank: 'State Bank of India',
  branch: 'Neyyattinkara',
};

// ── Navigation Links ─────────────────────────────────────
export const NAV_LINKS = [
  { ml: 'ഹോം', en: 'Home', href: '#grand-home' },
  { ml: 'വാസ്തുവിദ്യ', en: 'Architecture', href: '#grand-sanctum' },
  { ml: 'വഴിപാടുകൾ', en: 'Offerings', href: '#grand-offerings' },
  { ml: 'പഞ്ചാംഗം', en: 'Calendar', href: '#grand-panchangam' },
  { ml: 'ചരിത്രം', en: 'History', href: '#grand-history' },
  { ml: 'ശ്ലോകങ്ങൾ', en: 'Slokas', href: '#grand-slokas' },
  { ml: 'ചിത്രശാല', en: 'Gallery', href: '#grand-gallery' },
  { ml: 'ബന്ധപ്പെടുക', en: 'Contact', href: '#grand-contact' },
];

export const DAILY_REPORT_TIME = '8:30 PM';
