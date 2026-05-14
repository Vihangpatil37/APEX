import { useRef, useEffect } from 'react';
import type { FC } from 'react';
import gsap from 'gsap';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useMagnetic } from '../hooks/useMagnetic';
import type { FeatureItem } from '../types';

const FeatureCard: FC<FeatureItem> = ({ number, title, desc, tag, icon, delay = 0 }) => {
  const ref = useMagnetic<HTMLDivElement>(0.1);
  const entry = useIntersectionObserver(ref, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  useEffect(() => {
    if (isVisible && ref.current) {
      gsap.fromTo(ref.current, 
        { scale: 0.95, filter: 'blur(4px)', opacity: 0, y: 40 },
        { 
          scale: 1, 
          filter: 'blur(0px)', 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: 'power3.out',
          delay: delay / 1000 
        }
      );
    }
  }, [isVisible, delay, ref]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -6;
    const ry = ((x - cx) / cx) * 6;
    
    gsap.to(ref.current, {
      rotateX: rx,
      rotateY: ry,
      y: -6,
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
      y: 0,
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
      className="feature-card bg-[#111] p-10 md:p-[52px_40px] relative overflow-hidden transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer [transform-style:preserve-3d] hover:bg-[#1a1a1a] group opacity-0"
    >
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
      <div className="absolute bottom-0 left-0 w-0 h-full bg-gradient-to-r from-[rgba(225,6,0,0.03)] to-transparent transition-all duration-500 group-hover:w-full" />
      
      <span className="font-['Bebas_Neue'] text-7xl text-white/5 absolute top-2 right-4 leading-none transition-colors duration-500 group-hover:text-[rgba(225,6,0,0.06)]">
        {number}
      </span>
      
      <div className="w-[52px] h-[52px] border border-[rgba(225,6,0,0.3)] flex items-center justify-center mb-6 text-red-600 text-xl clip-skew-sm transition-all duration-300 bg-[rgba(225,6,0,0.03)] group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 group-hover:shadow-[0_0_20px_rgba(225,6,0,0.35)]">
        {icon}
      </div>
      
      <h3 className="font-['Bebas_Neue'] text-3xl tracking-[2px] mb-3 transition-colors duration-300 group-hover:text-red-600">
        {title}
      </h3>
      
      <p className="text-[13px] text-white/30 leading-[1.8] font-light relative z-10">
        {desc}
      </p>
      
      <span className="inline-block mt-4 text-[9px] tracking-[2px] uppercase text-white/20 border border-white/5 py-1 px-2.5 transition-all duration-300 group-hover:border-[rgba(225,6,0,0.3)] group-hover:text-red-600">
        {tag}
      </span>
    </div>
  );
};

const Features: FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(headerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  return (
    <section id="features" className="py-20 md:py-[140px] px-6 md:px-20 bg-black relative">
      <div 
        ref={headerRef} 
        className={`mb-20 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}
      >
        <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5">
          <span className="w-[30px] h-[1px] bg-red-600" />
          Engineering Excellence
        </div>
        <h2 className="font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none mb-5">
          <span className="block glitch w-fit mx-auto md:mx-0" data-text="PRECISION IN">PRECISION IN</span>
          <span className="block glitch w-fit mx-auto md:mx-0" data-text="EVERY DETAIL">EVERY <span className="text-red-600 text-gradient">DETAIL</span></span>
        </h2>
        <p className="text-[15px] text-white/30 max-w-[500px] leading-[1.8] font-light">
          Every component is engineered to the limit. From aerodynamics to power delivery, nothing is left to chance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-white/5">
        <FeatureCard 
          number="01" title="AERODYNAMICS" tag="3.5G Downforce" delay={0}
          desc="Over 1,000 CFD simulations per week. Each surface sculpted to maximize downforce while minimizing drag — generating over 3.5G of cornering force."
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>}
        />
        <FeatureCard 
          number="02" title="POWER UNIT" tag="50%+ Efficiency" delay={100}
          desc="The 1.6L V6 turbo hybrid delivers over 1,050 BHP with thermal efficiency exceeding 50% — the most efficient racing engine ever built."
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"/></svg>}
        />
        <FeatureCard 
          number="03" title="TELEMETRY" tag="300+ Channels" delay={200}
          desc="Over 300 live data channels streaming in real-time. Millisecond-precise analytics feeding strategy decisions that define race outcomes."
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>}
        />
        <FeatureCard 
          number="04" title="SAFETY CELL" tag="70G Impact Rated" delay={0}
          desc="Carbon fiber monocoque with impact resistance exceeding 70G. The halo device and survival cell form an impenetrable cockpit fortress."
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
        />
        <FeatureCard 
          number="05" title="HYBRID ERS" tag="160HP Electric" delay={100}
          desc="Kinetic and heat energy recovery systems delivering 160HP of electric boost. Energy deployment strategies that can make or break a race."
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
        />
        <FeatureCard 
          number="06" title="PIT STRATEGY" tag="<2s Pit Stop" delay={200}
          desc="AI-driven tire degradation models and fuel calculations. Sub-2-second pit stops executed with military precision and coordination."
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
        />
      </div>
    </section>
  );
};

export default Features;
