import { useState, useEffect } from 'react';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('gdpr_consent');
    }
    return false;
  });
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setShown(true), 1000);
      return () => clearTimeout(timer);
    }
    return () => {};
  }, [isVisible]);

  const handleAccept = () => {
    localStorage.setItem('gdpr_consent', 'true');
    setIsVisible(false);
    window.dispatchEvent(new Event('gdpr_consent_accepted'));
  };

  const handleDecline = () => {
    localStorage.setItem('gdpr_consent', 'false');
    sessionStorage.removeItem('__arena_rec');
    localStorage.removeItem('arena_vid');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`fixed bottom-6 right-6 z-[9999] max-w-sm p-6 bg-black/95 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${shown ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'}`} 
      role="alertdialog" 
      aria-modal="true"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
    >
      <div id="cookie-consent-title" className="text-red-600 font-['JetBrains_Mono'] text-xs font-bold mb-2 tracking-[2px]">
        COOKIE CONSENT
      </div>
      <p id="cookie-consent-desc" className="text-xs text-white/70 leading-relaxed mb-3">
        We collect anonymized performance metrics and viewport telemetry to optimize the APEX Grid experience.
      </p>
      <div className="mb-4">
        <a href="#privacy" className="text-[10px] text-white/40 hover:text-red-600 underline tracking-[1px] font-mono">
          Privacy Policy
        </a>
      </div>
      <div className="flex gap-3 justify-end">
        <button
          onClick={handleDecline}
          className="px-4 py-2 text-[10px] font-mono tracking-[1px] text-white/50 hover:text-white transition-colors"
        >
          Decline
        </button>
        <button
          onClick={handleAccept}
          className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] tracking-[1px] uppercase transition-all clip-skew-sm"
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
