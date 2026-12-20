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
  foundCount: number;
  totalEggs: number;
  logoMorphed: boolean;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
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
  foundCount,
  totalEggs,
  logoMorphed,
}: NavbarProps) {
  const allFound = foundCount >= totalEggs;

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 82%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-5 sm:px-6">
        {/* Monogram Logo that morphs into a CPU/node emblem on theme toggle */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight"
          aria-label="Parth Thakre home"
        >
          <motion.span
            animate={{ rotate: logoMorphed ? 360 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors"
            style={{
              backgroundColor: theme === 'light' ? 'var(--surface)' : 'var(--accent-soft)',
              borderColor: theme === 'light' ? 'var(--border-strong)' : 'var(--accent-border)',
              color: theme === 'light' ? 'var(--accent-deep)' : 'var(--accent)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'light' ? (
                <motion.span
                  key="pt"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  {PROFILE.initials}
                </motion.span>
              ) : (
                <motion.span
                  key="node"
                  initial={{ scale: 0.6, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.6, opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Cpu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
          <span className="hidden sm:inline text-[var(--ink)]">{PROFILE.name}</span>
        </Link>

        {/* Desktop Multi-Route Navigation with Animated Active Pill */}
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
              className="relative rounded-lg px-3 py-1 text-[13px] font-medium transition-colors"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg border shadow-xs"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--accent-border)',
                      }}
                    />
                  )}
                  <span
                    className="relative z-10 transition-colors"
                    style={{
                      color: isActive ? 'var(--accent-strong)' : 'var(--ink-muted)',
                    }}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Action Icons */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenGuide}
            title="Secrets & Easter Eggs Guide"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[11px] font-semibold transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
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
            className="flex h-8 w-8 items-center justify-center rounded-lg border text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)] hover:text-[var(--accent-strong)] cursor-pointer"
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
                  initial={{ rotate: -40, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 40, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                >
                  <Moon className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ rotate: 40, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -40, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                >
                  <Sun className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Route Strip */}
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
              `shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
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
