import React, { useRef } from 'react';
import type { ReactNode } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface LazySectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  threshold?: number;
  minHeight?: string;
}

const LazySection: React.FC<LazySectionProps> = ({ 
  children, 
  id, 
  className = '', 
  threshold = 0.05,
  minHeight = '300px'
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(ref, { threshold, freezeOnceVisible: true });
  const shouldRender = !!entry?.isIntersecting;

  return (
    <div 
      ref={ref} 
      id={id} 
      className={className} 
      style={{ minHeight: shouldRender ? 'auto' : minHeight }}
    >
      {shouldRender ? children : null}
    </div>
  );
};

export default LazySection;
