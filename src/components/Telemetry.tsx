import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import type { TelemetryStats } from '../types';

const Telemetry: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.1 });
  const isVisible = !!entry?.isIntersecting;

  const [stats, setStats] = useState<TelemetryStats>({
    speed: 0,
    rpm: '0',
    throttle: '0%',
    brake: false,
    gear: 0,
    ers: false
  });

  // Generate highly realistic F1 lap data once
  const trackData = useMemo(() => {
    const sData: number[] = [];
    const tData: number[] = [];
    const bData: number[] = [];
    
    // Simulating a lap with 4 major braking zones
    let currentSpeed = 100;
    
    for (let i = 0; i < 400; i++) {
      // Zone 1: Straight
      if (i < 80) {
        currentSpeed += (340 - currentSpeed) * 0.05; // ease out accelerate
        tData.push(1);
        bData.push(0);
      } 
      // Heavy Braking Turn 1
      else if (i >= 80 && i < 100) {
        currentSpeed -= (currentSpeed - 80) * 0.15; // sharp brake
        tData.push(0);
        bData.push(1);
      }
      // Sector 2: Technical corners
      else if (i >= 100 && i < 200) {
        const target = 160 + Math.sin(i * 0.1) * 40;
        currentSpeed += (target - currentSpeed) * 0.1;
        tData.push(Math.max(0.2, Math.sin(i * 0.1)));
        bData.push(Math.sin(i * 0.1) < -0.5 ? 1 : 0);
      }
      // Back straight
      else if (i >= 200 && i < 320) {
        currentSpeed += (360 - currentSpeed) * 0.04;
        tData.push(1);
        bData.push(0);
      }
      // Final chicane
      else {
        const target = 120 + Math.sin(i * 0.2) * 20;
        currentSpeed += (target - currentSpeed) * 0.2;
        tData.push(Math.max(0, Math.sin(i * 0.2)));
        bData.push(Math.sin(i * 0.2) < 0 ? 1 : 0);
      }
      
      // Add micro-vibrations (deterministic to satisfy lint purity rules)
      sData.push(currentSpeed + Math.sin(i * 1.5) * 0.75);
    }
    return { sData, tData, bData };
  }, []);

  const gridCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const createGridCache = useCallback((w: number, h: number) => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.strokeStyle = 'rgba(255,255,255,0.03)';
    ctx.lineWidth = 1;
    for(let i=0; i<w; i+=40) { ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i,h); ctx.stroke(); }
    for(let i=0; i<h; i+=30) { ctx.beginPath(); ctx.moveTo(0,i); ctx.lineTo(w,i); ctx.stroke(); }
    
    return canvas;
  }, []);

  const drawLoop = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, time: number) => {
    ctx.clearRect(0, 0, w, h);

    // Draw cached grid
    if (gridCanvasRef.current) {
      ctx.drawImage(gridCanvasRef.current, 0, 0);
    }

    const speedData = trackData.sData;
    const throttleData = trackData.tData;
    const brakeData = trackData.bData;

    // Smooth scroll offset
    const offset = Math.floor(time * 12) % speedData.length;
    
    // Speed Trace
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(225,6,0,0.8)';
    ctx.lineWidth = 2;
    for(let i=0; i<w; i++) {
      const idx = (offset + Math.floor(i * (speedData.length / w))) % speedData.length;
      const y = h - (speedData[idx]) / 380 * h;
      if(i===0) ctx.moveTo(i,y); else ctx.lineTo(i,y);
    }
    ctx.stroke();

    // Speed Fill
    ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.closePath();
    const grad = ctx.createLinearGradient(0,0,0,h);
    grad.addColorStop(0, 'rgba(225,6,0,0.15)');
    grad.addColorStop(1, 'rgba(225,6,0,0)');
    ctx.fillStyle = grad;
    ctx.fill();

    // Throttle Trace
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(0,255,100,0.5)';
    ctx.lineWidth = 1.5;
    for(let i=0; i<w; i++) {
      const idx = (offset + Math.floor(i * (speedData.length / w))) % speedData.length;
      const y = h - throttleData[idx] * h * 0.6;
      if(i===0) ctx.moveTo(i,y); else ctx.lineTo(i,y);
    }
    ctx.stroke();

    // Brake markers
    ctx.fillStyle = 'rgba(0,150,255,0.3)';
    for(let i=0; i<w; i+=4) {
      const idx = (offset + Math.floor(i * (speedData.length / w))) % speedData.length;
      if(brakeData[idx] > 0) {
        ctx.fillRect(i, h-20, 3, 20);
      }
    }

    // Cursor Line
    const cx = w * 0.7;
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4,4]);
    ctx.moveTo(cx,0); ctx.lineTo(cx,h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Data point
    const ci = (offset + Math.floor(cx * (speedData.length / w))) % speedData.length;
    const cy = h - (speedData[ci]) / 380 * h;
    
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI*2); ctx.fillStyle = '#e10600'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI*2); ctx.strokeStyle = 'rgba(225,6,0,0.4)'; ctx.lineWidth=1; ctx.stroke();

    // Labels
    ctx.font = '10px "JetBrains Mono"';
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillText('SPEED', 10, 16);
    ctx.fillStyle = 'rgba(0,255,100,0.4)';
    ctx.fillText('THROTTLE', 80, 16);
    ctx.fillStyle = 'rgba(0,150,255,0.4)';
    ctx.fillText('BRAKE', 170, 16);

    // Only update React state every 200ms to avoid excessive re-renders
    if (time - lastUpdateRef.current >= 0.2) {
      lastUpdateRef.current = time;
      const sv = Math.floor(speedData[ci]);
      const rv = sv > 50 ? 8000 + Math.floor(sv * 25) : 4000 + Math.floor(sv * 40);
      const th = Math.floor(throttleData[ci] * 100);
      const br = brakeData[ci] > 0;
      const g = Math.max(1, Math.min(8, Math.floor(sv / 42)));
      const ers = th > 85;

      setStats({
        speed: sv,
        rpm: rv.toLocaleString(),
        throttle: `${th}%`,
        brake: br,
        gear: g,
        ers: ers
      });
    }
  }, [trackData]);

  useEffect(() => {
    if (!canvasRef.current || !isVisible) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        const w = parent.clientWidth - 48;
        const h = 250;
        canvas.width = w;
        canvas.height = h;
        gridCanvasRef.current = createGridCache(w, h);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      time += 0.016; // 60fps delta
      drawLoop(ctx, canvas.width, canvas.height, time);
      animRef.current = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
      }
    };
  }, [isVisible, drawLoop, createGridCache]);

  const statsEntry = useIntersectionObserver(containerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isOnceVisible = !!statsEntry?.isIntersecting;

  return (
    <section ref={containerRef} id="telemetry" className="py-[60px] md:py-[100px] px-6 md:px-20 bg-[#0a0a0a] relative overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 pointer-events-none before:content-[''] before:absolute before:inset-0 before:bg-[repeating-linear-gradient(0deg,transparent,transparent_49px,rgba(255,255,255,0.03)_49px,rgba(255,255,255,0.03)_50px),repeating-linear-gradient(90deg,transparent,transparent_49px,rgba(255,255,255,0.03)_49px,rgba(255,255,255,0.03)_50px)]" />
      
      <div className={`flex justify-between items-end mb-10 relative z-10 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isOnceVisible ? 'opacity-100 translate-y-0' : ''}`}>
        <div>
          <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5">
            <span className="w-[30px] h-[1px] bg-red-600" />
            Live Telemetry
          </div>
          <h2 className="font-['Bebas_Neue'] text-[clamp(36px,4vw,56px)] tracking-[3px] leading-none">
            REAL-TIME <span className="text-red-600">DATA</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 font-['JetBrains_Mono'] text-[11px] text-red-600 tracking-[2px]">
          <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" /> LIVE FEED
        </div>
      </div>

      <div className={`relative z-10 bg-black/40 border border-white/5 p-6 overflow-hidden mb-[1px] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] delay-100 origin-left ${isOnceVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}>
        <div className="absolute top-3 right-4 font-['JetBrains_Mono'] text-[10px] text-white/20 tracking-[2px]">
          LAP 47/56
        </div>
        <canvas ref={canvasRef} className="w-full h-[250px] block" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[1px] bg-white/5 relative z-10">
        {[
          { val: stats.speed, lbl: 'Speed KM/H' },
          { val: stats.rpm, lbl: 'Engine RPM' },
          { val: stats.throttle, lbl: 'Throttle' },
          { val: stats.brake ? 'ON' : 'OFF', lbl: 'Brake', color: stats.brake ? 'text-[#0096ff]' : 'text-white' },
          { val: stats.gear, lbl: 'Gear' },
          { val: stats.ers ? 'ON' : 'OFF', lbl: 'ERS Deploy', color: stats.ers ? 'text-red-600' : 'text-white/30' }
        ].map((item, i) => (
          <div 
            key={i} 
            className={`bg-[#0a0a0a] p-5 text-center transition-all duration-700 ease-out ${isOnceVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: `${300 + i * 100}ms` }}
          >
            <div className={`font-['JetBrains_Mono'] text-xl mb-1 ${item.color || 'text-white'}`}>{item.val}</div>
            <div className="text-[9px] tracking-[2px] uppercase text-white/20">{item.lbl}</div>
          </div>
        ))}
      </div>

      {/* Hidden ARIA Live region for accessibility */}
      <div className="sr-only" aria-live="polite">
        {stats.speed > 330 ? 'Vehicle reaching top speed.' : ''}
        {stats.brake ? 'Heavy braking detected.' : ''}
        {stats.gear === 8 ? 'Final gear reached.' : ''}
      </div>
    </section>
  );
};

export default React.memo(Telemetry);
