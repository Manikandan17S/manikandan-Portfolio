import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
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
  const pad = size === 'lg' ? 'px-5 py-2.5 text-sm' : 'px-3.5 py-1.5 text-xs';
  return (
    <div role="group" aria-label="View portfolio as" className="relative inline-flex rounded-full border border-line bg-white/[0.04] p-1 backdrop-blur">
      {opts.map((o) => {
        const active = mode === o;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={active}
            onClick={() => setMode(o)}
            className={`relative z-10 rounded-full font-medium transition-colors duration-300 ${pad} ${active ? 'text-[#0b0b12]' : 'text-muted hover:text-ink'}`}
          >
            {active && (
              <motion.span
                layoutId={`mode-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full"
                style={{ backgroundImage: 'linear-gradient(100deg, var(--a1), var(--a2))' }}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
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
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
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
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left"
        style={{ scaleX: progress, backgroundImage: 'linear-gradient(90deg, var(--a1), var(--a2))' }}
      />
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-site items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 ease-expo md:px-5 ${
            scrolled ? 'border-line bg-[#0b0b12]/70 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Manikandan S, back to top">
            <span className="grid h-8 w-8 place-items-center rounded-lg font-display text-sm font-bold text-[#0b0b12]" style={{ backgroundImage: 'linear-gradient(135deg, var(--a1), var(--a2))' }}>
              MS
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
              Manikandan S<span className="text-a2">.</span>
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} className={`nav-link text-sm transition-colors ${active === n.id ? 'text-ink' : 'text-muted hover:text-ink'}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ModeToggle id="nav" />
            </div>
            <a href={resume.href} download className="btn btn-ghost hidden !px-4 !py-2 text-xs md:inline-flex">
              <Download className="h-3.5 w-3.5" /> Résumé
            </a>
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#07070c]/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="space-y-2">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i, duration: 0.6, ease: EASE }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight">
                    <span className="font-mono text-xs text-a2">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-4">
              <ModeToggle id="mobile" size="lg" />
              <a href={resume.href} download className="btn btn-primary w-full">
                <Download className="h-4 w-4" /> Download {resume.label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
