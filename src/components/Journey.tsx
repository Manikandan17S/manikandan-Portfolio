import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Mic, Presentation } from 'lucide-react';
import { useRef } from 'react';
import { timeline, type TimelineItem } from '../data/profile';
import { Reveal, SectionHeading } from './ui';

const KIND_ICON: Record<TimelineItem['kind'], typeof Briefcase> = {
  Work: Briefcase,
  Workshop: Presentation,
  Seminar: Mic,
  Education: GraduationCap,
};

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section id="journey" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="04"
          kicker="Experience · Speaking · Education"
          title={
            <>
              Where I’ve <span className="text-gradient">worked, spoken & studied</span>.
            </>
          }
          intro="Full-time AI & ML training, plus invited workshops and seminars at colleges across Tiruchirappalli."
        />

        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-0 w-px bg-line md:left-[calc(11rem+15px)]" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px origin-top md:left-[calc(11rem+15px)]"
            style={{ scaleY: reduced ? 1 : scaleY, backgroundImage: 'linear-gradient(180deg, var(--a1), var(--a2))' }}
          />
          {timeline.map((t) => {
            const Icon = KIND_ICON[t.kind];
            return (
              <li key={t.title} className="relative grid gap-3 pb-12 pl-12 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0">
                <Reveal y={12} className="md:pr-10 md:pt-1 md:text-right">
                  <p className="font-mono text-xs text-ink">{t.when}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">{t.kind}</p>
                  {t.highlight && (
                    <p aria-hidden="true" className="outline-text mt-4 hidden select-none whitespace-nowrap font-display text-4xl font-bold tracking-tighter md:block">
                      {t.highlight}
                    </p>
                  )}
                </Reveal>
                <span className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-line bg-[#0b0b12] md:left-[11rem]">
                  <Icon className="h-3.5 w-3.5 text-a2" />
                </span>
                <Reveal className="md:pl-14">
                  <div className="card lift relative overflow-hidden p-6">
                    <h3 className="relative font-display text-xl font-semibold leading-snug tracking-tight">{t.title}</h3>
                    <p className="relative mt-1 text-sm text-a2">{t.org}</p>
                    <ul className="relative mt-4 space-y-2">
                      {t.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
