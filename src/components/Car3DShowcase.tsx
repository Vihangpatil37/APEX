import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MousePointer2 } from 'lucide-react';
import SketchfabEmbed from './SketchfabEmbed';

const specs = [
  { id: 'overview', title: 'MCLAREN MP4/4', desc: 'The most dominant car in F1 history, driven by Ayrton Senna and Alain Prost.' },
  { id: 'aero', title: 'Legendary Aerodynamics', desc: 'Sleek, low-profile design optimized for the 1988 season regulations.' },
  { id: 'engine', title: 'Honda V6 Turbo', desc: 'The RA168E 1.5L V6 turbo engine, producing roughly 650-700 bhp.' },
  { id: 'safety', title: 'Classic Safety Cell', desc: 'The pinnacle of 80s safety engineering, built with carbon fiber and honeycomb.' },
  { id: 'tires', title: 'Vintage Slicks', desc: 'High-grip racing slicks designed for maximum cornering performance.' }
];

const Car3DShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);

  return (
    <section id="showcase-3d" className="relative min-h-screen bg-black py-20 overflow-hidden">
      {/* Background Embed */}
      <div className={`absolute inset-0 z-0 transition-opacity duration-700 ${isInteracting ? 'opacity-100' : 'opacity-60'}`}>
        <SketchfabEmbed className={`w-full h-full transition-all duration-700 ${isInteracting ? 'pointer-events-auto scale-100' : 'pointer-events-none scale-105 filter grayscale-[0.5]'}`} />
      </div>

      {!isInteracting && (
        <div className="absolute inset-0 z-1 flex items-center justify-center pointer-events-none">
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setIsInteracting(true)}
            className="pointer-events-auto group flex flex-col items-center gap-4 bg-black/40 backdrop-blur-md border border-white/10 px-8 py-6 clip-skew-sm hover:border-red-600 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-300">
              <MousePointer2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-[4px] uppercase text-white/60 group-hover:text-white">Click to Orbit 3D</span>
          </motion.button>
        </div>
      )}

      {isInteracting && (
        <button 
          onClick={() => setIsInteracting(false)}
          className="absolute top-10 right-10 z-20 bg-red-600 text-white px-4 py-2 font-['JetBrains_Mono'] text-[10px] tracking-[2px] uppercase clip-skew-sm hover:bg-red-500 transition-colors"
        >
          Exit Interaction
        </button>
      )}

      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-between pointer-events-none">
        <div className="max-w-xl pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5"
          >
            <span className="w-[30px] h-[1px] bg-red-600" />
            Historic Technical Analysis
          </motion.div>
          <h2 className="font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none text-white mb-10">
            THE <span className="text-red-600">SENNA</span> LEGACY
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end gap-10 pb-20">
          {/* Spec Info Panel */}
          <div className="w-full md:w-[400px] pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-black/60 backdrop-blur-xl border border-white/10 p-8 clip-skew-sm shadow-2xl"
              >
                <div className="text-red-600 font-['JetBrains_Mono'] text-xs mb-3 tracking-[2px]">SPEC {activeIndex + 1}</div>
                <h3 className="font-['Bebas_Neue'] text-3xl text-white tracking-[2px] mb-4">{specs[activeIndex].title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  {specs[activeIndex].desc}
                </p>
                <button className="flex items-center gap-2 text-white text-[10px] font-bold tracking-[2px] uppercase hover:text-red-600 transition-colors">
                  View Specs <ChevronRight className="w-3 h-3" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex gap-2 pointer-events-auto">
            {specs.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-12 h-12 flex items-center justify-center border transition-all duration-300 ${
                  i === activeIndex ? 'bg-red-600 border-red-600 text-white' : 'bg-black/40 border-white/10 text-white/40 hover:border-white/30'
                }`}
              >
                <span className="font-['JetBrains_Mono'] text-xs">{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none" />
    </section>
  );
};

export default Car3DShowcase;
