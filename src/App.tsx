import { useState, useEffect, Suspense, lazy } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Marquee from './components/Marquee';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import CookieConsent from './components/CookieConsent';

// Lazy loaded components
const Hero = lazy(() => import('./components/Hero'));
const Stats = lazy(() => import('./components/Stats'));
const Features = lazy(() => import('./components/Features'));
const Showcase = lazy(() => import('./components/Showcase'));
const Car3DShowcase = lazy(() => import('./components/Car3DShowcase'));
const Telemetry = lazy(() => import('./components/Telemetry'));
const Performance = lazy(() => import('./components/Performance'));
const Drivers = lazy(() => import('./components/Drivers'));
const Timeline = lazy(() => import('./components/Timeline'));
const Technology = lazy(() => import('./components/Technology'));
const Gallery = lazy(() => import('./components/Gallery'));
const CTA = lazy(() => import('./components/CTA'));
const Newsletter = lazy(() => import('./components/Newsletter'));

import ErrorBoundary from './components/ErrorBoundary';
import { usePerformanceMonitor } from './hooks/usePerformanceMonitor';

function App() {
  usePerformanceMonitor();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    } else {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <>
      {/* Skip to main content for accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-red-600 focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      <div className="relative bg-black text-white min-h-screen">
        {/* Film Grain */}
        <div id="grain" aria-hidden="true" />

        <CustomCursor />

        {loading && <Preloader onComplete={() => setLoading(false)} />}

        <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
          <Marquee />
          <Navbar />
          <main id="main" role="main" tabIndex={-1}>
            <ErrorBoundary name="Hero Subsystem">
              <Suspense fallback={<div className="h-screen bg-black" aria-label="Loading hero..." />}>
                <Hero />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Data Stats">
              <Suspense fallback={<div className="min-h-[200px] bg-black" />}>
                <Stats />
              </Suspense>
            </ErrorBoundary>
            
            <div className="section-divider" />
            
            <ErrorBoundary name="Feature Explorer">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Features />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Vehicle Showcase">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Showcase />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="3D Viewport">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Car3DShowcase />
              </Suspense>
            </ErrorBoundary>
            
            <div className="section-divider" />
            
            <ErrorBoundary name="Telemetry Stream">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Telemetry />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Performance Analytics">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Performance />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Driver Profiles">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Drivers />
              </Suspense>
            </ErrorBoundary>
            
            <div className="section-divider" />
            
            <ErrorBoundary name="Season Timeline">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Timeline />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Technology Diagram">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Technology />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Visual Gallery">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <Gallery />
              </Suspense>
            </ErrorBoundary>
            
            <div className="section-divider" />
            
            <ErrorBoundary name="Call to Action">
              <Suspense fallback={<div className="min-h-[400px] bg-black" />}>
                <CTA />
              </Suspense>
            </ErrorBoundary>
            
            <ErrorBoundary name="Subscription Module">
              <Suspense fallback={<div className="min-h-[200px] bg-black" />}>
                <Newsletter />
              </Suspense>
            </ErrorBoundary>
          </main>
          <Footer />
          <CookieConsent />
        </div>
      </div>
    </>
  );
}

export default App;
