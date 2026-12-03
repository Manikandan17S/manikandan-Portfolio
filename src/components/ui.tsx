import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { useMode } from '../context/mode';

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({ children, delay = 0, className = '', y = 12 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ index, kicker, title, intro }: { index: string; kicker: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs text-muted">
        <span className="tabular-nums">{index}</span>
        <span className="h-px w-8 bg-line" />
        <span>{kicker}</span>
      </p>
      <h2 className="max-w-4xl text-4xl font-medium leading-[1.08] tracking-[-0.02em] md:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary md:text-lg">{intro}</p>}
    </Reveal>
  );
}

/** A Blender-rendered icon (scripts/blender-icons.py), in the current mode's accent. */
export function Icon3D({ name, size = 64, className = '' }: { name: string; size?: number; className?: string }) {
  const { mode } = useMode();
  return <img src={`/icons3d/${name}-${mode}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" className={`icon3d ${className}`} />;
}
