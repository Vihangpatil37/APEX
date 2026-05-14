import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Wind, CircleDot, Layout, Info } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import type { TechModule } from '../types';

const techData: TechModule[] = [
  {
    id: 0,
    title: "ERS-K SYSTEM",
    val: "160",
    unit: "HP Electric Boost",
    desc: "Kinetic energy recovery during braking, storing up to 2MJ per lap. Deployed strategically for overtaking and defense — the electric turbo revolution.",
    icon: <Zap className="w-5 h-5" />,
    top: "45%",
    left: "58%"
  },
  {
    id: 1,
    title: "DRS FLAP",
    val: "20",
    unit: "% Drag Reduction",
    desc: "Drag Reduction System opens the rear wing flap, reducing drag by up to 20%. The critical overtaking weapon that transforms race strategies.",
    icon: <Wind className="w-5 h-5" />,
    top: "32%",
    left: "82%"
  },
  {
    id: 2,
    title: "CARBON BRAKES",
    val: "5",
    unit: "G Deceleration Force",
    desc: "Carbon-ceramic brake discs operating at 1000°C, delivering 5G of deceleration. From 200 to 0 in just 2.9 seconds — physics-defying stopping power.",
    icon: <CircleDot className="w-5 h-5" />,
    top: "65%",
    left: "22%"
  },
  {
    id: 3,
    title: "GROUND EFFECT",
    val: "60",
    unit: "% Downforce from Floor",
    desc: "2022 regulations brought back ground-effect aerodynamics. The floor channels air at extreme velocity, creating massive suction — 60% of total downforce.",
    icon: <Layout className="w-5 h-5" />,
    top: "75%",
    left: "45%"
  }
];

const HotspotDot: React.FC<{
  top: string;
  left: string;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  label: string;
}> = ({ top, left, isActive, onHover, onLeave, label }) => {
  return (
    <div 
      className="absolute z-20 group cursor-pointer"
      style={{ top, left }}
      data-cursor="target"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onHover}
    >
      <div className={`relative w-4 h-4 flex items-center justify-center transition-all duration-300 ${isActive ? 'scale-125' : 'scale-100'}`}>
        <div className={`absolute inset-0 bg-red-600 rounded-full ${!isActive ? 'hotspot-pulse' : 'shadow-[0_0_20px_rgba(225,6,0,0.8)]'}`} />
        <div className="w-1.5 h-1.5 bg-white rounded-full z-10" />
      </div>
      
      {/* Tooltip Label */}
      <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-black/90 backdrop-blur-md border border-white/10 px-3 py-1.5 whitespace-nowrap transition-all duration-300 pointer-events-none ${isActive ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'}`}>
        <span className="font-['JetBrains_Mono'] text-[9px] tracking-[2px] text-white uppercase">{label}</span>
      </div>
    </div>
  );
};

const TechInfoPanel: React.FC<{ activeIndex: number | null }> = ({ activeIndex }) => {
  const activeTech = activeIndex !== null ? techData[activeIndex] : null;
  const { count } = useAnimatedCounter(activeTech ? parseFloat(activeTech.val) : 0, 1500, 0.1);

  return (
    <div className="h-full flex flex-col justify-center min-h-[350px] p-8 md:p-14 bg-[#111] relative overflow-hidden border border-white/5">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-600 to-transparent opacity-30" />
      <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-red-600 to-transparent opacity-10" />

      <AnimatePresence mode="wait">
        {activeIndex === null ? (
          <motion.div 
            key="default"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center animate-pulse bg-white/5">
              <Info className="w-6 h-6 text-red-600/50" />
            </div>
            <div>
              <h4 className="font-['Bebas_Neue'] text-2xl tracking-[2px] text-white/80 mb-2">AERODYNAMIC ANALYSIS</h4>
              <p className="text-[12px] text-white/30 font-['JetBrains_Mono'] tracking-[1px] max-w-[200px] leading-relaxed">
                HOVER OVER THE CAR TO EXPLORE INDIVIDUAL TECHNOLOGY MODULES
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key={activeIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-600 flex items-center justify-center text-white clip-skew-sm shadow-[0_0_20px_rgba(225,6,0,0.3)]">
                {activeTech?.icon}
              </div>
              <div>
                <h3 className="font-['Bebas_Neue'] text-3xl tracking-[2px] text-white">{activeTech?.title}</h3>
                <div className="text-[10px] tracking-[2px] text-red-600 uppercase font-bold">Tech Module Activated</div>
              </div>
            </div>

            <p className="text-[14px] text-white/40 leading-relaxed font-light">
              {activeTech?.desc}
            </p>

            <div className="pt-8 border-t border-white/10">
              <div className="flex items-baseline gap-3">
                <span className="font-['Bebas_Neue'] text-6xl text-red-600 leading-none">
                  {activeTech?.val.includes('.') ? count.toFixed(1) : Math.floor(count)}
                </span>
                <span className="text-[11px] text-white/30 tracking-[1.5px] uppercase font-['JetBrains_Mono']">
                  {activeTech?.unit}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Technology: React.FC = () => {
  const [activeTech, setActiveTech] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(headerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  const diagramEntry = useIntersectionObserver(diagramRef, { threshold: 0.1, freezeOnceVisible: true });
  const isDiagramVisible = !!diagramEntry?.isIntersecting;

  return (
    <section id="technology" ref={containerRef} className="py-20 md:py-[140px] px-6 md:px-20 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(225,6,0,0.05)_0%,transparent_60%)] pointer-events-none" />
      
      <div 
        ref={headerRef}
        className={`mb-16 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}
      >
        <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5">
          <span className="w-[30px] h-[1px] bg-red-600" />
          Cutting-Edge Tech
        </div>
        <h2 className="font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none mb-5">
          BEYOND<br/>THE <span className="text-red-600 text-gradient">LIMITS</span>
        </h2>
        <p className="text-[15px] text-white/30 max-w-[500px] leading-[1.8] font-light">
          The technology transfer from F1 to road cars is undeniable. These are the innovations shaping the future of mobility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-[1px] bg-white/5 mt-10">
        {/* Left Section: Diagram */}
        <div 
          ref={diagramRef}
          className={`relative bg-[#0a0a0a] overflow-hidden aspect-[16/10] flex items-center justify-center transition-all duration-1000 ease-out ${isDiagramVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(225,6,0,0.03)_0%,transparent_70%)]" />
          
          <img 
            src="/images/f1-tech-car.png" 
            alt="F1 Engineering Diagram" 
            className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.1] saturate-[0.9]"
          />

          {/* SVG Connection Lines (Desktop only) */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block overflow-visible">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {activeTech !== null && (
                <motion.path 
                  key={activeTech}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  d={`M ${techData[activeTech].left.replace('%', '')} ${techData[activeTech].top.replace('%', '')} L 100 ${techData[activeTech].top.replace('%', '')}`}
                  stroke="#e10600"
                  strokeWidth="0.15"
                  fill="none"
                  opacity="0.4"
                />
              )}
            </svg>
          </div>

          {/* Hotspots */}
          {techData.map((tech) => (
            <HotspotDot 
              key={tech.id}
              top={tech.top}
              left={tech.left}
              label={tech.title}
              isActive={activeTech === tech.id}
              onHover={() => setActiveTech(tech.id)}
              onLeave={() => setActiveTech(null)}
            />
          ))}
        </div>

        {/* Right Section: Info Panel */}
        <TechInfoPanel activeIndex={activeTech} />
      </div>
    </section>
  );
};

export default Technology;
