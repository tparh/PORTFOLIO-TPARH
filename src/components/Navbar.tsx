import { useState, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Terminal, Sparkles, Cpu } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export type ThemeMode = 'light' | 'dark' | 'matrix';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenTerminal: () => void;
  onOpenGuide: () => void;
  onLogoHoldCharge: () => void;
  foundCount: number;
  totalEggs: number;
  logoMorphed: boolean;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'Education', to: '/education' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenTerminal,
  onOpenGuide,
  onLogoHoldCharge,
  foundCount,
  totalEggs,
  logoMorphed,
}: NavbarProps) {
  const allFound = foundCount >= totalEggs;
  const [charging, setCharging] = useState(false);
  const holdTimerRef = useRef<number | null>(null);

  const startHold = () => {
    setCharging(true);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      setCharging(false);
      onLogoHoldCharge();
    }, 1000);
  };

  const cancelHold = () => {
    setCharging(false);
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 88%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-5 sm:px-6">
        <Link
          to="/"
          onMouseEnter={startHold}
          onMouseLeave={cancelHold}
          className="group flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight"
          aria-label="Parth Thakre home"
          title="Hold cursor here for 1s..."
        >
          <motion.span
            animate={{
              rotate: logoMorphed ? 360 : 0,
              scale: charging ? 1.12 : 1,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors"
            style={{
              backgroundColor: charging ? 'var(--amber-soft)' : theme === 'light' ? 'var(--surface)' : 'var(--accent-soft)',
              borderColor: charging ? 'var(--amber)' : theme === 'light' ? 'var(--border-strong)' : 'var(--accent-border)',
              color: charging ? 'var(--amber)' : theme === 'light' ? 'var(--ink)' : 'var(--accent)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="pt"
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.65, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  {PROFILE.initials}
                </motion.span>
              ) : (
                <motion.span
                  key="node"
                  initial={{ scale: 0.65, opacity: 0, rotate: -40 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.65, opacity: 0, rotate: 40 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Cpu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
          <span className="hidden sm:inline text-[var(--ink)]">{PROFILE.name}</span>
        </Link>

        <nav
          className="hidden md:flex items-center gap-0.5 rounded-xl border p-1"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderColor: 'var(--border)',
          }}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className="relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border shadow-xs"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border-strong)',
                      }}
                    />
                  )}
                  <span
                    className="relative z-10 transition-colors"
                    style={{
                      color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                    }}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenGuide}
            title="Secrets & Easter Eggs Guide"
            className="inline-flex h-8.5 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs font-semibold transition-transform active:scale-[0.96] cursor-pointer"
            style={{
              backgroundColor: allFound ? 'var(--amber-soft)' : 'var(--accent-soft)',
              borderColor: allFound ? 'var(--amber-border)' : 'var(--accent-border)',
              color: allFound ? 'var(--amber)' : 'var(--accent-strong)',
            }}
          >
            <Sparkles className="h-3 w-3" />
            <span>
              {foundCount}/{totalEggs}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            title="Open secret terminal (Ctrl+K)"
            aria-label="Open secret terminal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <Terminal className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={`Switch theme (current: ${theme})`}
            aria-label="Toggle color theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)] hover:text-[var(--accent)] cursor-pointer"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="moon"
                  initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 35, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.14 }}
                >
                  <Moon className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ rotate: 35, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -35, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.14 }}
                >
                  <Sun className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <div
        className="flex md:hidden items-center gap-1 overflow-x-auto border-t px-4 py-1.5 [scrollbar-width:none]"
        style={{ borderColor: 'var(--border)' }}
      >
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `shrink-0 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                isActive ? 'font-semibold' : ''
              }`
            }
            style={({ isActive }) => ({
              backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
              color: isActive ? 'var(--accent-strong)' : 'var(--ink-muted)',
            })}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
