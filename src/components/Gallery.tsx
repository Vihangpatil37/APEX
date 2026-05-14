import { useRef, useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useMagnetic } from '../hooks/useMagnetic';
import { useFocusTrap } from '../hooks/useFocusTrap';
import type { GalleryImage } from '../types';

const images: GalleryImage[] = [
  { src: '/images/f1-hero.jpg', caption: 'High Speed Straight' },
  { src: '/images/f1-detail.jpg', caption: 'Aerodynamic Details' },
  { src: '/images/f1-cockpit.jpg', caption: 'Driver Cockpit View' },
  { src: '/images/f1-track.jpg', caption: 'Circuit Sector 3' },
  { src: '/images/f1-driver.jpg', caption: 'Pre-race Preparation' }
];

const GalleryItem: React.FC<{ 
  img: GalleryImage, 
  index: number, 
  imagesLength: number,
  isVisible: boolean,
  onClick: () => void 
}> = ({ img, index, imagesLength, isVisible, onClick }) => {
  const zoomRef = useMagnetic<HTMLDivElement>(0.3);
  
  return (
    <div 
      className={`gallery-item relative overflow-hidden group cursor-pointer aspect-video md:aspect-[4/5] hover-trigger transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onClick={onClick}
    >
      <img 
        src={img.src} 
        alt={img.caption} 
        className="w-full h-[120%] -top-[10%] relative object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 filter brightness-75 contrast-110 group-hover:brightness-100"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <p className="font-['JetBrains_Mono'] text-[11px] text-white tracking-[2px]">{img.caption}</p>
      </div>
      <div className="absolute top-4 right-4 font-['JetBrains_Mono'] text-[10px] text-white/30 tracking-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {String(index + 1).padStart(2, '0')} / {String(imagesLength).padStart(2, '0')}
      </div>
      <div 
        ref={zoomRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-red-600/90 rounded-full flex items-center justify-center scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 delay-100 z-10"
      >
        <ZoomIn className="w-5 h-5 text-white" />
      </div>
    </div>
  );
};

const Gallery: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  
  useFocusTrap(modalRef, selectedIndex !== null);
  
  const entry = useIntersectionObserver(headerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  const selectedImg = selectedIndex !== null ? images[selectedIndex].src : null;

  const openImage = (index: number) => setSelectedIndex(index);
  const closeImage = () => setSelectedIndex(null);

  const goNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex(prev => prev !== null ? (prev + 1) % images.length : null);
  }, []);

  const goPrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSelectedIndex(prev => prev !== null ? (prev - 1 + images.length) % images.length : null);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gallery-item img').forEach((item, i) => {
        const img = item as HTMLElement;
        gsap.to(img, {
          yPercent: (i % 2 === 0 ? 15 : 25),
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        });
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex !== null) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') closeImage();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, goNext, goPrev]);

  return (
    <section id="gallery" className="py-20 md:py-[140px] bg-black relative border-t border-white/5">
      <div 
        ref={headerRef} 
        className={`px-6 md:px-20 mb-12 opacity-0 translate-y-10 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : ''}`}
      >
        <div className="inline-flex items-center gap-2.5 text-[10px] font-bold tracking-[3px] uppercase text-red-600 mb-5">
          <span className="w-[30px] h-[1px] bg-red-600" />
          Visual Archive
        </div>
        <h2 className="font-['Bebas_Neue'] text-[clamp(44px,6vw,84px)] tracking-[3px] leading-none text-white">
          THE <span className="text-red-600">GALLERY</span>
        </h2>
      </div>

      <div ref={containerRef} className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 md:gap-2">
        {images.map((img, i) => (
          <GalleryItem 
            key={i} 
            img={img} 
            index={i} 
            imagesLength={images.length} 
            isVisible={isVisible} 
            onClick={() => openImage(i)} 
          />
        ))}
      </div>

      {/* Lightbox Modal */}
      <div 
        id="gallery-lightbox"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Image lightbox gallery"
        className={`fixed inset-0 z-[9999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10 transition-opacity duration-500 ${selectedImg ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeImage}
      >
        <button 
          className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 bg-white/10 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors duration-300 hover-trigger z-10"
          onClick={closeImage}
        >
          <X className="w-5 h-5" />
        </button>

        <button
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 hover-trigger z-10 border border-white/10 hover:border-red-600"
          onClick={goPrev}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-red-600 text-white flex items-center justify-center transition-all duration-300 hover-trigger z-10 border border-white/10 hover:border-red-600"
          onClick={goNext}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <AnimatePresence mode="wait">
          {selectedImg && selectedIndex !== null && (
            <motion.div 
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 100) goPrev();
                else if (info.offset.x < -100) goNext();
              }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-5 max-w-full max-h-full cursor-grab active:cursor-grabbing" 
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={selectedImg} 
                alt={images[selectedIndex].caption}
                className="max-w-full max-h-[75vh] object-contain shadow-2xl pointer-events-none"
              />
              <div className="flex items-center gap-6">
                <span className="font-['JetBrains_Mono'] text-[11px] text-white/50 tracking-[2px]">
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                </span>
                <span className="w-[1px] h-4 bg-white/10" />
                <span className="font-['JetBrains_Mono'] text-[11px] text-white/70 tracking-[2px] uppercase">
                  {images[selectedIndex].caption}
                </span>
              </div>
              <div className="flex gap-2">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedIndex(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === selectedIndex ? 'bg-red-600 scale-125' : 'bg-white/20 hover:bg-white/40'}`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
