import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useMode } from '../context/mode';
import { modeCopy, profile } from '../data/profile';
import { ModeToggle } from './Navbar';
import { EASE } from './ui';

const NeuralScene = lazy(() => import('./NeuralScene'));

export default function Hero() {
  const { mode } = useMode();
  const copy = modeCopy[mode];
  const resume = profile.resumes[mode];
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-24">
      <div className="absolute inset-0 opacity-25 lg:opacity-100">
        <Suspense fallback={null}>
          <NeuralScene />
        </Suspense>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[56%] lg:block" style={{ background: 'linear-gradient(90deg, var(--bg) 55%, transparent)' }} />

      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-site px-5 md:px-8">
        <div className="pointer-events-auto max-w-2xl">
          <motion.div {...rise(0)} className="mb-8 flex items-center gap-3">
            <span className="text-sm text-secondary">View as</span>
            <ModeToggle id="hero" />
          </motion.div>

          <motion.h1 {...rise(0.05)} className="text-[2.75rem] font-medium leading-[1.02] tracking-[-0.03em] sm:text-6xl md:text-7xl">
            <span className="sr-only">{profile.name}, {copy.role}. </span>
            <span className={`block transition-colors duration-500 ${mode === 'developer' ? 'text-ink' : 'text-muted/60'}`}>I build AI products</span>
            <span className={`block transition-colors duration-500 ${mode === 'trainer' ? 'text-ink' : 'text-muted/60'}`}>& teach people to build them</span>
          </motion.h1>

          <div className="mt-8 min-h-[8.5rem] max-w-xl md:min-h-[7.5rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <p className="flex items-center gap-2 font-mono text-sm text-accent">
                  <span className="signal" aria-hidden="true" />
                  {copy.role}
                </p>
                <p className="mt-3 text-base leading-relaxed text-secondary md:text-lg">{copy.intro}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div {...rise(0.1)} className="mt-6 flex flex-wrap items-center gap-3">
            <a href={copy.primaryCta.href} className="btn btn-primary">
              {copy.primaryCta.label}
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a href={resume.href} download className="btn btn-ghost">
              <Download className="h-4 w-4" strokeWidth={1.5} /> {resume.label}
            </a>
          </motion.div>
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-6 right-8 z-10 hidden font-mono text-xs text-muted lg:block">
        {mode === 'developer' ? 'Layered network, signals flow forward · click to fire one' : 'Teaching tree, one node reaches many · click to share'}
      </p>
    </section>
  );
}
