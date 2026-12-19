// IDs follow the supplied collection. Item 20 was removed by request.
const captions = [
  'ക്ഷേത്രപരിസരം', 'ക്ഷേത്രവഴി', 'പ്രഭാതദൃശ്യം', 'തിരുമുറ്റം', 'ക്ഷേത്രസമുച്ചയം',
  'പ്രഭാതവെളിച്ചം', 'മരങ്ങൾക്കിടയിൽ', 'പുലർവേള', 'ക്ഷേത്രദൃശ്യം', 'പച്ചപ്പിനിടയിൽ',
  'ദീപസ്തംഭം', 'പൂജാവേള', 'ആചാരങ്ങൾ', 'ക്ഷേത്രച്ചടങ്ങ്', 'ആകാശക്കാഴ്ച',
  'പച്ചപ്പും ക്ഷേത്രവും', 'പഴയകാല സ്മരണകൾ', 'പഴയകാല ചിത്രം', 'പൂജയൊരുക്കം', 'പൂജാചടങ്ങുകൾ',
  null, 'ദീപവിന്യാസം', 'ദീപാലങ്കാരം', 'ദീപം തെളിയിക്കൽ', 'ദീപശോഭ',
  'തിരിനാളങ്ങൾ', 'ആരാധന', 'പുഷ്പാലങ്കാരം', 'പൂജാമണ്ഡപം', 'ഭക്തജനങ്ങൾ',
  'അലങ്കാരം', 'ദീപനിരകൾ', 'ദീപപ്രഭ', 'ക്ഷേത്രാങ്കണം', 'തിരുസ്വരൂപം',
  'ഉത്സവവെളിച്ചം', 'ശ്രീ അയ്യപ്പൻ', 'ചടങ്ങുകൾ', 'പൂജയ്ക്കുള്ള ഒരുക്കങ്ങൾ', 'ദീപസ്തംഭത്തിനു സമീപം',
  'സമർപ്പണം', 'പൂജാദൃശ്യങ്ങൾ', 'ആകാശദൃശ്യം', 'ദർശനവേള', 'ക്ഷേത്രശിഖരം',
  'അനുഗ്രഹം', 'പൂജാവേള', 'ക്ഷേത്രനട', 'ദീപസ്തംഭം', 'ശിലകൾ',
  'സന്ധ്യയിൽ', 'ദീപസമർപ്പണം', 'ഭക്തിസാന്ദ്രം', 'ദീപങ്ങൾ തെളിയുമ്പോൾ', 'കൂട്ടപ്രാർത്ഥന',
  'വഴിപാടുകൾ', 'പൂജയ്ക്കുള്ള പാത്രങ്ങൾ', 'ഒരുക്കങ്ങൾ', 'പൂജാവിധികൾ', 'പൂജാമണ്ഡപം',
  'ഉത്സവരാത്രി', 'പൂജാദ്രവ്യങ്ങൾ', 'രാത്രിക്കാഴ്ചകൾ', 'ഉത്സവക്കാഴ്ചകൾ', 'തിരുസന്നിധി',
];

const shared = {
  0: 'grounds', 3: 'courtyard', 5: 'sunlight', 10: 'lamp', 17: 'archive',
  22: 'flame', 27: 'flowers', 32: 'lights', 36: 'ayyappa', 41: 'pooja',
  42: 'temple-tour', 51: 'festival', 61: 'offerings', 63: 'aerial',
};
const files = import.meta.glob(['../../assets/previews/*.mp4', '../../assets/gallery/**/*.{webp,mp4}', '../../assets/temple/*.{webp,mp4}', '!../../assets/temple/drone-loop.*'],
  { eager: true, query: '?url', import: 'default' });

const featured = [3, 36, 51, 27, 42, 63, 17, 10, 32, 41, 5, 22, 61, 19, 0, 30, 35, 64, 62, 52];
const remaining = captions.map((_, id) => id).filter(id => captions[id] && !featured.includes(id));
export const collection = [...featured, ...remaining].map(id => {
  const path = shared[id] ? '../../assets/temple/' + shared[id] : '../../assets/gallery/' + id;
  return {
    id, title: captions[id], image: files[path + '.webp'], video: files[path + '.mp4'],
    preview: files['../../assets/previews/' + id + '.mp4'],
    thumb: files['../../assets/gallery/thumb/' + id + '.webp'],
    portrait: [36, 62, 63].includes(id),
  };
});
export const highlights = collection.slice(0, featured.length);
