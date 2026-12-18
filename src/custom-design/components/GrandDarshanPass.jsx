import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Sparkles, QrCode, Printer } from 'lucide-react';
import { GRAND_TEMPLE_INFO } from '../data/grandTempleData';

export default function GrandDarshanPass({ isOpen, onClose }) {
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    slot: 'morning',
    count: '1',
    nakshatra: '',
  });
  const [passData, setPassData] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const passNo = `NDS-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;
    const pass = {
      ...formData,
      passNo,
      issuedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    };
    setPassData(pass);
    setStep('pass');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex overflow-y-auto items-start [&>*]:my-auto justify-center p-4 bg-black/75 backdrop-blur-md font-malayalam">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-2xl bg-[#FAF7F0] border-4 border-[#6B1F1F] rounded-3xl p-6 sm:p-10 shadow-2xl my-8"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2.5 rounded-full bg-[#E8D9B5]/40 text-[#4A332B] hover:bg-[#D8A43A]/30 transition-colors z-20"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="text-center mb-8">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#6B1F1F] text-[#F5C255] font-serif font-bold text-xl mb-3 border border-[#F5C255] shadow-md">
                ॐ
              </span>
              <p className="text-xs font-serif text-[#B87418] font-bold">
                ദർശന മുൻകൂർ രജിസ്ട്രേഷൻ
              </p>
              <h3 className="text-2xl sm:text-4xl font-bold font-serif text-[#6B1F1F] mt-1">
                {GRAND_TEMPLE_INFO.nameMl}
              </h3>
              <p className="text-xs font-serif text-[#4A332B]/70 mt-1">
                സന്നിധാന ദർശനത്തിനായി മുൻകൂട്ടി വിവരങ്ങൾ രേഖപ്പെടുത്തുക
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-serif text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A332B] mb-1">
                    ഭക്തന്റെ പൂർണ്ണ പേര് *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ശ്രീ / ശ്രീമതി..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A332B] mb-1">
                    മൊബൈൽ നമ്പർ *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A332B] mb-1">
                    ദർശന തീയതി *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A332B] mb-1">
                    ആളുകളുടെ എണ്ണം *
                  </label>
                  <select
                    value={formData.count}
                    onChange={(e) => setFormData({ ...formData, count: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20].map((n) => (
                      <option key={n} value={n}>
                        {n} വ്യക്തി
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A332B] mb-1.5">
                  ദർശന സമയം തിരഞ്ഞെടുക്കുക *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-colors ${
                      formData.slot === 'morning'
                        ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A]'
                        : 'bg-white text-[#4A332B] border-[#D8A43A]/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="slot"
                      value="morning"
                      checked={formData.slot === 'morning'}
                      onChange={() => setFormData({ ...formData, slot: 'morning' })}
                      className="hidden"
                    />
                    <Clock className="w-4 h-4 text-[#F5C255]" />
                    <div>
                      <div className="font-bold text-xs">പ്രഭാത ദർശനം</div>
                      <div className="text-[0.6875rem] opacity-85">05:00 AM – 07:00 AM (ശനി/വിശേഷം: 08:30 AM)</div>
                    </div>
                  </label>

                  <label
                    className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-colors ${
                      formData.slot === 'evening'
                        ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#D8A43A]'
                        : 'bg-white text-[#4A332B] border-[#D8A43A]/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="slot"
                      value="evening"
                      checked={formData.slot === 'evening'}
                      onChange={() => setFormData({ ...formData, slot: 'evening' })}
                      className="hidden"
                    />
                    <Clock className="w-4 h-4 text-[#F5C255]" />
                    <div>
                      <div className="font-bold text-xs">സായാഹ്ന ദർശനം</div>
                      <div className="text-[0.6875rem] opacity-85">05:00 PM – 07:00 PM</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A332B] mb-1">
                  ജന്മ നക്ഷത്രം
                </label>
                <input
                  type="text"
                  value={formData.nakshatra}
                  onChange={(e) => setFormData({ ...formData, nakshatra: e.target.value })}
                  placeholder="ഉദാ: ഉത്രം, രോഹിണി..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#D8A43A]/50 bg-white text-[#4A332B] outline-none focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-6 py-4 rounded-2xl bg-[#6B1F1F] hover:bg-[#4A1414] text-[#FAF7F0] border border-[#F5C255] font-serif font-bold text-sm flex items-center justify-center gap-2 shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-transform"
              >
                <Sparkles className="w-4 h-4 text-[#F5C255]" />
                <span>ദർശന പാസ്സ് തയ്യാറാക്കുക</span>
              </button>
            </form>
          </div>
        ) : (
          <div>
            <div className="bg-[#6B1F1F] text-[#FAF7F0] rounded-2xl p-6 sm:p-8 border-2 border-[#F5C255] shadow-2xl relative overflow-hidden mb-6">
              <div className="absolute top-2 right-4 text-8xl text-white/5 font-serif pointer-events-none">ॐ</div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-[#F5C255]/40 text-center sm:text-left">
                <div>
                  <span className="text-[0.6875rem] font-serif text-[#F5C255] font-bold">
                    ഔദ്യോഗിക ഡിജിറ്റൽ ദർശന പാസ്സ്
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold font-serif text-[#FAF7F0]">
                    {GRAND_TEMPLE_INFO.nameMl}
                  </h4>
                </div>

                <div className="w-16 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <QrCode className="w-full h-full text-[#6B1F1F]" />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 my-6 font-serif text-xs">
                <div>
                  <span className="text-[#F5C255]/80 block mb-0.5">പാസ്സ് നമ്പർ:</span>
                  <span className="font-mono font-bold text-sm text-white">{passData.passNo}</span>
                </div>
                <div>
                  <span className="text-[#F5C255]/80 block mb-0.5">ഭക്തന്റെ പേര്:</span>
                  <span className="font-bold text-sm text-white">{passData.name}</span>
                </div>
                <div>
                  <span className="text-[#F5C255]/80 block mb-0.5">ദർശന തീയതി:</span>
                  <span className="font-bold text-sm text-white">{passData.date}</span>
                </div>
                <div>
                  <span className="text-[#F5C255]/80 block mb-0.5">സമയം:</span>
                  <span className="font-bold text-sm text-white">
                    {passData.slot === 'morning' ? 'പ്രഭാതം (05:00 AM - 07:00 AM / ശനി 08:30 AM)' : 'സായാഹ്നം (05:00 PM - 07:00 PM)'}
                  </span>
                </div>
                <div>
                  <span className="text-[#F5C255]/80 block mb-0.5">വ്യക്തികൾ:</span>
                  <span className="font-bold text-sm text-white">{passData.count} വ്യക്തി</span>
                </div>
                <div>
                  <span className="text-[#F5C255]/80 block mb-0.5">നക്ഷത്രം:</span>
                  <span className="font-bold text-sm text-white">{passData.nakshatra || 'ബാധകമല്ല'}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F5C255]/30 flex flex-col sm:flex-row items-center justify-between text-xs font-serif text-[#F5C255] text-center sm:text-left gap-2">
                <span>സ്വാമിയേ ശരണം അയ്യപ്പാ! അങ്ങയുടെ ദർശനം അനുഗ്രഹപ്രദമാകട്ടെ.</span>
                <span className="text-[0.625rem] text-white/70">ഇഷ്യൂ ചെയ്ത സമയം: {passData.issuedAt}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handlePrint}
                className="px-5 py-2.5 rounded-xl bg-[#6B1F1F] text-[#FAF7F0] font-serif font-bold text-xs flex items-center gap-2 hover:bg-[#4A1414] transition-colors shadow-md"
              >
                <Printer className="w-4 h-4 text-[#F5C255]" />
                <span>പാസ്സ് പ്രിന്റ് ചെയ്യുക</span>
              </button>
              <button
                onClick={() => {
                  setStep('form');
                  onClose();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#E8D9B5]/40 text-[#4A332B] font-serif font-bold text-xs hover:bg-[#D8A43A]/30 transition-colors border border-[#D8A43A]/30"
              >
                പൂർത്തിയായി
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
