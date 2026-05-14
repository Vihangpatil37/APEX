import { useState, useRef } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  
  const containerRef = useRef<HTMLDivElement>(null);
  const entry = useIntersectionObserver(containerRef, { threshold: 0.1, freezeOnceVisible: true });
  const isVisible = !!entry?.isIntersecting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      setErrorMessage('> INVALID EMAIL FORMAT');
      return;
    }
    
    setStatus('loading');
    setErrorMessage('');

    try {
      const endpoint = import.meta.env.VITE_NEWSLETTER_ENDPOINT;
      
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });

        if (!response.ok) throw new Error('API_ERROR');
      } else {
        // Fallback simulation if no endpoint provided
        await new Promise(resolve => setTimeout(resolve, 1500));
      }

      setStatus('success');
      setEmail('');
      
      // Confetti burst
      const colors = ['#e10600', '#ffffff', '#333333'];
      for (let i = 0; i < 20; i++) {
        const dot = document.createElement('div');
        dot.className = 'fixed w-1.5 h-1.5 rounded-full pointer-events-none z-[100]';
        dot.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        dot.style.left = '50%';
        dot.style.top = '50%';
        document.body.appendChild(dot);

        gsap.to(dot, {
          x: (Math.random() - 0.5) * 400,
          y: (Math.random() - 0.5) * 400,
          opacity: 0,
          scale: Math.random() * 2,
          duration: 1 + Math.random(),
          ease: "power2.out",
          onComplete: () => dot.remove()
        });
      }

      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      setStatus('error');
      setErrorMessage('> CONNECTION FAILED - RETRY LATER');
    }
  };

  return (
    <section ref={containerRef} className="py-20 bg-[#0a0a0a] border-t border-white/5 flex justify-center px-6">
      <div className={`w-full max-w-4xl bg-[#111] border border-white/10 p-8 md:p-14 relative overflow-hidden transition-all duration-1000 ease-out opacity-0 translate-y-10 ${isVisible ? 'opacity-100 translate-y-0' : ''}`}>
        
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-[80px] pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600/5 blur-[80px] pointer-events-none rounded-full" />

        <div className="flex flex-col md:flex-row gap-10 items-center justify-between relative z-10">
          <div className={`md:w-1/2 text-center md:text-left transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-[2px] mb-3 text-white">
              STAY IN THE <span className="text-red-600">SLIPSTREAM</span>
            </h3>
            <p className="text-[13px] text-white/40 leading-relaxed font-light">
              Subscribe to the APEX F1 newsletter for weekly telemetry deep-dives, strategy breakdowns, and exclusive paddock insights.
            </p>
          </div>
          
          <div className={`w-full md:w-1/2 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <form onSubmit={handleSubmit} noValidate className="relative w-full group">
              <label htmlFor="newsletter-email" className="block font-['JetBrains_Mono'] text-xs text-white/60 mb-2 tracking-[1px]">
                Email Address
              </label>
              <div className="relative">
                <input 
                  id="newsletter-email"
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className={`w-full bg-black/50 border ${status === 'error' ? 'border-red-500' : 'border-white/10'} text-white px-6 py-4 outline-none transition-all duration-300 focus:border-red-600 focus:bg-black/80 font-['JetBrains_Mono'] text-sm placeholder:text-white/20`}
                  disabled={status === 'loading' || status === 'success'}
                />
                <button 
                  type="submit" 
                  disabled={status === 'loading' || status === 'success'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-500 text-white p-2.5 transition-colors duration-300 hover-trigger disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : status === 'success' ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
              
              <div className="absolute -bottom-6 left-0 text-[10px] text-red-500 font-['JetBrains_Mono'] transition-opacity duration-300 opacity-0 data-[show=true]:opacity-100" data-show={status === 'success' || status === 'error'}>
                {status === 'success' ? '&gt; SUBSCRIPTION CONFIRMED' : errorMessage}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
