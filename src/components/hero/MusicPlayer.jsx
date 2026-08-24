import React, { useState, useEffect } from 'react';
import { SkipBack, Play, Pause, SkipForward, Music } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const MusicPlayer = ({ isDay, audioRef }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [audioRef]);

  const togglePlay = () => {
    if (audioRef?.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.error("Autoplay blocked or failed:", error);
            setIsPlaying(false);
          });
        }
      }
    }
  };

  const trackName = isDay ? 'Morning Suprabhatham' : 'Evening Ayyappa Bhajan';

  return (
    <div className="hero-music-player flex items-center justify-between gap-4 rounded-xl p-3 sm:p-4 backdrop-blur-md"
         style={{ 
           backgroundColor: 'rgba(38, 24, 16, 0.55)', 
           border: '1px solid rgba(216, 164, 58, 0.42)' 
         }}>
      
      <div className="flex items-center gap-2 sm:gap-3">
        <div className={`text-[#D8A43A] ${isPlaying && !shouldReduceMotion ? 'animate-pulse' : ''}`}>
          <Music size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] sm:text-xs text-[#D8A43A] uppercase tracking-wider font-semibold">Now Playing</span>
          <span className="text-sm sm:text-base text-[#FAF7F0] font-medium truncate max-w-[120px] sm:max-w-[200px]" title={trackName}>
            {trackName}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 ml-2 sm:ml-4">
        <button 
          aria-label="Previous track"
          className="text-[#D8A43A] hover:text-[#FAF7F0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#D8A43A] rounded-full p-1"
        >
          <SkipBack size={18} className="sm:w-5 sm:h-5" fill="currentColor" />
        </button>
        <button 
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="text-[#D8A43A] hover:text-[#FAF7F0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#D8A43A] rounded-full p-2 bg-[rgba(216,164,58,0.1)] hover:bg-[rgba(216,164,58,0.2)]"
        >
          {isPlaying ? (
            <Pause size={24} className="sm:w-6 sm:h-6" fill="currentColor" />
          ) : (
            <Play size={24} className="sm:w-6 sm:h-6" fill="currentColor" />
          )}
        </button>
        <button 
          aria-label="Next track"
          className="text-[#D8A43A] hover:text-[#FAF7F0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#D8A43A] rounded-full p-1"
        >
          <SkipForward size={18} className="sm:w-5 sm:h-5" fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;
