import { useEffect, useRef } from 'react';

/** Trailing ring cursor that grows over interactive elements and can show a label (data-cursor="View"). */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced || !dot.current || !ring.current || !label.current) return;
    const d = dot.current;
    const r = ring.current;
    const l = label.current;
    d.style.opacity = '1';
    r.style.opacity = '1';
    const pos = { x: -100, y: -100 };
    const lag = { x: -100, y: -100 };
    let scale = 1;
    let targetScale = 1;
    let raf = 0;

    const move = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>('a,button,[data-cursor],input,textarea,select,label');
      const text = t?.dataset.cursor ?? '';
      if (t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) targetScale = 0.6;
      else targetScale = t ? (text ? 2.6 : 1.7) : 1;
      l.textContent = text;
      l.style.opacity = text ? '1' : '0';
    };
    const leave = () => {
      pos.x = -100;
      pos.y = -100;
    };
    const loop = () => {
      lag.x += (pos.x - lag.x) * 0.18;
      lag.y += (pos.y - lag.y) * 0.18;
      scale += (targetScale - scale) * 0.18;
      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      r.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0) scale(${scale.toFixed(3)})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 opacity-0 mix-blend-difference"
      >
        <span ref={label} className="font-mono text-[6px] uppercase tracking-widest text-white opacity-0 transition-opacity" />
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[71] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white opacity-0 mix-blend-difference"
      />
    </>
  );
}
