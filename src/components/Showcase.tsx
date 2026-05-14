import { useRef, useEffect } from 'react';

import { ChevronRight } from 'lucide-react';
import gsap from 'gsap';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import { useMagnetic } from '../hooks/useMagnetic';

const SpecItem: React.FC<{ 
  val: string; 
  unit: string; 
  lbl: string; 
  index: number; 
  isVisible: boolean; 
  parentRef: React.RefObject<HTMLDivElement | null> 
}> = ({ val, unit, lbl, index, isVisible, parentRef }) => {
  const { count } = useAnimatedCounter(parseFloat(val.replace(',', '')), 2000, 0.1, parentRef);
  const slideFromLeft = index % 2 === 0;
  
  return (
    <div 
      className={`p-5 bg-black/80 backdrop-blur-md hover:bg-black/90 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${slideFromLeft ? '-translate-x-10' : 'translate-x-10'}`}`}
      style={{ transitionDelay: `${300 + index * 100}ms` }}
    >
      <div className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-[1px] text-white mb-1">
        {val.includes('.') ? count.toFixed(1) : Math.floor(count).toLocaleString()}<span className="text-base text-red-600 ml-1">{unit}</span>
      </div>
      <div className="text-[10px] tracking-[2px] uppercase text-white/30">
        {lbl}
      </div>
    </div>
  );
};

const Showcase: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const entry = useIntersectionObserver(contentRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.2);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Ken Burns effect on scroll
    gsap.to('.showcase-img', {
      scale: 1.15,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    if (isVisible) {
      gsap.fromTo('.showcase-img', 
        { scale: 1.2, filter: 'blur(10px)' },
        { scale: 1.03, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }
      );
    }
  }, [isVisible]);

  return (
    <section ref={containerRef} id="showcase" className="relative p-0 bg-[#0a0a0a] overflow-hidden">
      <div className="relative h-[85vh] min-h-[650px] overflow-hidden group">
        <picture>
          <source srcSet="/images/f1-detail.webp" type="image/webp" />
          <img 
            src="/images/f1-detail.jpg" 
            alt="" 
            role="presentation"
            loading="lazy"
            className="showcase-img w-full h-[120%] object-cover scale-[1.03] -top-[10%] relative filter brightness-[0.35] contrast-125 saturate-50 transition-transform duration-[8s] group-hover:scale-105"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/70 to-[#0a0a0a]/85" />
        
        <div 
          ref={contentRef}
          className="absolute top-1/2 -translate-y-1/2 left-6 md:left-20 z-10 max-w-full md:max-w-[580px]"
        >
          <div className={`inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <span className="w-[30px] h-[1px] bg-red-600" />
            Performance Machine
          </div>
          
          <h2 className={`font-['Bebas_Neue'] text-[clamp(40px,5vw,76px)] tracking-[3px] leading-none mb-5 opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <span className="block glitch w-fit" data-text="ENGINEERED">ENGINEERED</span>
            <span className="block glitch w-fit" data-text="TO DOMINATE">TO <span className="text-red-600">DOMINATE</span></span>
          </h2>
          
          <p className={`text-sm text-white/40 leading-[1.8] mb-9 font-light opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            The ultimate expression of motorsport engineering. Every surface, every component, every system designed with a singular purpose — to cross the line first.
          </p>
          
          <div className="grid grid-cols-2 gap-[1px] bg-white/5 mb-9">
            {[
              { val: '1.6', unit: 'L', lbl: 'V6 Turbo Hybrid' },
              { val: '15000', unit: 'RPM', lbl: 'Max Engine Speed' },
              { val: '798', unit: 'KG', lbl: 'Minimum Weight' },
              { val: '3.5', unit: 'G', lbl: 'Cornering Force' },
            ].map((spec, i) => (
              <SpecItem 
                key={i} 
                val={spec.val} 
                unit={spec.unit} 
                lbl={spec.lbl} 
                index={i} 
                isVisible={isVisible} 
                parentRef={contentRef}
              />
            ))}
          </div>
          
          <a 
            ref={ctaRef}
            href="#technology" 
            className={`inline-flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white py-4 px-10 text-[11px] font-bold tracking-[2.5px] uppercase transition-all duration-700 clip-skew hover:shadow-[0_12px_40px_rgba(225,6,0,0.35)] hover-trigger relative overflow-hidden group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: '500ms' }}
          >
            <span className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-all duration-500 ease-out group-hover:left-full" />
            Full Specifications <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
