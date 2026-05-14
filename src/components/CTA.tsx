import React, { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useMagnetic } from '../hooks/useMagnetic';

const CTA: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.2, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;
  const mag1 = useMagnetic(0.2);
  const mag2 = useMagnetic(0.2);

  return (
    <section ref={containerRef} id="cta" className="relative py-[140px] md:py-[180px] px-6 md:px-20 bg-black text-center overflow-hidden">
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[linear-gradient(var(--red)_1px,transparent_1px),linear-gradient(90deg,var(--red)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[700px] md:h-[700px] bg-[radial-gradient(circle,rgba(225,6,0,0.1)_0%,transparent_60%)] pointer-events-none animate-[ctaGlow_4s_ease-in-out_infinite_alternate]" />
      
      <div className="relative z-10 flex flex-col items-center">
        <div className={`flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-6 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
          <span className="w-[30px] h-[1px] bg-red-600" />
          Join The Grid
          <span className="w-[30px] h-[1px] bg-red-600" />
        </div>
        
        <h2 className={`font-['Bebas_Neue'] text-[clamp(48px,7vw,100px)] tracking-[5px] leading-none mb-6 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] delay-100 ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-10'}`}>
          <span className="block glitch w-fit mx-auto" data-text="READY TO">READY TO</span>
          <span className="block glitch w-fit mx-auto text-red-600" data-text="RACE?">RACE?</span>
        </h2>
        
        <p className={`text-[15px] text-white/30 max-w-[500px] mx-auto mb-11 leading-[1.8] font-light opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
          Step inside the world of Formula 1. Get exclusive access to engineering insights, live telemetry, and behind-the-scenes content.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            ref={mag1} 
            href="#newsletter" 
            className={`inline-flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white py-4 px-10 text-[11px] font-bold tracking-[2.5px] uppercase transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] clip-skew hover:shadow-[0_12px_40px_rgba(225,6,0,0.35)] hover-trigger relative overflow-hidden group ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <span className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-500 ease-out group-hover:left-full" />
            Get Access <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </a>
          <a 
            ref={mag2} 
            href="#features" 
            className={`inline-flex items-center justify-center gap-2.5 bg-transparent text-white py-4 px-10 text-[11px] font-bold tracking-[2.5px] uppercase border border-white/20 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/40 hover-trigger relative overflow-hidden group ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            style={{ transitionDelay: '400ms' }}
          >
            <span className="absolute inset-0 bg-white/5 transform scale-x-0 origin-left transition-transform duration-400 ease-out group-hover:scale-x-100" />
            <span className="relative z-10">Learn More</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
