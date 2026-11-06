import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Mode } from '../data/profile';

type ModeCtx = { mode: Mode; setMode: (m: Mode) => void };

const Ctx = createContext<ModeCtx | null>(null);

function initialMode(): Mode {
  // ?view=trainer lets you share a link that opens straight in Trainer mode.
  try {
    const q = new URLSearchParams(window.location.search).get('view');
    if (q === 'trainer' || q === 'developer') return q;
    const saved = window.localStorage.getItem('portfolio-mode');
    if (saved === 'trainer' || saved === 'developer') return saved;
  } catch {
    /* storage may be blocked; fall through */
  }
  return 'developer';
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(initialMode);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    try {
      window.localStorage.setItem('portfolio-mode', m);
      const url = new URL(window.location.href);
      url.searchParams.set('view', m);
      window.history.replaceState(null, '', url);
    } catch {
      /* ignore */
    }
  }, []);

  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export function useMode() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useMode must be used inside ModeProvider');
  return ctx;
}
