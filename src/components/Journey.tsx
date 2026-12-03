import { motion, useReducedMotion, useScroll } from 'framer-motion';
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

  return (
    <section id="journey" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="04"
          kicker="Experience, speaking, education"
          title="Where I’ve worked, spoken and studied"
          intro="Full-time AI & ML training, plus invited workshops and seminars at colleges across Tiruchirappalli."
        />

        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-0 w-px bg-line md:left-[calc(11rem+15px)]" />
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px origin-top md:left-[calc(11rem+15px)]"
            style={{ scaleY: reduced ? 1 : scrollYProgress, background: 'var(--accent)' }}
          />
          {timeline.map((t) => {
            const Icon = KIND_ICON[t.kind];
            return (
              <li key={t.title} className="relative grid gap-3 pb-12 pl-12 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0">
                <Reveal y={12} className="md:pr-10 md:pt-1 md:text-right">
                  <p className="font-mono text-xs text-ink">{t.when}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{t.kind}</p>
                </Reveal>
                <span className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-line bg-bg md:left-[11rem]">
                  <Icon className="h-4 w-4 text-secondary" strokeWidth={1.5} />
                </span>
                <Reveal className="md:pl-14">
                  <div className="card p-6">
                    <h3 className="text-xl font-medium leading-snug tracking-[-0.01em]">{t.title}</h3>
                    <p className="mt-1 text-sm text-secondary">{t.org}</p>
                    <ul className="mt-4 space-y-2">
                      {t.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm leading-relaxed text-secondary">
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
