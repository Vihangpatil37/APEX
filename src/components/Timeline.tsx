import { useRef, useState, useEffect, useCallback } from 'react';
import type { FC, MouseEvent as ReactMouseEvent, TouchEvent as ReactTouchEvent } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useMagnetic } from '../hooks/useMagnetic';
import type { SeasonEvent } from '../types';

const events: SeasonEvent[] = [
  { id: 'r01', year: 'R01', name: 'BAHRAIN GP', loc: 'Sakhir — March 2', res: 'P1 — WIN' },
  { id: 'r02', year: 'R02', name: 'SAUDI GP', loc: 'Jeddah — March 9', res: 'P2 — PODIUM' },
  { id: 'r03', year: 'R03', name: 'AUSTRALIA GP', loc: 'Melbourne — March 23', res: 'P1 — WIN' },
  { id: 'r04', year: 'R04', name: 'JAPAN GP', loc: 'Suzuka — April 6', res: 'P1 — WIN' },
  { id: 'r05', year: 'R05', name: 'CHINA GP', loc: 'Shanghai — April 20', res: 'P3 — PODIUM' },
  { id: 'r06', year: 'R06', name: 'MIAMI GP', loc: 'Miami — May 4', res: 'UPCOMING' },
  { id: 'r07', year: 'R07', name: 'IMOLA GP', loc: 'Imola — May 18', res: 'UPCOMING' },
  { id: 'r08', year: 'R08', name: 'MONACO GP', loc: 'Monte Carlo — May 25', res: 'UPCOMING' },
  { id: 'r09', year: 'R09', name: 'SPAIN GP', loc: 'Barcelona — June 1', res: 'UPCOMING' },
  { id: 'r10', year: 'R10', name: 'CANADA GP', loc: 'Montreal — June 15', res: 'UPCOMING' }
];

const TimelineEvent: FC<{ 
  ev: SeasonEvent, 
  isActive: boolean, 
  onClick: (id: string, el: HTMLDivElement) => void,
  index: number,
  isVisible: boolean
}> = ({ ev, isActive, onClick, index, isVisible }) => {
  const ref = useMagnetic<HTMLDivElement>(0.1);
  
  return (
    <div 
      ref={ref}
      onClick={(e) => onClick(ev.id, e.currentTarget)}
      className={`flex-none w-[280px] px-6 relative transition-all duration-700 hover:-translate-y-1 group hover-trigger scroll-snap-align-start opacity-0 translate-x-20 ${isActive ? 'active' : ''} ${isVisible ? 'opacity-100 translate-x-0' : ''}`}
      style={{ 
        cursor: 'inherit',
        transitionDelay: `${index * 100}ms`
      }}
    >
      <div className={`w-3.5 h-3.5 border-2 rounded-full mx-auto mt-[54px] relative z-[2] transition-all duration-300 pointer-events-none ${isActive ? 'border-red-600 bg-red-600 shadow-[0_0_16px_rgba(225,6,0,0.35)]' : 'border-white/20 bg-black group-hover:border-red-600 group-hover:bg-red-600 group-hover:shadow-[0_0_16px_rgba(225,6,0,0.35)]'}`} />
      <div className="mt-8 pointer-events-none">
        <div className={`font-['Bebas_Neue'] text-5xl tracking-[2px] mb-2 transition-colors duration-300 ${isActive ? 'text-red-600' : 'text-white/10 group-hover:text-red-600'}`}>
          {ev.year}
        </div>
        <div className="font-['Bebas_Neue'] text-xl tracking-[2px] mb-1 text-white">
          {ev.name}
        </div>
        <div className="text-[11px] tracking-[2px] uppercase text-white/20 mb-3">
          {ev.loc}
        </div>
        <div className={`inline-block font-['JetBrains_Mono'] text-xs px-2.5 py-1 border transition-colors ${ev.res.includes('WIN') ? 'text-red-600 bg-red-600/10 border-red-600/20' : ev.res.includes('PODIUM') ? 'text-blue-400 bg-blue-400/10 border-blue-400/20' : 'text-white/40 bg-white/5 border-white/10'}`}>
          {ev.res}
        </div>
      </div>
    </div>
  );
};

const Timeline: FC = () => {
  const [activeId, setActiveId] = useState('r01');
  const [scrollProgress, setScrollProgress] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  
  const entry = useIntersectionObserver(headerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  // Drag-to-scroll state
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);
  const [cursor, setCursor] = useState<'grab' | 'grabbing'>('grab');
  const hasDragged = useRef(false);

  const onMouseDown = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    hasDragged.current = false;
    dragStartX.current = e.clientX;
    scrollStartLeft.current = trackRef.current.scrollLeft;
    setCursor('grabbing');
    // Prevent text selection while dragging
    e.preventDefault();
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 4) hasDragged.current = true;
    trackRef.current.scrollLeft = scrollStartLeft.current - dx;
  }, []);

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    setCursor('grab');
  }, []);

  // Touch support
  const touchStartX = useRef(0);
  const touchScrollLeft = useRef(0);

  const onTouchStart = useCallback((e: ReactTouchEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    touchStartX.current = e.touches[0].clientX;
    touchScrollLeft.current = trackRef.current.scrollLeft;
    hasDragged.current = false;
  }, []);

  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!trackRef.current) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 4) hasDragged.current = true;
    trackRef.current.scrollLeft = touchScrollLeft.current - dx;
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    
    const track = trackRef.current;
    if (track) {
      track.addEventListener('touchmove', onTouchMove, { passive: true });
      
      const handleScroll = () => {
        const progress = (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 100;
        setScrollProgress(isNaN(progress) ? 0 : progress);
      };
      
      track.addEventListener('scroll', handleScroll, { passive: true });
      // Initial calculation
      handleScroll();
      
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        track.removeEventListener('touchmove', onTouchMove);
        track.removeEventListener('scroll', handleScroll);
      };
    }
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [onMouseMove, onMouseUp, onTouchMove]);

  const handleEventClick = (id: string, el: HTMLDivElement) => {
    // Only trigger click if user wasn't dragging
    if (hasDragged.current) return;
    setActiveId(id);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: el.offsetLeft - trackRef.current.clientWidth / 2 + el.clientWidth / 2,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="timeline" className="py-20 md:py-[140px] bg-black relative overflow-hidden">
      <div 
        ref={headerRef} 
        className="px-6 md:px-20 mb-[60px]"
      >
        <div className={`inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
          <span className="w-[30px] h-[1px] bg-red-600" />
          Race Calendar
        </div>
        <div className="flex items-end justify-between">
          <h2 className={`font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-100 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
            THE <span className="text-red-600">SEASON</span>
          </h2>
          {/* Drag hint */}
          <div className={`hidden md:flex items-center gap-2 text-[10px] tracking-[2px] uppercase text-white/20 font-['JetBrains_Mono'] opacity-0 transition-all duration-1000 ease-out delay-300 ${isVisible ? 'opacity-100' : ''}`}>
            <svg width="16" height="10" viewBox="0 0 16 10" fill="none" className="text-white/20">
              <path d="M1 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Drag to explore
          </div>
        </div>
      </div>

      <div 
        ref={trackRef}
        className="relative overflow-x-auto overflow-y-hidden px-6 md:px-20 pb-10 scrollbar-none [scrollbar-width:none] [-webkit-overflow-scrolling:touch] select-none snap-x snap-mandatory"
        style={{ cursor }}
        data-cursor="drag"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        <div className="flex gap-0 min-w-max relative before:content-[''] before:absolute before:top-[60px] before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent">
          {events.map((ev, i) => (
            <TimelineEvent 
              key={ev.id} 
              ev={ev} 
              isActive={activeId === ev.id} 
              onClick={handleEventClick} 
              index={i}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div className="px-6 md:px-20 mt-2 flex items-center gap-3">
        <div className="h-[2px] flex-1 bg-white/5 overflow-hidden">
          <div 
            className="h-full bg-red-600 transition-none"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
};

export default Timeline;
