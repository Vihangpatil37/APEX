import React, { useEffect, useState, useRef, useCallback } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'drag' | 'target'>('default');
  const requestRef = useRef<number>(null);

  const mouse = useRef({ x: 0, y: 0 });
  const delayedMouse = useRef({ x: 0, y: 0 });
  const trailMouse = useRef({ x: 0, y: 0 });

  const onMouseMove = useCallback((e: MouseEvent) => {
    mouse.current = { x: e.clientX, y: e.clientY };
    if (dotRef.current) {
      dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0) translate(-50%, -50%)`;
    }
  }, []);

  const animateRef = useRef<() => void>(() => {});

  const animate = useCallback(() => {
    delayedMouse.current.x += (mouse.current.x - delayedMouse.current.x) * 0.15;
    delayedMouse.current.y += (mouse.current.y - delayedMouse.current.y) * 0.15;

    trailMouse.current.x += (mouse.current.x - trailMouse.current.x) * 0.08;
    trailMouse.current.y += (mouse.current.y - trailMouse.current.y) * 0.08;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${delayedMouse.current.x}px, ${delayedMouse.current.y}px, 0) translate(-50%, -50%)`;
    }

    if (trailRef.current) {
      trailRef.current.style.transform = `translate3d(${trailMouse.current.x}px, ${trailMouse.current.y}px, 0) translate(-50%, -50%)`;
    }

    requestRef.current = requestAnimationFrame(animateRef.current);
  }, []);

  useEffect(() => {
    animateRef.current = animate;
  }, [animate]);

  const onMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const closestTrigger = target.closest('[data-cursor]');
    
    if (closestTrigger) {
      const state = closestTrigger.getAttribute('data-cursor') as 'default' | 'hover' | 'drag' | 'target' | null;
      setCursorState(state || 'hover');
      return;
    }

    if (
      target.tagName.toLowerCase() === 'a' ||
      target.tagName.toLowerCase() === 'button' ||
      target.closest('a') ||
      target.closest('button') ||
      target.classList.contains('hover-trigger')
    ) {
      setCursorState('hover');
    } else {
      setCursorState('default');
    }
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 768 || 'ontouchstart' in window) return;

    document.body.style.cursor = 'none';
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate, onMouseMove, onMouseOver]);

  return (
    <>
      <div 
        ref={cursorRef} 
        className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hidden md:flex items-center justify-center ${
          cursorState === 'hover' ? 'w-16 h-16 opacity-40 bg-red-600/20 border-[1px] border-red-600' : 
          cursorState === 'drag' ? 'w-20 h-20 bg-white/5 border-[1px] border-white/20 rounded-[20%]' :
          cursorState === 'target' ? 'w-12 h-12 bg-red-600/40 border-[2px] border-red-600 mix-blend-normal' :
          'w-10 h-10 border-[1.5px] border-red-600 mix-blend-difference'
        }`}
      >
        {cursorState === 'drag' && (
          <span className="font-['Bebas_Neue'] text-[10px] tracking-[2px] text-white/40">DRAG</span>
        )}
        {cursorState === 'target' && (
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
        )}
      </div>
      <div 
        ref={dotRef} 
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-red-600 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block transition-transform duration-200 ${cursorState !== 'default' ? 'scale-0' : 'scale-100'}`}
        style={{ transition: 'transform 0.3s ease' }}
      />
      <div 
        ref={trailRef} 
        className="fixed top-0 left-0 w-1 h-1 bg-red-600/40 rounded-full pointer-events-none z-[9998] mix-blend-difference hidden md:block"
        style={{ transition: 'none' }}
      />
    </>
  );
};

export default React.memo(CustomCursor);
