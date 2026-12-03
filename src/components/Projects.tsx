import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { projectCategories, projects, type Project, type ProjectCategory } from '../data/profile';
import { EASE, Icon3D, Reveal, SectionHeading } from './ui';

type Filter = 'All' | ProjectCategory;

const iconLink = 'grid h-9 w-9 place-items-center rounded-[10px] border border-line text-secondary transition-colors hover:bg-raised hover:text-ink';

function Card({ p, wide, onOpen }: { p: Project; wide: boolean; onOpen: (p: Project, el: HTMLElement) => void }) {
  const max = wide ? 6 : 4;
  return (
    <div className="card group relative flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-ink/15">
      <div className={`relative flex items-end justify-between gap-4 border-b border-line bg-deep px-5 pb-5 md:px-6 ${wide ? 'h-52' : 'h-44'}`}>
        <Icon3D name={p.icon} size={wide ? 144 : 112} className={`absolute right-4 top-4 ${wide ? 'h-36 w-36' : 'h-28 w-28'}`} />
        <div className="relative">
          <div className="text-5xl font-medium leading-none tracking-[-0.03em] tabular-nums">{p.metric.value}</div>
          <div className="mt-2 max-w-[14rem] text-sm text-secondary">{p.metric.label}</div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="flex items-center gap-2 font-mono text-xs text-muted">
          {p.category}
          <span aria-hidden="true">·</span>
          {p.tagline}
        </p>
        <h3 className="mt-2 text-xl font-medium tracking-[-0.01em] md:text-2xl">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.slice(0, max).map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
          {p.stack.length > max && <span className="chip">+{p.stack.length - max}</span>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ink">
            Case details <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-ink" strokeWidth={1.5} />
          </span>
          <div className="relative z-10 flex gap-2">
            {p.links?.github && (
              <a href={p.links.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className={iconLink}>
                <Github className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
            {p.links?.live && (
              <a href={p.links.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`} className={iconLink}>
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
          </div>
        </div>
      </div>
      {/* stretched button: the whole card opens the case details */}
      <button type="button" className="absolute inset-0 z-0 rounded-[inherit]" aria-label={`Open details: ${p.title}`} onClick={(e) => onOpen(p, e.currentTarget)} />
    </div>
  );
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <div className="absolute inset-0 bg-black/70" onClick={onClose} aria-hidden="true" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-[20px] border border-line bg-card sm:rounded-[20px]"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 8, opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <div className="relative border-b border-line bg-deep p-6 md:p-8">
          <Icon3D name={p.icon} size={128} className="absolute bottom-4 right-16 hidden h-32 w-32 sm:block" />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-[10px] border border-line text-secondary transition-colors hover:bg-raised hover:text-ink">
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <p className="font-mono text-xs text-muted">
            {p.category} · {p.tagline}
          </p>
          <h3 id="project-title" className="mt-3 pr-12 text-3xl font-medium tracking-[-0.02em] sm:pr-48 md:text-4xl">
            {p.title}
          </h3>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-5xl font-medium tracking-[-0.03em] tabular-nums">{p.metric.value}</span>
            <span className="text-sm text-secondary">{p.metric.label}</span>
          </div>
        </div>
        <div className="space-y-8 p-6 md:p-8">
          <div>
            <h4 className="kicker mb-3">What I built</h4>
            <ul className="space-y-3">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-ink/90">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-deep p-5">
            <h4 className="kicker mb-2">Why it’s built this way</h4>
            <p className="leading-relaxed">{p.why}</p>
          </div>
          <div>
            <h4 className="kicker mb-3">Tech stack</h4>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
          {(p.links?.github || p.links?.live) && (
            <div className="flex flex-wrap gap-3">
              {p.links?.live && (
                <a href={p.links.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Live demo <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                </a>
              )}
              {p.links?.github && (
                <a href={p.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Github className="h-4 w-4" strokeWidth={1.5} /> View code
                </a>
              )}
            </div>
          )}
          {!p.links && <p className="text-sm text-secondary">Source is private. Happy to walk through it in an interview.</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const filters: Filter[] = ['All', ...projectCategories];
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const close = () => {
    setSelected(null);
    requestAnimationFrame(() => trigger.current?.focus());
  };

  return (
    <section id="work" className="relative z-10 py-24 md:py-32">
      <div className="mx-auto max-w-site px-5 md:px-8">
        <SectionHeading
          index="02"
          kicker="Selected work"
          title="AI products I’ve designed, built and shipped"
          intro="Generative AI, deep learning and computer vision, mostly offline and privacy-first. Open any card for the full case details."
        />

        <Reveal className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`flex h-9 items-center gap-2 rounded-[10px] border px-3 text-sm transition-colors duration-200 ${active ? 'border-ink/15 bg-raised text-ink' : 'border-line text-secondary hover:text-ink'}`}
              >
                {f}
                <span className={`font-mono text-xs tabular-nums ${active ? 'text-accent' : 'text-muted'}`}>{count}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout={!reduced} className="grid gap-4 md:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const wide = !!p.featured && filter === 'All';
              return (
                <motion.div
                  key={p.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: i * 0.03 }}
                  className={wide ? 'md:col-span-3' : 'md:col-span-3 lg:col-span-2'}
                >
                  <Card
                    p={p}
                    wide={wide}
                    onOpen={(proj, el) => {
                      trigger.current = el;
                      setSelected(proj);
                    }}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-10 flex justify-center">
          <a href="https://github.com/Manikandan17S" target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Github className="h-4 w-4" strokeWidth={1.5} /> More on GitHub
            <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>

      <AnimatePresence>{selected && <Modal p={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
