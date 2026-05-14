import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../hooks/useAnimatedCounter';
import type { DriverProfile } from '../types';

const DriverStat: React.FC<{ target: number; label: string; parentRef: React.RefObject<HTMLDivElement | null> }> = ({ target, label, parentRef }) => {
  const { count } = useAnimatedCounter(target, 2000, 0.1, parentRef);
  return (
    <div className="flex flex-col">
      <div className="font-['Bebas_Neue'] text-2xl text-white">{Math.floor(count)}</div>
      <div className="text-[9px] tracking-[2px] uppercase text-white/20">{label}</div>
    </div>
  );
};

const DriverCard: React.FC<DriverProfile> = ({ number, name, role, image, stats, delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const entry = useIntersectionObserver(ref, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  useEffect(() => {
    if (!ref.current || !imgRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -2;
    const ry = ((x - cx) / cx) * 2;
    
    gsap.to(ref.current, {
      rotateX: rx,
      rotateY: ry,
      scale: 1.01,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  return (
    <div 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden cursor-pointer bg-[#111] min-h-[380px] md:min-h-[480px] flex flex-col justify-end transition-all duration-500 hover-trigger group opacity-0 translate-y-10 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 z-[1] overflow-hidden">
        <picture>
          <source srcSet={image.replace(/\.(jpg|jpeg|png)$/, '.webp')} type="image/webp" />
          <img 
            ref={imgRef}
            src={image} 
            alt="" 
            role="presentation"
            loading="lazy"
            className="w-full h-[120%] object-cover filter brightness-30 contrast-110 grayscale-[40%] transition-all duration-600 group-hover:brightness-45 group-hover:grayscale-0 group-hover:scale-105 scale-110 -top-[10%] relative" 
          />
        </picture>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 z-[1]" />
      
      <span className="font-['Bebas_Neue'] text-[120px] text-[rgba(225,6,0,0.08)] absolute top-5 right-7 leading-none z-[2]">
        {number}
      </span>
      
      <div className="relative z-[2] p-6 md:p-10">
        <h3 className="font-['Bebas_Neue'] text-[42px] tracking-[3px] mb-1">{name}</h3>
        <div className="text-[11px] tracking-[3px] uppercase text-red-600 mb-4">{role}</div>
        
        <div className="flex gap-6">
          {stats.map((stat, i) => (
            <DriverStat key={i} target={parseFloat(stat.val)} label={stat.lbl} parentRef={ref} />
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-red-600 scale-x-0 origin-left transition-transform duration-500 z-[3] group-hover:scale-x-100" />
    </div>
  );
};

const Drivers: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(headerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  return (
    <section id="drivers" className="py-20 md:py-[140px] px-6 md:px-20 bg-[#0a0a0a] relative overflow-hidden">
      <div 
        ref={headerRef}
        className={`mb-10 md:mb-20 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}
      >
        <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5">
          <span className="w-[30px] h-[1px] bg-red-600" />
          Elite Pilots
        </div>
        <h2 className="font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none mb-5">
          THE <span className="text-red-600">DRIVERS</span>
        </h2>
        <p className="text-[15px] text-white/30 max-w-[500px] leading-[1.8] font-light">
          Only the world's most gifted racers earn the right to command these machines. Precision, courage, and split-second decision making.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
        <DriverCard 
          number="16"
          name="M. VERSTAPPEN"
          role="1st Driver — World Champion"
          image="/images/f1-driver.jpg"
          stats={[
            { val: '63', lbl: 'Wins' },
            { val: '40', lbl: 'Poles' },
            { val: '4', lbl: 'Titles' }
          ]}
        />
        <DriverCard 
          number="11"
          name="L. HAMILTON"
          role="2nd Driver — 7x World Champion"
          image="/images/f1-hero.jpg"
          delay={200}
          stats={[
            { val: '103', lbl: 'Wins' },
            { val: '104', lbl: 'Poles' },
            { val: '7', lbl: 'Titles' }
          ]}
        />
      </div>
    </section>
  );
};

export default Drivers;
