import React from 'react';

const EnvironmentCard = ({ isDay }) => {
  return (
    <div className="hero-environment-card hidden lg:flex flex-col rounded-xl p-5 backdrop-blur-sm transition-all duration-500 w-64"
         style={{ 
           backgroundColor: 'rgba(38, 24, 16, 0.42)', 
           border: '1px solid rgba(216, 164, 58, 0.42)' 
         }}>
      
      <div className="border-b border-[rgba(216,164,58,0.3)] pb-3 mb-3">
        <h3 className="text-[#D8A43A] text-sm font-bold tracking-[0.15em] uppercase mb-1">
          {isDay ? 'Morning Mode' : 'Night Mode'}
        </h3>
        <p className="text-[#FAF7F0] text-xs opacity-80">
          {isDay ? '5:00 AM – 5:30 PM' : '5:30 PM – 5:00 AM'}
        </p>
      </div>

      <ul className="text-[#FAF7F0] text-sm space-y-2 opacity-90">
        {isDay ? (
          <>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Sunlight
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Moving Clouds
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Birds
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Floating Petals
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Morning Music
            </li>
          </>
        ) : (
          <>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Moon & Stars
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Twinkling Stars
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Fireflies
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Lamp Flicker
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D8A43A]"></span> Evening Music
            </li>
          </>
        )}
      </ul>
    </div>
  );
};

export default EnvironmentCard;
