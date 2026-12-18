import { Body, EclipticGeoMoon, Observer, SearchRiseSet, SunPosition } from 'astronomy-engine';

export const stars = 'അശ്വതി ഭരണി കാർത്തിക രോഹിണി മകയിരം തിരുവാതിര പുണർതം പൂയം ആയില്യം മകം പൂരം ഉത്രം അത്തം ചിത്തിര ചോതി വിശാഖം അനിഴം തൃക്കേട്ട മൂലം പൂരാടം ഉത്രാടം തിരുവോണം അവിട്ടം ചതയം പൂരുരുട്ടാതി ഉത്രട്ടാതി രേവതി'.split(' ');
const tithis = 'പ്രഥമ ദ്വിതീയ തൃതീയ ചതുർത്ഥി പഞ്ചമി ഷഷ്ഠി സപ്തമി അഷ്ടമി നവമി ദശമി ഏകാദശി ദ്വാദശി ത്രയോദശി ചതുർദശി'.split(' ');
const yogas = 'വിഷ്കംഭം പ്രീതി ആയുഷ്മാൻ സൗഭാഗ്യം ശോഭനം അതിഗണ്ഡം സുകർമം ധൃതി ശൂലം ഗണ്ഡം വൃദ്ധി ധ്രുവം വ്യാഘാതം ഹർഷണം വജ്രം സിദ്ധി വ്യതീപാതം വരീയാൻ പരിഘം ശിവം സിദ്ധം സാധ്യം ശുഭം ശുക്ലം ബ്രഹ്മം ഇന്ദ്രം വൈധൃതി'.split(' ');
const moving = 'ബവം ബാലവം കൗലവം തൈതിലം ഗരം വണിജം വിഷ്ടി'.split(' ');
const karanas = ['കിംസ്തുഘ്നം', ...Array.from({length:56}, (_,i) => moving[i % 7]), 'ശകുനി','ചതുഷ്പാദം','നാഗം'];
const wrap = angle => (angle % 360 + 360) % 360;
const hour = 3600000;

// Geocentric ecliptic longitudes of date, with an approximate Lahiri
// correction for sidereal divisions. The correction cancels in elongation.
export function longitudes(ms) {
  const date = new Date(ms);
  const years = (ms - Date.UTC(2000, 0, 1, 12)) / (365.25 * 24 * hour);
  const ayanamsa = 23.8571 + (50.29 * years) / 3600;
  const moon = EclipticGeoMoon(date).lon;
  const sun = SunPosition(date).elon;
  return { moon: wrap(moon - ayanamsa), sun: wrap(sun - ayanamsa) };
}

function indices(ms) {
  const { moon, sun } = longitudes(ms);
  const separation = wrap(moon - sun);
  return [
    Math.floor(moon * 27 / 360),
    Math.floor(separation / 12),
    Math.floor(wrap(moon + sun) * 27 / 360),
    Math.floor(separation / 6),
  ];
}

const names = [stars, [...tithis,'പൗർണ്ണമി',...tithis,'അമാവാസി'], yogas, karanas];

export function panchangaAt(ms) {
  const current = indices(ms);
  const entries = current.map((index, field) => {
    // Find the first boundary without skipping short karanas or the 360° wrap.
    let low = ms;
    let high = ms + 4 * hour;
    while (high <= ms + 40 * hour && indices(high)[field] === index) {
      low = high;
      high += 4 * hour;
    }
    while (high - low > 1000) {
      const mid = Math.floor((low + high) / 2);
      if (indices(mid)[field] === index) low = mid;
      else high = mid;
    }
    return { name: names[field][index], end: high, next: names[field][(index+1) % names[field].length] };
  });
  return { entries, paksha: current[1] < 15 ? 'ശുക്ലപക്ഷം' : 'കൃഷ്ണപക്ഷം' };
}

export function daylightPeriods(start, lat, lng) {
  const observer = new Observer(lat, lng, 0);
  const sunrise = SearchRiseSet(Body.Sun, observer, 1, new Date(start), 1).date;
  const sunset = SearchRiseSet(Body.Sun, observer, -1, new Date(start), 1).date;
  const eighth = (sunset - sunrise) / 8;
  const weekday = new Date(start + 12 * hour).getUTCDay();
  // Daylight segments numbered from sunrise, Sunday through Saturday.
  function period(label, slots) {
    const from = +sunrise + (slots[weekday] - 1) * eighth;
    return { label, from, to: from + eighth };
  }
  return {
    sunrise,
    periods: [
      period('രാഹുകാലം', [8, 2, 7, 5, 6, 4, 3]),
      period('ഗുളികകാലം', [7, 6, 5, 4, 3, 2, 1]),
      period('യമഗണ്ഡം', [5, 4, 3, 2, 1, 7, 6]),
    ],
  };
}
