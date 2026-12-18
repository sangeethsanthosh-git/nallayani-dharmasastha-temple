import { useEffect, useRef, useState } from 'react';
import { Crosshair, Maximize, Minimize, Navigation, Plus, Minus } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { GRAND_TEMPLE_INFO as temple } from '../data/grandTempleData';
import roads from './venkadambu-roads.svg';
import './TempleMap.css';

// Match the projection used to generate venkadambu-roads.svg.
function project(lat, lng) {
  return [(lat - 8.3423875) * 55555, (lng - 77.103765625) * 55000];
}

// Latitude, longitude, Google Maps name, Malayalam label.
// Road labels use local OSM nodes 7852954453, 8015811636 and 1677122181.
const center = project(8.342383, 77.103754);
// Nearby areas / localities around the temple (within map bounds).
const areas = [
  [8.3408, 77.0999, 'Venkadambu', 'വേങ്കടമ്പ്'],
  [8.3457, 77.1040, 'Poozhikkunnu', 'പൂഴിക്കുന്ന്'],
  [8.3440, 77.1088, 'Porannoor', 'പോരന്നൂർ'],
  [8.3385, 77.0958, 'Valiyavila', 'വലിയവിള'],
  [8.3455, 77.0955, 'Alayikonam', 'അലയിക്കോണം'],
  [8.3349, 77.1099, 'Kakkaravila', 'കാക്കരവിള'],
  [8.3340, 77.0989, 'Aruvalloor', 'അരുവള്ളൂർ'],
  [8.3276, 77.0873, 'Kulathoor', 'കുളത്തൂർ'],
  [8.3488, 77.1069, 'Erichikkal', 'എരിച്ചിക്കൽ'],
  [8.3282, 77.1104, 'Karode', 'കരോട്'],
];

const landmarks = [
  [8.3457109, 77.1040464, 'Poozhikkunnu Market', 'പൂഴിക്കുന്ന് മാർക്കറ്റ്'],
  // 84R3+64, Kulathoor. The similarly named apartment listing is farther south.
  [8.3405625, 77.1028125, 'Lekshmikshetra', 'ലക്ഷ്മിക്ഷേത്ര'],
  [8.3409867, 77.1001488, 'Government Veterinary Hospital', 'സർക്കാർ മൃഗാശുപത്രി'],
  [8.3447194, 77.1077404, "St. Mary's Church, Porannoor", 'സെന്റ് മേരീസ് പള്ളി, പോരന്നൂർ'],
  [8.3400009, 77.1084305, 'Rehoboth Road', 'റെഹോബോത്ത് റോഡ്'],
  [8.3401505, 77.111352, 'Deva Auditorium', 'ദേവ ഓഡിറ്റോറിയം'],
  [8.3377793, 77.0968367, 'Christ The King Church Valiyavila', 'ക്രൈസ്റ്റ് ദ കിംഗ് പള്ളി, വലിയവിള'],
  [8.3370269, 77.1037074, 'Church of God In India, Venkadambu', 'ചർച്ച് ഓഫ് ഗോഡ് ഇൻ ഇന്ത്യ, വേങ്കടമ്പ്'],
  [8.3442828, 77.1046616, 'SRT Ground Poozhikunnu', 'എസ്‌ആർടി ഗ്രൗണ്ട്, പൂഴിക്കുന്ന്'],
  [8.3453845, 77.1017423, 'Water Tank', 'വാട്ടർ ടാങ്ക്'],
  [8.3433518, 77.1100587, 'Porannoor Sreekrishna Swami Temple', 'പോരന്നൂർ ശ്രീകൃഷ്ണസ്വാമി ക്ഷേത്രം'],
  [8.3400217, 77.099326, 'VMM CSI Church Venkadump', 'വിഎംഎം സിഎസ്ഐ പള്ളി, വേങ്കടമ്പ്'],
  [8.33929, 77.0946492, 'BMLPS Valiyavila', 'ബിഎംഎൽപിഎസ് വലിയവിള'],
  [8.3451224, 77.0956836, 'Elambana Sree Devi Temple, Alayikonam', 'ഇലമ്പന ശ്രീദേവി ക്ഷേത്രം, അലയിക്കോണം'],
  [8.3488278, 77.1069358, 'Erichikkal bridge', 'എരിച്ചിക്കൽ പാലം'],
  [8.3465915, 77.1125287, 'NH 66', 'ദേശീയപാത 66'],
  [8.3349665, 77.1099422, 'CSI Church Kakkaravila', 'സിഎസ്ഐ പള്ളി, കാക്കരവിള'],
  [8.33493, 77.1147145, 'Udathalakulam Pond', 'ഉദത്തലക്കുളം'],
  [8.3340644, 77.0989036, 'Aruvalloor Sree Mahadeva Temple', 'അരുവള്ളൂർ ശ്രീ മഹാദേവ ക്ഷേത്രം'],
  [8.3399537, 77.111681, 'Udiyankulangara Pozhiyoor Rd', 'ഉദിയൻകുളങ്ങര – പൊഴിയൂർ റോഡ്'],
  [8.342775, 77.093344, 'GMUPS Venkadambu', 'ഗവ. യു.പി.എസ്, വേങ്കടമ്പ്'],
  [8.3359, 77.100687, 'Valiyaillathu Sree Bhagavathi Temple', 'വലിയയില്ലത്ത് ശ്രീ ഭഗവതി ക്ഷേത്രം'],
];

export default function TempleMap() {
  const canvas = useRef(null);
  const explored = useRef(false);
  const mapRef = useRef(null);
  const [exploring, setExploring] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const bounds = L.latLngBounds([[-880, -1350], [880, 1350]]);
    const map = L.map(canvas.current, {
      crs: L.CRS.Simple, zoomControl: false, attributionControl: false,
      maxBounds: bounds, maxBoundsViscosity: 1, zoomSnap: 0,
      minZoom: -3, maxZoom: 2.5, scrollWheelZoom: false,
    });
    mapRef.current = map;
    let fitting = false;
    const resize = () => {
      fitting = true;
      map.invalidateSize({ pan: false });
      const { x, y } = map.getSize();
      const min = Math.log2(Math.max(x / 2700, y / 1760));
      map.setMaxZoom(Math.max(2.5, min + 2));
      map.setMinZoom(min);
      if (!explored.current) {
        map.setView(center, Math.max(min, Math.log2(Math.min(x / 690, y / 600))), { animate: false });
      }
      map.panInsideBounds(bounds, { animate: false });
      fitting = false;
    };
    resize();
    map.on('dragstart zoomstart', () => {
      if (!fitting) { explored.current = true; setExploring(true); }
    });
    const observer = new ResizeObserver(resize);
    observer.observe(canvas.current);
    L.imageOverlay(roads, bounds).addTo(map);

    const approach = [[-8,-164],[21,-145],[21,-135],[15,-121],[1,-110],
      [-13,-100],[-20,-70],[-19,-55],[-15,-22],[-17,-6],[0,-4]];
    L.polyline(approach.map(([x,y]) => [-y,x]), {
      color: '#ffdc9c', weight: 3, dashArray: '3 7', interactive: false,
    }).addTo(map);

    const areaLabels = areas.map(([lat, lng, , label]) => {
      const link = document.createElement('a');
      link.textContent = label;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.href = 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(lat + ',' + lng);
      link.title = label + ' ഗൂഗിൾ മാപ്സിൽ തിരയുക';
      L.DomEvent.disableClickPropagation(link);
      return L.marker(project(lat, lng), {
        interactive: false, keyboard: false, zIndexOffset: 500,
        icon: L.divIcon({
          className: 'area-label',
          iconSize: [0, 0], html: link,
        }),
      }).addTo(map);
    });

    const labels = landmarks.map(([lat, lng, , label], index) => {
      const link = document.createElement('a');
      link.textContent = label;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.href = 'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(lat + ',' + lng);
      link.title = label + ' ഗൂഗിൾ മാപ്സിൽ തിരയുക';
      L.DomEvent.disableClickPropagation(link);
      return L.marker(project(lat, lng), {
        interactive: false, keyboard: false,
        icon: L.divIcon({
          className: index === 0 ? 'street-label market-label' : 'street-label',
          iconSize: [0, 0], html: link,
        }),
      }).addTo(map);
    });

    const pin = L.marker(center, {
      title: temple.nameMl, alt: temple.nameMl, zIndexOffset: 2000,
      icon: L.divIcon({
        className: 'temple-pin', iconSize: [42,54], iconAnchor: [21,54],
        html: '<div><span>നല്ലായണി<small>ക്ഷേത്രം</small></span><i></i></div>',
      }),
    }).addTo(map);
    pin.on('click', () => map.setView(center, Math.max(1, map.getZoom())));
    const updateLabels = () => {
      // Leaflet positions are pixels. Compare labels in their unscaled coordinates.
      const factor = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      canvas.current.style.setProperty('--marker-scale', factor);
      const scale = map.getZoomScale(map.getZoom(), 0) / factor;
      const size = map.getSize().divideBy(factor);
      const occupied = [[-137,-74,25,5]];

      // Place nearby area/locality labels first so they always stay prominent.
      areaLabels.forEach((marker) => {
        const { lat, lng } = marker.getLatLng();
        const x = lng - center[1];
        const y = center[0] - lat;
        const left = x * scale - 48;
        const top = y * scale - 14;
        const point = map.latLngToContainerPoint(marker.getLatLng()).divideBy(factor);
        const clipped = point.x < 32 || point.x > size.x - 32 ||
          point.y < 16 || point.y > size.y - 24;
        const hidden = clipped || occupied.some(([l,t,r,b]) => left < r && left+96 > l && top < b && top+28 > t);
        const el = marker.getElement();
        if (el) {
          el.classList.toggle('under-heading', point.x + 48 > size.x - Math.max(110, size.x * .24) && point.y < size.y * .45);
          el.style.display = hidden ? 'none' : '';
        }
        if (!hidden) occupied.push([left,top,left+96,top+28]);
      });

      labels.forEach((marker, index) => {
        const { lat, lng } = marker.getLatLng();
        const x = lng - center[1];
        const y = center[0] - lat;
        const left = x * scale - 55;
        const top = y * scale + (index === 0 ? -44 : 6);
        const point = map.latLngToContainerPoint(marker.getLatLng()).divideBy(factor);
        const clipped = point.x < 36 || point.x > size.x - 36 ||
          point.y < (index === 0 ? 44 : 0) || point.y > size.y - (index === 0 ? 0 : 48);
        const hidden = clipped || occupied.some(([l,t,r,b]) => left < r && left+110 > l && top < b && top+48 > t);
        const el = marker.getElement();
        if (el) {
          el.classList.toggle('under-heading', point.x + 55 > size.x - Math.max(110, size.x * .24) && point.y < size.y * .45);
          el.style.display = hidden ? 'none' : '';
        }
        if (!hidden) occupied.push([left,top,left+110,top+48]);
      });
    };
    map.on('zoomend moveend resize', updateLabels);
    updateLabels();
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const escape = e => { if (e.key === 'Escape') setExpanded(false); };
    window.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', escape);
    };
  }, [expanded]);

  return (
    <div lang="ml" className={'street-map' + (expanded ? ' is-expanded' : '')}>
      <div ref={canvas} className="street-canvas" role="region" aria-label="നല്ലായണി ക്ഷേത്രത്തിന്റെ സമീപപ്രദേശങ്ങളുടെ ഭൂപടം" />
      <div className="street-heading">സന്നിധാന<br />വഴി<small>വേങ്കടമ്പ്</small></div>
      <div className="street-tools">
        <button aria-label="വലുതാക്കുക" onClick={() => mapRef.current.zoomIn(0.5)}><Plus /></button>
        <button aria-label="ചെറുതാക്കുക" onClick={() => mapRef.current.zoomOut(0.5)}><Minus /></button>
        <button aria-label="ക്ഷേത്രം മധ്യത്തിൽ കാണിക്കുക" onClick={() => { mapRef.current.setView(center, Math.log2(Math.min(canvas.current.clientWidth / 690, canvas.current.clientHeight / 600)), { animate: false }); explored.current = false; setExploring(false); }}><Crosshair /></button>
        <button aria-label={expanded ? 'പൂർണസ്ക്രീൻ അടയ്ക്കുക' : 'പൂർണസ്ക്രീനിൽ കാണുക'} onClick={() => setExpanded(!expanded)}>
          {expanded ? <Minimize /> : <Maximize />}
        </button>
      </div>
      <a className="street-directions" href={temple.googleMapsUrl} target="_blank" rel="noopener noreferrer">
        <Navigation size={16} /> ഗൂഗിൾ മാപ്സ്
      </a>
      <a className="street-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
        &copy; OpenStreetMap സംഭാവകർ
      </a>
    </div>
  );
}
