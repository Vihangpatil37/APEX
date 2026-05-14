import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

const MetricItem: React.FC<{ label: string; value: number; delay: number; isVisible: boolean; parentRef: React.RefObject<HTMLDivElement | null> }> = ({ label, value, delay, isVisible, parentRef }) => {
  const { count } = useAnimatedCounter(value, 2000, 0.1, parentRef);
  
  return (
    <div 
      className={`flex flex-col gap-2 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex justify-between items-center">
        <span className="text-xs font-medium tracking-[1.5px] uppercase text-white/60">{label}</span>
        <span className="font-['Bebas_Neue'] text-xl text-red-600">{Math.floor(count)}%</span>
      </div>
      <div className="w-full h-[3px] bg-white/5 relative overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-red-900 via-red-600 to-red-500 relative transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ 
            width: isVisible ? `${value}%` : '0%',
            transformOrigin: 'left',
            transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
            transitionDelay: `${delay + 200}ms`
          }}
        >
          <div className="absolute right-0 -top-[2px] w-[2px] h-[7px] bg-white shadow-[0_0_6px_rgba(225,6,0,0.35)]" />
        </div>
      </div>
    </div>
  );
};

const Performance: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  useEffect(() => {
    if (!containerRef.current || !imgRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  const metrics = [
    { label: 'Power Delivery', value: 98, delay: 200 },
    { label: 'Aerodynamic Efficiency', value: 95, delay: 300 },
    { label: 'Mechanical Grip', value: 92, delay: 400 },
    { label: 'Energy Recovery', value: 88, delay: 500 },
    { label: 'Tire Management', value: 85, delay: 600 },
  ];

  return (
    <section id="performance" ref={containerRef} className="py-[80px] md:py-[140px] px-6 md:px-20 bg-black relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] md:gap-[80px] items-center">
        
        <div className={`relative opacity-0 translate-y-10 transition-all duration-1000 ease-out overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
          <picture>
            <source srcSet="/images/f1-cockpit.webp" type="image/webp" />
            <img ref={imgRef} src="/images/f1-cockpit.jpg" alt="" role="presentation" loading="lazy" className="w-full h-[300px] md:h-[520px] object-cover filter brightness-40 contrast-115 scale-125 -top-10 relative" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-red-600/10" />
          <div className="absolute -bottom-4 -right-4 w-[90px] h-[90px] md:w-[110px] md:h-[110px] bg-red-600 flex flex-col items-center justify-center clip-skew shadow-[0_0_40px_rgba(225,6,0,0.35)]">
            <span className="font-['Bebas_Neue'] text-3xl md:text-[34px] text-white leading-none">P1</span>
            <span className="text-[7px] tracking-[2px] uppercase text-white mt-1">Position</span>
          </div>
        </div>

        <div>
          <div className={`inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <span className="w-[30px] h-[1px] bg-red-600" />
            Raw Performance
          </div>
          
          <h2 className={`font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none mb-5 opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            <span className="block glitch w-fit" data-text="PUSHING">PUSHING</span>
            <span className="block glitch w-fit" data-text="THE LIMITS">THE <span className="text-red-600">LIMITS</span></span>
          </h2>
          
          <p className={`text-[15px] text-white/30 leading-[1.8] font-light mb-10 opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            Performance isn't just about straight-line speed. It's the harmony of power, grip, agility, and aerodynamic efficiency working as one.
          </p>

          <div className="flex flex-col gap-7">
            {metrics.map((metric, i) => (
              <MetricItem 
                key={i} 
                label={metric.label} 
                value={metric.value} 
                delay={metric.delay} 
                isVisible={isVisible} 
                parentRef={containerRef}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Performance;
