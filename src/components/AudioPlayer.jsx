import React, { useState, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Using a gentle meditative bell / ambient tone or audio stream
  // Since we don't have local mp3 files, we can synthesize a gentle web audio oscillator bell or use a public domain audio chime
  const togglePlay = () => {
    if (!audioRef.current) {
      // Create a web audio ambient bell sound or toggle HTML audio
      const audioElem = new Audio('https://actions.google.com/sounds/v1/ambiences/temple_bell_ring.ogg');
      audioElem.loop = true;
      audioRef.current = audioElem;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log("Audio play blocked or error:", err);
        // Fallback or alert user
      });
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={togglePlay}
        className="flex items-center gap-2 bg-maroon text-gold border-2 border-gold/40 px-4 py-3 rounded-full shadow-gold hover:bg-maroon-dark transition-all duration-300 group"
        title="ക്ഷേത്ര മണിനാദം / അന്തരീക്ഷ സംഗീതം"
      >
        <span className="relative flex h-3 w-3">
          {isPlaying && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75"></span>}
          <span className={`relative inline-flex rounded-full h-3 w-3 ${isPlaying ? 'bg-saffron' : 'bg-gold'}`}></span>
        </span>
        {isPlaying ? (
          <>
            <Volume2 className="w-5 h-5 animate-pulse text-gold" />
            <span className="text-xs font-medium hidden sm:inline">മണിനാദം നിർത്തുവിൻ</span>
          </>
        ) : (
          <>
            <Music className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
            <span className="text-xs font-medium hidden sm:inline">ക്ഷേത്ര ശബ്ദം കേൾക്കൂ</span>
          </>
        )}
      </button>
    </div>
  );
}
