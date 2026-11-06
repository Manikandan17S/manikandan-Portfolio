import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Eye, ExternalLink, Github, Hand, Layers, ScanLine, Search, Send, Smile, Wallet, X, type LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { projectCategories, projects, type Project, type ProjectCategory } from '../data/profile';
import { EASE, Reveal, SectionHeading, spotlightMove, useTilt } from './ui';

const ICONS: Record<Project['icon'], LucideIcon> = {
  layers: Layers,
  search: Search,
  smile: Smile,
  eye: Eye,
  hand: Hand,
  scan: ScanLine,
  wallet: Wallet,
  send: Send,
};

type Filter = 'All' | ProjectCategory;

function Card({ p, wide, onOpen }: { p: Project; wide: boolean; onOpen: (p: Project, el: HTMLElement) => void }) {
  const tilt = useTilt<HTMLDivElement>(5);
  const Icon = ICONS[p.icon];
  return (
    <div ref={tilt} onMouseMove={spotlightMove} className="spotlight card lift group relative flex h-full flex-col overflow-hidden" data-cursor="Open">
      <div className={`relative overflow-hidden border-b border-line ${wide ? 'h-52' : 'h-40'}`}>
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--a1) 35%, transparent), transparent 60%), radial-gradient(90% 80% at 0% 100%, color-mix(in srgb, var(--a2) 25%, transparent), transparent 60%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
        />
        <Icon aria-hidden="true" className="absolute -bottom-6 -right-4 h-40 w-40 text-white/[0.07] transition-transform duration-700 ease-expo group-hover:-translate-y-2 group-hover:rotate-[-6deg]" strokeWidth={1} />
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4">
          <div>
            <div className="font-display text-5xl font-semibold leading-none tracking-tight md:text-6xl">{p.metric.value}</div>
            <div className="mt-1.5 max-w-[14rem] font-mono text-[11px] uppercase tracking-wider text-ink/70">{p.metric.label}</div>
          </div>
          <span className="chip !bg-black/30 backdrop-blur">{p.category}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-a2">{p.tagline}</p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight md:text-2xl">{p.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.slice(0, wide ? 6 : 4).map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
          {p.stack.length > (wide ? 6 : 4) && <span className="chip">+{p.stack.length - (wide ? 6 : 4)}</span>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ink">
            Case details <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <div className="relative z-10 flex gap-2">
            {p.links?.github && (
              <a href={p.links.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-a2 hover:text-ink">
                <Github className="h-4 w-4" />
              </a>
            )}
            {p.links?.live && (
              <a href={p.links.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-a2 hover:text-ink">
                <ExternalLink className="h-4 w-4" />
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
  const Icon = ICONS[p.icon];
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
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-[#0c0c14] sm:rounded-3xl"
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="relative overflow-hidden border-b border-line p-6 md:p-8" style={{ background: 'radial-gradient(120% 120% at 100% 0%, color-mix(in srgb, var(--a1) 30%, transparent), transparent 60%)' }}>
          <Icon aria-hidden="true" className="absolute -right-6 -top-6 h-44 w-44 text-white/[0.06]" strokeWidth={1} />
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line bg-black/30 hover:border-a2">
            <X className="h-4 w-4" />
          </button>
          <p className="font-mono text-[11px] uppercase tracking-widest text-a2">
            {p.category} · {p.tagline}
          </p>
          <h3 id="project-title" className="mt-3 pr-12 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {p.title}
          </h3>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-5xl font-semibold tracking-tight">{p.metric.value}</span>
            <span className="text-sm text-muted">{p.metric.label}</span>
          </div>
        </div>
        <div className="space-y-8 p-6 md:p-8">
          <div>
            <h4 className="kicker mb-3">What I built</h4>
            <ul className="space-y-3">
              {p.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-ink/90">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--a2)' }} />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white/[0.03] p-5">
            <h4 className="kicker mb-2">Why it’s built this way</h4>
            <p className="leading-relaxed">{p.why}</p>
          </div>
          <div>
            <h4 className="kicker mb-3">Tech stack</h4>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="chip !text-xs">
                  {s}
                </span>
              ))}
            </div>
          </div>
          {(p.links?.github || p.links?.live) && (
            <div className="flex flex-wrap gap-3">
              {p.links?.github && (
                <a href={p.links.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Github className="h-4 w-4" /> View code
                </a>
              )}
              {p.links?.live && (
                <a href={p.links.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Live demo <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
          {!p.links && <p className="text-sm text-muted">Source is private. Happy to walk through it in an interview.</p>}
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
          title={
            <>
              AI products I’ve <span className="text-gradient">designed, built & shipped</span>.
            </>
          }
          intro="Generative AI, deep learning and computer vision, mostly offline and privacy-first. Open any card for the full case details."
        />

        <Reveal className="mb-8 flex flex-wrap gap-2" y={12}>
          {filters.map((f) => {
            const count = f === 'All' ? projects.length : projects.filter((p) => p.category === f).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`relative rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${active ? 'border-transparent text-[#0b0b12]' : 'border-line text-muted hover:text-ink'}`}
              >
                {active && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full" style={{ backgroundImage: 'linear-gradient(100deg, var(--a1), var(--a2))' }} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">
                  {f} <span className="font-mono text-[11px] opacity-70">{count}</span>
                </span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout={!reduced} className="grid gap-5 md:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const wide = !!p.featured && filter === 'All';
              return (
                <motion.div
                  key={p.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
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
          <a href="https://github.com/Manikandan17S" target="_blank" rel="noreferrer" className="btn btn-ghost group">
            <Github className="h-4 w-4" /> More on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>

      <AnimatePresence>{selected && <Modal p={selected} onClose={close} />}</AnimatePresence>
    </section>
  );
}
