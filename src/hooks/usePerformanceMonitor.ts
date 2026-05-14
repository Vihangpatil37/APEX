import { useEffect } from 'react';

export const usePerformanceMonitor = (): void => {
  useEffect(() => {
    if ('performance' in window && 'PerformanceObserver' in window) {
      try {
        const paintObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.entryType === 'paint') {
              console.warn(`[Performance] ${entry.name}: ${entry.startTime.toFixed(2)}ms`);
            }
          }
        });
        paintObserver.observe({ entryTypes: ['paint'] });

        return () => {
          paintObserver.disconnect();
        };
      } catch {
        return () => {};
      }
    }
    return () => {};
  }, []);
};
