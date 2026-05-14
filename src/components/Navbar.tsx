import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';


const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.2);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    document.body.style.overflow = !mobileMenuOpen ? 'hidden' : '';
  };

  const navLinks = [
    { name: 'Engineering', href: '#features' },
    { name: 'Performance', href: '#showcase' },
    { name: 'Anatomy', href: '#diagram' },
    { name: 'Drivers', href: '#drivers' },
    { name: 'Technology', href: '#technology' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[1000] flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled 
            ? 'bg-black/95 backdrop-blur-xl border-b border-white/5 py-3 px-6 md:px-12' 
            : 'bg-transparent py-4 md:py-6 px-6 md:px-12'
        } ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'}`}
      >
        <a href="#" className="flex items-center gap-3 no-underline group hover-trigger">
          <div className="w-10 h-10 bg-red-600 flex items-center justify-center font-['Bebas_Neue'] text-xl text-white clip-skew group-hover:scale-105 transition-transform">
            A
          </div>
          <span className="font-['Bebas_Neue'] text-2xl tracking-[5px] text-white">APEX F1</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="text-white/40 hover:text-white text-[11px] font-semibold tracking-[2.5px] uppercase transition-colors relative py-1 hover-trigger group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-red-600 transition-all duration-400 ease-out group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a 
              ref={ctaRef}
              href="#cta" 
              className="bg-red-600 hover:bg-red-500 text-white px-7 py-2.5 text-[11px] font-bold tracking-[2px] uppercase transition-all duration-300 clip-skew-sm hover:shadow-[0_0_30px_rgba(225,6,0,0.35)] hover-trigger block"
            >
              Experience
            </a>
          </li>
        </ul>

        <div className="lg:hidden z-[1001] cursor-pointer hover-trigger" onClick={toggleMenu}>
          {mobileMenuOpen ? (
            <X className="text-white w-7 h-7" />
          ) : (
            <Menu className="text-white w-7 h-7" />
          )}
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 bg-black/98 z-[999] flex flex-col items-center justify-center gap-7 transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map((link) => (
          <a 
            key={link.name}
            href={link.href} 
            onClick={toggleMenu}
            className="text-white hover:text-red-600 font-['Bebas_Neue'] text-4xl tracking-[6px] transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a 
          href="#cta" 
          onClick={toggleMenu}
          className="text-red-600 font-['Bebas_Neue'] text-4xl tracking-[6px] mt-4"
        >
          EXPERIENCE
        </a>
      </div>
    </>
  );
};

export default Navbar;
