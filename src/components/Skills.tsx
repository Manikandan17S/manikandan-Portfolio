import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { marquee, skillGroups } from '../data/profile';
import { EASE, Reveal, SectionHeading } from './ui';

export default function Skills() {
  const [tab, setTab] = useState(0);
  const reduced = useReducedMotion();
  const group = skillGroups[tab];

  return (
    <section id="skills" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="05"
          kicker="Skills"
          title={
            <>
              The <span className="text-gradient">stack</span> behind the work.
            </>
          }
          intro="From LLMs and RAG to CNNs, computer vision and deployment, plus the creative tools I use for content."
        />
      </div>

      <div className="marquee relative mb-14 overflow-hidden border-y border-line py-5" aria-hidden="true">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-3xl font-semibold tracking-tight text-ink/80 md:text-5xl">
              {m}
              <span className="h-2 w-2 rounded-full" style={{ background: i % 2 ? 'var(--a1)' : 'var(--a2)' }} />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#07070c] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#07070c] to-transparent" />
      </div>

      <div className="mx-auto max-w-site px-5 md:px-8">
        <Reveal className="grid gap-8 lg:grid-cols-12">
          <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {skillGroups.map((g, i) => {
              const active = i === tab;
              return (
                <button
                  key={g.name}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={active}
                  aria-controls="skill-panel"
                  onClick={() => setTab(i)}
                  className={`group flex shrink-0 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-300 ease-expo lg:px-5 lg:py-4 ${
                    active ? 'border-transparent bg-white/[0.07] text-ink' : 'border-line text-muted hover:text-ink'
                  }`}
                >
                  <span className="font-medium">{g.name}</span>
                  <span className={`hidden font-mono text-[11px] lg:block ${active ? 'text-a2' : ''}`}>{String(g.items.length).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>

          <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="card relative min-h-[18rem] overflow-hidden p-6 md:p-8 lg:col-span-8">
            <p className="kicker">{group.name}</p>
            <AnimatePresence mode="wait">
              <motion.ul key={tab} className="mt-6 flex flex-wrap gap-2.5" initial="hidden" animate="show" exit="hidden" variants={{ show: { transition: { staggerChildren: reduced ? 0 : 0.03 } } }}>
                {group.items.map((s) => (
                  <motion.li
                    key={s}
                    variants={{ hidden: { opacity: 0, y: reduced ? 0 : 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } } }}
                    className="rounded-full border border-line bg-white/[0.04] px-4 py-2 text-sm text-ink transition-colors duration-300 hover:border-a2"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
            <span aria-hidden="true" className="outline-text pointer-events-none absolute -bottom-8 right-4 select-none font-display text-[8rem] font-bold leading-none tracking-tighter">
              {String(tab + 1).padStart(2, '0')}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
