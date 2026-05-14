import { useAnimatedCounter } from '../hooks/useAnimatedCounter';

const StatItem: React.FC<{
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  barWidth: number;
  delay?: string;
}> = ({ target, decimals = 0, prefix = '', suffix = '', label, barWidth, delay = '0s' }) => {
  const { count, ref, hasAnimated } = useAnimatedCounter<HTMLDivElement>(target);

  return (
    <div 
      ref={ref}
      className={`text-center py-10 px-5 relative after:content-[''] after:absolute after:right-0 after:top-[15%] after:h-[70%] after:w-[1px] after:bg-gradient-to-b after:from-transparent after:via-white/10 after:to-transparent last:after:hidden transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${hasAnimated ? 'opacity-100 [clip-path:inset(0)]' : 'opacity-0 [clip-path:inset(100%_100%_0_0)]'}`}
      style={{ transitionDelay: delay }}
    >
      <div className="font-['Bebas_Neue'] text-5xl md:text-[76px] tracking-[2px] text-white leading-none mb-2">
        {prefix}<span className="text-red-600">{count.toFixed(decimals).split('.')[0]}</span>
        {decimals > 0 && <span className="text-red-600">.{count.toFixed(decimals).split('.')[1]}</span>}
        {suffix && <span className="text-red-600">{suffix}</span>}
      </div>
      <div className="text-[11px] tracking-[3px] uppercase text-white/30 font-medium">
        {label}
      </div>
      <div className="w-[60px] h-[2px] bg-white/5 mx-auto mt-3 relative overflow-hidden">
        <div 
          className="h-full bg-red-600 transition-all duration-1500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ width: hasAnimated ? `${barWidth}%` : '0%' }}
        />
      </div>
    </div>
  );
};

const Stats: React.FC = () => {
  return (
    <section id="stats" className="relative py-16 md:py-[100px] px-6 md:px-20 bg-zinc-950 border-y border-white/5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-0">
        <StatItem target={372} suffix="+" label="KM/H Top Speed" barWidth={93} />
        <StatItem target={1050} suffix="+" label="BHP Power Output" barWidth={88} delay="0.1s" />
        <StatItem target={2.6} decimals={1} label="Seconds 0-100 KM/H" barWidth={96} delay="0.2s" />
        <StatItem target={15000} suffix="+" label="RPM Redline" barWidth={82} delay="0.3s" />
      </div>
    </section>
  );
};

export default Stats;
