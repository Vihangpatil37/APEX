import React, { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Footer: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  return (
    <footer ref={containerRef} className="pt-[60px] pb-[30px] px-6 md:px-20 bg-[#0a0a0a] border-t border-white/5">
      <div className="flex flex-col md:flex-row justify-between items-start mb-[60px] gap-10">
        <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a href="#" className="flex items-center gap-3 no-underline group hover-trigger">
            <div className="w-10 h-10 bg-red-600 flex items-center justify-center font-['Bebas_Neue'] text-xl text-white clip-skew group-hover:scale-105 transition-transform">
              A
            </div>
            <span className="font-['Bebas_Neue'] text-2xl tracking-[5px] text-white">APEX F1</span>
          </a>
          <p className="text-[13px] text-white/30 max-w-[280px] leading-[1.7] mt-4 font-light">
            The pinnacle of motorsport engineering. Precision, performance, and passion — driven by the relentless pursuit of speed.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-10 sm:gap-20">
          {[
            { 
              title: 'Explore', 
              links: [
                { name: 'Engineering', href: '#features' },
                { name: 'Performance', href: '#showcase' },
                { name: 'Technology', href: '#technology' },
                { name: 'Drivers', href: '#drivers' }
              ] 
            },
            { 
              title: 'Company', 
              links: [
                { name: 'About', href: '#' },
                { name: 'Careers', href: '#' },
                { name: 'Press', href: '#' },
                { name: 'Contact', href: '#' }
              ] 
            },
            { 
              title: 'Legal', 
              links: [
                { name: 'Privacy', href: '#' },
                { name: 'Terms', href: '#' },
                { name: 'Cookies', href: '#' }
              ] 
            }
          ].map((column, i) => (
            <div 
              key={column.title}
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              <div className="text-[10px] font-bold tracking-[3px] uppercase text-white mb-5">{column.title}</div>
              <div className="flex flex-col gap-3">
                {column.links.map(link => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-[13px] text-white/30 hover:text-red-600 transition-colors font-light hover-trigger"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center pt-[30px] border-t border-white/5 gap-4">
        <span className="text-[11px] text-white/15 font-light">© {new Date().getFullYear() > 2025 ? `2025–${new Date().getFullYear()}` : '2025'} APEX F1. All rights reserved.</span>
        
        <div className="flex gap-3">
          <a href="#" className="w-9 h-9 border border-white/5 flex items-center justify-center text-white/30 text-sm transition-all duration-300 hover:border-red-600 hover:text-red-600 hover:bg-red-600/5 hover:shadow-[0_0_12px_rgba(225,6,0,0.1)] hover-trigger" aria-label="Twitter">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#" className="w-9 h-9 border border-white/5 flex items-center justify-center text-white/30 text-sm transition-all duration-300 hover:border-red-600 hover:text-red-600 hover:bg-red-600/5 hover:shadow-[0_0_12px_rgba(225,6,0,0.1)] hover-trigger" aria-label="Instagram">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="#" className="w-9 h-9 border border-white/5 flex items-center justify-center text-white/30 text-sm transition-all duration-300 hover:border-red-600 hover:text-red-600 hover:bg-red-600/5 hover:shadow-[0_0_12px_rgba(225,6,0,0.1)] hover-trigger" aria-label="YouTube">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
