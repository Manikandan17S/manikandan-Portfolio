import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { about, process, profile } from '../data/profile';
import { EASE, Reveal, SectionHeading } from './ui';

export default function About() {
  const [open, setOpen] = useState(0);

  return (
    <section id="about" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="01"
          kicker="About"
          title={
            <>
              Two crafts, one loop: build with AI, then teach it
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="space-y-4 text-base leading-relaxed text-secondary md:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {about.facts.map((f) => (
                <span key={f} className="chip">
                  {f}
                </span>
              ))}
            </div>
            <figure className="card mt-8 p-6">
              <blockquote className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">{profile.motto}</blockquote>
              <figcaption className="mt-2 text-sm text-secondary">The loop I follow, and the one I take students through.</figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <p className="kicker mb-4">How I build, product first</p>
            <ol className="divide-y divide-[color:var(--line)] border-y border-line">
              {process.map((s, i) => {
                const isOpen = open === i;
                return (
                  <li key={s.step}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group flex w-full items-center gap-5 py-6 text-left"
                    >
                      <span className={`w-6 font-mono text-sm tabular-nums transition-colors ${isOpen ? 'text-accent' : 'text-muted'}`}>{s.step}</span>
                      <span className={`flex-1 text-2xl font-medium tracking-[-0.02em] transition-colors md:text-3xl ${isOpen ? 'text-ink' : 'text-secondary group-hover:text-ink'}`}>
                        {s.title}
                      </span>
                      <Plus strokeWidth={1.5} className={`h-[18px] w-[18px] shrink-0 text-muted transition-transform duration-300 ease-expo ${isOpen ? 'rotate-45' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-4 pb-6 pl-11 md:grid-cols-2 md:gap-8">
                            <p className="leading-relaxed text-secondary">{s.body}</p>
                            <p className="rounded-xl border border-line bg-card p-4 text-sm leading-relaxed">
                              <span className="mb-1 block font-mono text-xs text-muted">In practice</span>
                              {s.proof}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
