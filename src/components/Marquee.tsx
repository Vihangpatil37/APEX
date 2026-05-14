import React, { useState, useEffect } from 'react';

const Marquee: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);
  const items = [
    "FORMULA 1 2025 SEASON",
    "RACE WEEKEND LIVE",
    "1050+ BHP HYBRID POWER",
    "372 KM/H TOP SPEED",
    "PRECISION ENGINEERING",
    "PUSHING THE LIMITS"
  ];

  return (
    <div 
      className={`py-3.5 bg-red-600 overflow-hidden relative z-[100] group transition-all duration-1000 ease-out ${mounted ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
      style={{ WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)' }}
    >
      <div className="flex w-max animate-[marq_30s_linear_infinite] group-hover:[animation-play-state:paused]">
        {[...items, ...items, ...items].map((item, index) => (
          <span 
            key={index} 
            className="font-['Bebas_Neue'] text-xs md:text-sm tracking-[3px] md:tracking-[4px] text-white whitespace-nowrap px-6 md:px-10 flex items-center gap-6 md:gap-10 hover-trigger"
          >
            {item}
            <span className="text-[8px] opacity-50">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
