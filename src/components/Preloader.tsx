import { useEffect, useRef } from 'react';
import type { FC } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let p = 0;
    let isPageLoaded = false;

    const checkLoad = () => {
      if (document.readyState === 'complete') {
        isPageLoaded = true;
      }
    };

    window.addEventListener('load', checkLoad);
    checkLoad();

    const interval = setInterval(() => {
      // Slower progress as it gets closer to 100, unless page is loaded
      const increment = isPageLoaded ? Math.random() * 15 + 5 : Math.random() * 5 + 1;
      p += increment;
      
      if (p >= 100) {
        if (isPageLoaded) {
          p = 100;
          clearInterval(interval);
          
          const tl = gsap.timeline({
            onComplete: () => onComplete()
          });

          tl.to(sweepRef.current, {
            xPercent: 100,
            duration: 0.6,
            ease: "power2.inOut"
          })
          .to(containerRef.current, {
            opacity: 0,
            duration: 0.8,
            ease: "power2.inOut"
          }, "-=0.2");
        } else {
          p = 99; // Hold at 99 until page is actually loaded
        }
      }
      
      if (barRef.current) barRef.current.style.width = `${p}%`;
      if (pctRef.current) pctRef.current.textContent = `${Math.floor(p)}%`;
    }, 100);

    // Entrance animation
    gsap.from(logoRef.current, {
      scale: 0.9,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out"
    });

    return () => {
      clearInterval(interval);
      window.removeEventListener('load', checkLoad);
    };
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center"
    >
      <div 
        ref={logoRef}
        className="font-['Bebas_Neue'] text-6xl md:text-8xl tracking-[12px] text-white mb-10 relative"
      >
        <span className="relative z-10">APEX F1</span>
        <div 
          ref={sweepRef}
          className="absolute inset-0 bg-red-600 mix-blend-overlay -translate-x-full pointer-events-none" 
        />
      </div>
      
      <div className="w-[300px] h-[2px] bg-white/10 relative overflow-hidden">
        <div 
          ref={barRef}
          className="h-full w-0 bg-gradient-to-r from-red-600 to-red-500 transition-all duration-100 ease-out" 
        />
      </div>
      
      <div 
        ref={pctRef}
        className="font-['JetBrains_Mono'] text-[13px] text-red-600 mt-4 tracking-[3px]"
      >
        0%
      </div>
      
      <div className="text-[10px] tracking-[4px] text-white/20 mt-6 uppercase">
        Initializing Performance Systems
      </div>
    </div>
  );
};

export default Preloader;
