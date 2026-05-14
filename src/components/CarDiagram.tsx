import React, { useRef, useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Hotspot: React.FC<{
  top: string;
  left: string;
  title: string;
  desc: string;
  stat: string;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}> = ({ top, left, title, desc, stat, isActive, onHover, onLeave }) => {
  return (
    <div 
      className="absolute w-7 h-7 z-10 cursor-pointer -translate-x-1/2 -translate-y-1/2 group"
      style={{ top, left }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className={`w-7 h-7 border-[1.5px] border-red-600 rounded-full relative transition-transform duration-300 ${isActive ? 'scale-150 opacity-30' : 'animate-[hotspotPulse_2s_infinite]'}`}>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-red-600 rounded-full shadow-[0_0_10px_rgba(225,6,0,0.35)] transition-all ${isActive ? 'scale-150' : ''}`} />
      </div>
      
      <div className={`absolute bottom-[calc(100%+16px)] left-1/2 -translate-x-1/2 bg-[#0a0a0a]/95 backdrop-blur-md border border-red-600/20 p-4 w-[220px] transition-all duration-300 pointer-events-none ${isActive ? 'opacity-100 visible -translate-y-1' : 'opacity-0 invisible translate-y-2'}`}>
        <div className="font-['Bebas_Neue'] text-lg tracking-[1px] text-red-600 mb-1">{title}</div>
        <div className="text-[11px] text-white/40 leading-[1.6]">{desc}</div>
        <div className="font-['JetBrains_Mono'] text-xs text-white mt-2 pt-2 border-t border-white/5">
          {stat}
        </div>
      </div>
    </div>
  );
};

const CarDiagram: React.FC = () => {
  const [activeSpot, setActiveSpot] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  const spots = [
    { top: '22%', left: '18%', title: 'FRONT WING', desc: 'Multi-element wing generating 35% of total downforce with adjustable flap angles', stat: '▸ 35% Downforce' },
    { top: '35%', left: '45%', title: 'AIRBOX', desc: 'Ram-air intake feeding the turbocharger at pressures 50% above ambient', stat: '▸ +50% Pressure' },
    { top: '40%', left: '62%', title: 'POWER UNIT', desc: '1.6L V6 turbo hybrid with ERS-K and ERS-H energy recovery systems', stat: '▸ 1,050+ BHP' },
    { top: '55%', left: '80%', title: 'REAR WING & DRS', desc: 'Drag Reduction System opens flap to reduce drag by 20% on straights', stat: '▸ -20% Drag' },
    { top: '68%', left: '40%', title: 'FLOOR & DIFFUSER', desc: 'Ground-effect floor generates 60% of total downforce through venturi tunnels', stat: '▸ 60% Downforce' },
  ];

  return (
    <section id="diagram" ref={containerRef} className="py-20 md:py-[140px] px-6 md:px-20 bg-black relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-10 md:gap-[60px] items-center">
        
        <div className={`relative aspect-video bg-[#111] border border-white/5 overflow-hidden opacity-0 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : ''}`}>
          <img src="/images/f1-detail.jpg" alt="F1 Car Diagram" className="w-full h-full object-cover filter brightness-40 contrast-125" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#111_100%)]" />
          
          {spots.map((spot, i) => (
            <Hotspot 
              key={i}
              {...spot}
              isActive={activeSpot === i}
              onHover={() => setActiveSpot(i)}
              onLeave={() => setActiveSpot(null)}
            />
          ))}
        </div>

        <div className="md:pl-5">
          <div className={`inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-4 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <span className="w-[30px] h-[1px] bg-red-600" />
            Interactive Anatomy
          </div>
          
          <h2 className={`font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none mb-4 opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <span className="block glitch w-fit mx-auto md:mx-0" data-text="EXPLORE EVERY">EXPLORE EVERY</span>
            <span className="block glitch w-fit mx-auto md:mx-0" data-text="COMPONENT"><span className="text-red-600">COMPONENT</span></span>
          </h2>
          
          <p className={`text-[15px] text-white/30 leading-[1.8] font-light mb-9 opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            Hover over the hotspots to discover the engineering behind each system. Over 14,000 individual parts working in perfect harmony.
          </p>
          
          <div className={`flex flex-col gap-4 opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            {spots.map((spot, i) => (
              <div 
                key={i}
                className={`flex items-center gap-3.5 p-3.5 px-4 md:px-[18px] bg-[#111] border transition-all duration-300 cursor-pointer hover-trigger ${activeSpot === i ? 'border-[rgba(225,6,0,0.3)] bg-[#1a1a1a]' : 'border-white/5 hover:border-[rgba(225,6,0,0.3)] hover:bg-[#1a1a1a]'}`}
                onMouseEnter={() => setActiveSpot(i)}
                onMouseLeave={() => setActiveSpot(null)}
              >
                <span className={`w-2 h-2 bg-red-600 shrink-0 transition-shadow duration-300 ${activeSpot === i ? 'shadow-[0_0_12px_rgba(225,6,0,0.35)]' : 'group-hover:shadow-[0_0_12px_rgba(225,6,0,0.35)]'}`} />
                <span className="text-xs tracking-[1.5px] uppercase text-white/60 flex-1">{spot.title.split('&')[0]}</span>
                <span className="font-['JetBrains_Mono'] text-[13px] text-red-600">{spot.stat.replace('▸ ', '')}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CarDiagram;
