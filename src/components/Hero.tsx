import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Download, MousePointerClick } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useMode } from '../context/mode';
import { modeCopy, profile } from '../data/profile';
import { ModeToggle } from './Navbar';
import { EASE, Magnetic } from './ui';

const NeuralScene = lazy(() => import('./NeuralScene'));

function Line({ text, active, delay }: { text: string; active: boolean; delay: number }) {
  const reduced = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block transition-[opacity,filter] duration-700 ${active ? 'text-gradient' : 'text-white/30'}`}
        initial={reduced ? false : { y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const { mode } = useMode();
  const copy = modeCopy[mode];
  const resume = profile.resumes[mode];
  const reduced = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      {/* aurora backdrop, which is also the fallback if WebGL is unavailable */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-10%] h-[38rem] w-[38rem] rounded-full opacity-25 blur-[120px]" style={{ background: 'var(--a1)' }} />
        <div className="absolute right-[-12%] top-[20%] h-[34rem] w-[34rem] rounded-full opacity-20 blur-[130px]" style={{ background: 'var(--a2)' }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--bg)_85%)]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)', backgroundSize: '64px 64px', maskImage: 'radial-gradient(ellipse at 60% 40%, black, transparent 75%)' }}
        />
      </div>

      <div className="absolute inset-0 opacity-35 lg:opacity-100">
        <Suspense fallback={null}>
          <NeuralScene />
        </Suspense>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#07070c] via-[#07070c]/70 to-transparent lg:block" />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-site px-5 md:px-8">
        <div className="pointer-events-auto max-w-3xl">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="kicker">Who’s looking?</span>
            <ModeToggle id="hero" />
          </motion.div>

          <h1 className="font-display text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl md:text-7xl xl:text-[5.5rem]">
            <span className="sr-only">{profile.name}, {copy.role}. </span>
            <Line text="I build AI products" active={mode === 'developer'} delay={0.15} />
            <Line text="& teach people to build them." active={mode === 'trainer'} delay={0.28} />
          </h1>

          <div className="mt-8 min-h-[7.5rem] max-w-xl md:min-h-[6.5rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={reduced ? false : { opacity: 0, y: 10, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reduced ? undefined : { opacity: 0, y: -8, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-a2">{copy.role}</p>
                <p className="mt-3 text-base leading-relaxed text-muted md:text-lg">{copy.intro}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href={copy.primaryCta.href} className="btn btn-primary group">
                {copy.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={resume.href} download className="btn btn-ghost">
                <Download className="h-4 w-4" /> {resume.label}
              </a>
            </Magnetic>
            <a href="#contact" className="nav-link ml-2 text-sm text-muted hover:text-ink">
              Get in touch
            </a>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-10 mx-auto hidden max-w-site items-end justify-between px-5 md:px-8 lg:flex">
        <a href="#stats" className="pointer-events-auto flex items-center gap-2 text-xs text-muted hover:text-ink" aria-label="Scroll to content">
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line" style={{ animation: reduced ? undefined : 'floaty 2.4s ease-in-out infinite' }}>
            <ArrowDown className="h-4 w-4" />
          </span>
          Scroll
        </a>
        <p className="hidden items-center gap-2 font-mono text-[11px] text-muted lg:flex">
          <MousePointerClick className="h-3.5 w-3.5" />
          {mode === 'developer' ? 'Layered network: signals flow forward. Click to fire one.' : 'Teaching tree: one node reaches many. Click to share.'}
        </p>
      </div>
    </section>
  );
}
