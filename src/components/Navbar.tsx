import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMode } from '../context/mode';
import { profile, type Mode } from '../data/profile';
import { EASE } from './ui';

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'training', label: 'Training' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function ModeToggle({ size = 'sm', id }: { size?: 'sm' | 'lg'; id: string }) {
  const { mode, setMode } = useMode();
  const opts: Mode[] = ['developer', 'trainer'];
  const pad = size === 'lg' ? 'h-10 px-5 text-sm' : 'h-7 px-3 text-xs';
  return (
    <div role="group" aria-label="View portfolio as" className="relative inline-flex rounded-[10px] border border-line bg-deep p-[3px]">
      {opts.map((o) => {
        const active = mode === o;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => setMode(o)}
            className={`relative z-10 rounded-[7px] font-medium transition-colors duration-200 ${pad} ${active ? 'text-bg' : 'text-secondary hover:text-ink'}`}
          >
            {active && <motion.span layoutId={`mode-pill-${id}`} className="absolute inset-0 -z-10 rounded-[7px] bg-accent" transition={{ duration: 0.25, ease: EASE }} />}
            {o === 'developer' ? 'Developer' : 'Trainer'}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const { mode } = useMode();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const resume = profile.resumes[mode];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? 'border-line bg-[#161513]/90 backdrop-blur-md' : 'border-transparent'}`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-5 md:px-8">
          <a href="#top" className="text-[15px] font-medium tracking-[-0.01em]" aria-label="Manikandan S, back to top">
            Manikandan S
          </a>

          <ul className="hidden items-center gap-6 lg:flex">
            {NAV.map((n) => {
              const on = active === n.id;
              return (
                <li key={n.id}>
                  <a href={`#${n.id}`} aria-current={on ? 'true' : undefined} className={`flex items-center gap-2 text-sm transition-colors ${on ? 'text-ink' : 'text-secondary hover:text-ink'}`}>
                    <span className={`signal transition-opacity duration-200 ${on ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ModeToggle id="nav" />
            </div>
            <a href={resume.href} download className="btn btn-ghost hidden !h-9 !px-3 text-xs md:inline-flex">
              <Download className="h-4 w-4" strokeWidth={1.5} /> Résumé
            </a>
            <button type="button" className="grid h-9 w-9 place-items-center rounded-[10px] border border-line text-secondary lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              {open ? <X className="h-4 w-4" strokeWidth={1.5} /> : <Menu className="h-4 w-4" strokeWidth={1.5} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-10 pt-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 text-3xl font-medium tracking-[-0.02em]">
                    <span className="font-mono text-xs tabular-nums text-muted">0{i + 1}</span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="space-y-4">
              <ModeToggle id="mobile" size="lg" />
              <a href={resume.href} download className="btn btn-primary w-full">
                <Download className="h-4 w-4" strokeWidth={1.5} /> Download {resume.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
