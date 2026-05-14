import { useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface SketchfabEmbedProps {
  className?: string;
  title?: string;
}

const SketchfabEmbed: React.FC<SketchfabEmbedProps> = ({ 
  className = "w-full h-full", 
  title = "Ayrton Senna F1 Car Mclaren" 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-black/20 backdrop-blur-sm ${className}`}>
      {isVisible ? (
        <iframe 
          title={title}
          allowFullScreen 
          allow="autoplay; fullscreen; xr-spatial-tracking" 
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          src="https://sketchfab.com/models/2cf03d35a845401c8024ad6111ed36e4/embed?ui_theme=dark&autostart=1&preload=1&transparent=1&ui_hints=0&ui_infos=0&ui_stop=0&ui_watermark=0"
          className="w-full h-full border-0"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      
      {/* Blending Overlays */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent" />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black to-transparent" />
    </div>
  );
};

export default SketchfabEmbed;
