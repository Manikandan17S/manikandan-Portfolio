import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/profile';
import { Icon3D, Reveal } from './ui';

// Same order as stats in profile.ts
const ICONS = ['cap', 'clipboard', 'group', 'chip', 'mic'];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setN(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="text-muted">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" aria-label="Highlights" className="relative z-10 border-y border-line bg-deep">
      <div className="mx-auto grid max-w-site grid-cols-2 gap-x-6 px-5 md:grid-cols-5 md:px-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.04} className={`flex items-center gap-4 py-8 md:py-10 ${i === stats.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
            <Icon3D name={ICONS[i]} size={64} className="h-16 w-16 shrink-0" />
            <div>
            <div className="text-4xl font-medium tracking-[-0.02em]">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-1 max-w-[12rem] text-sm text-secondary">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
