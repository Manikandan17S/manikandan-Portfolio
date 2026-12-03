import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { skillGroups } from '../data/profile';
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
          title="The stack behind the work"
          intro="From LLMs and RAG to CNNs, computer vision and deployment, plus the creative tools I use for content."
        />
      </div>


      <div className="mx-auto max-w-site px-5 md:px-8">
        <Reveal className="grid gap-6 lg:grid-cols-12">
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
                  className={`flex h-11 shrink-0 items-center justify-between gap-4 rounded-[10px] border px-4 text-left text-sm transition-colors duration-200 ${
                    active ? 'border-ink/15 bg-raised text-ink' : 'border-transparent text-secondary hover:text-ink'
                  }`}
                >
                  <span className="font-medium">{g.name}</span>
                  <span className={`hidden font-mono text-xs tabular-nums lg:block ${active ? 'text-accent' : 'text-muted'}`}>{g.items.length}</span>
                </button>
              );
            })}
          </div>

          <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="card min-h-[18rem] p-6 md:p-8 lg:col-span-8">
            <p className="kicker">{group.name}</p>
            <AnimatePresence mode="wait">
              <motion.ul key={tab} className="mt-4 flex flex-wrap gap-2" initial="hidden" animate="show" exit="hidden" variants={{ show: { transition: { staggerChildren: reduced ? 0 : 0.015 } } }}>
                {group.items.map((s) => (
                  <motion.li
                    key={s}
                    variants={{ hidden: { opacity: 0, y: reduced ? 0 : 4 }, show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } } }}
                    className="rounded-lg border border-line bg-deep px-3 py-2 text-sm text-ink"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
