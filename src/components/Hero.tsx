import { useEffect, useRef, useMemo, memo } from 'react';
import { ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { useMagnetic } from '../hooks/useMagnetic';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SketchfabEmbed from './SketchfabEmbed';
import type { TitleLine } from '../types';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mag1 = useMagnetic(0.2);
  const mag2 = useMagnetic(0.2);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Pre-split title for GSAP stagger
  const titleLines: TitleLine[] = useMemo(() => [
    { text: "BORN", color: "text-white" },
    { text: "FOR", color: "text-red-600 drop-shadow-[0_0_60px_rgba(225,6,0,0.35)]" },
    { text: "SPEED", color: "text-white" }
  ], []);


  // GSAP animations for text
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(".hero-tag, .hero-letter, .hero-subtitle, .hero-actions, .hero-side-data", {
          y: 0,
          x: 0,
          opacity: 1,
          rotationX: 0
        });
        return;
      }

      const tl = gsap.timeline({ delay: 0.2 });
      
      tl.fromTo(".hero-tag", 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
      // Staggered letters for more realistic cinematic reveal
      .fromTo(".hero-letter",
        { y: 100, opacity: 0, rotationX: -90 },
        { y: 0, opacity: 1, rotationX: 0, duration: 1.2, stagger: 0.02, ease: "expo.out" },
        "-=0.4"
      )
      .fromTo(".hero-subtitle",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(".hero-actions",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(".hero-side-data",
        { x: 20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );
      
      // Parallax effect on image
      gsap.to(".hero-bg-img", {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={containerRef} id="hero" className="relative h-screen min-h-[750px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-[4] opacity-50 pointer-events-none">
        <SketchfabEmbed className="w-full h-full" />
      </div>
      
      <div className="absolute inset-0 z-[2] overflow-hidden">
        <picture>
          <source srcSet="/images/f1-hero.webp" type="image/webp" />
          <img 
            src="/images/f1-hero.jpg" 
            alt="" 
            role="presentation"
            fetchPriority="high"
            className="hero-bg-img w-full h-[120%] object-cover scale-110 -top-[10%] relative filter brightness-25 contrast-115 saturate-50"
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.5)_35%,rgba(0,0,0,0.15)_55%,rgba(0,0,0,0.6)_80%,rgba(0,0,0,0.95)_100%)]" />
      </div>
      
      <div className="absolute -bottom-[30%] -right-[15%] w-[70%] h-[70%] bg-[radial-gradient(ellipse,rgba(225,6,0,0.12)_0%,transparent_65%)] z-[3] pointer-events-none" />
      <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] bg-[radial-gradient(ellipse,rgba(225,6,0,0.06)_0%,transparent_60%)] z-[3] pointer-events-none" />
      <div className="absolute inset-0 z-[5] pointer-events-none shadow-[inset_0_0_200px_60px_rgba(0,0,0,0.8)]" />
      
      {/* Corners */}
      <div className="hidden md:block absolute top-20 left-10 w-16 h-16 border-t border-l border-white/10 z-10 pointer-events-none" />
      <div className="hidden md:block absolute bottom-20 right-10 w-16 h-16 border-b border-r border-white/10 z-10 pointer-events-none" />
      
      <div className="relative z-10 px-6 md:px-20 max-w-[950px]">
        <div className="hero-tag inline-flex items-center gap-2.5 bg-red-600/10 border border-red-600/20 py-2 px-5 mb-8 text-[10px] font-bold tracking-[3px] uppercase text-red-600 clip-skew-sm">
          <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_rgba(225,6,0,0.35)]" />
          2025 Season — Live
        </div>
        
        <h1 className="font-['Bebas_Neue'] text-[clamp(68px,10vw,150px)] leading-[0.9] tracking-[5px] mb-7 [perspective:1000px]">
          {titleLines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <span className={`inline-block ${line.color}`}>
                {line.text.split('').map((char, j) => (
                  <span key={j} className="hero-letter inline-block origin-bottom">{char === ' ' ? '\u00A0' : char}</span>
                ))}
              </span>
            </div>
          ))}
        </h1>
        
        <p className="hero-subtitle text-[15px] leading-[1.8] text-white/40 max-w-[480px] mb-11 font-light">
          Where precision engineering meets raw power. Experience the pinnacle of motorsport technology — every millisecond counts.
        </p>
        
        <div className="hero-actions flex flex-col sm:flex-row gap-4">
          <a ref={mag1} href="#showcase" className="inline-flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white py-4 px-10 text-[11px] font-bold tracking-[2.5px] uppercase transition-all duration-300 clip-skew hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(225,6,0,0.35)] hover-trigger relative overflow-hidden group">
            <span className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-500 ease-out group-hover:left-full" />
            Explore Performance <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </a>
          <a ref={mag2} href="#features" className="inline-flex items-center justify-center gap-2.5 bg-transparent text-white py-4 px-10 text-[11px] font-bold tracking-[2.5px] uppercase border border-white/20 transition-colors duration-300 hover:border-white/40 hover-trigger relative overflow-hidden group">
            <span className="absolute inset-0 bg-white/5 transform scale-x-0 origin-left transition-transform duration-400 ease-out group-hover:scale-x-100" />
            <span className="relative z-10">View Engineering</span>
          </a>
        </div>
      </div>
      
      {/* Side Data */}
      <div className="hero-side-data hidden lg:flex absolute right-20 top-1/2 -translate-y-1/2 z-10 flex-col gap-6">
        {[
          { val: 'P1', lbl: 'Position' },
          { val: '1:18.4', lbl: 'Fastest Lap' },
          { val: '+3.2s', lbl: 'Gap to P2' },
          { val: 'LAP 47', lbl: 'of 56' }
        ].map((item, i) => (
          <div key={i} className="text-right">
            <div className="font-['Bebas_Neue'] text-[28px] text-red-600 tracking-[2px]">{item.val}</div>
            <div className="text-[9px] tracking-[3px] uppercase text-white/20">{item.lbl}</div>
          </div>
        ))}
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/20 text-[9px] tracking-[4px] uppercase animate-pulse">
        <span>Scroll</span>
        <div className="w-[1px] h-11 bg-gradient-to-b from-red-600 to-transparent animate-[scrollDown_2s_infinite]" />
      </div>
    </section>
  );
};

export default memo(Hero);
