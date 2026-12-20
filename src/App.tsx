import { useState, useEffect, useCallback, useRef } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy } from 'lucide-react';
import { Navbar, type ThemeMode } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { SkillsPage } from './pages/SkillsPage';
import { EducationPage } from './pages/EducationPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectModal } from './components/ProjectModal';
import { PeekingBot } from './components/PeekingBot';
import { SecretTerminal } from './components/SecretTerminal';
import { SecretsGuideModal } from './components/SecretsGuideModal';
import { EASTER_EGGS, type EggId } from './data/easterEggs';
import { PROFILE, type ProjectItem } from './data/portfolio';
import {
  launchMicroPop,
  launchCoffeeSparkles,
  launchGoldShower,
  launchMatrixPulse,
  launchTechBurst,
  launchPartyCannons,
  launchFinaleCelebration,
} from './utils/confetti';

const STORAGE_THEME = 'pt-theme';
const STORAGE_EGGS = 'pt-found-eggs-v4';
const DEFAULT_TITLE = 'Parth Thakre — Software Engineer · Backend, Distributed Systems & AI';
const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_THEME) as ThemeMode | null;
    if (saved === 'light' || saved === 'dark' || saved === 'matrix') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function getInitialEggs(): EggId[] {
  try {
    const raw = localStorage.getItem(STORAGE_EGGS);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    const valid = new Set(EASTER_EGGS.map((e) => e.id));
    return parsed.filter((id): id is EggId => valid.has(id as EggId));
  } catch {
    return [];
  }
}

declare global {
  interface Window {
    findSecret?: () => string;
  }
}

interface ToastState {
  id: number;
  title: string;
  subtitle: string;
  finale?: boolean;
}

function PortfolioShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lastNormalTheme, setLastNormalTheme] = useState<'light' | 'dark'>(() =>
    getInitialTheme() === 'light' ? 'light' : 'dark'
  );
  const [foundIds, setFoundIds] = useState<EggId[]>(getInitialEggs);
  const [logoMorphed, setLogoMorphed] = useState(false);
  const [diagramProject, setDiagramProject] = useState<ProjectItem | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [botWaveTrigger, setBotWaveTrigger] = useState(0);
  const [botCustomQuote, setBotCustomQuote] = useState<{ id: number; text: string } | null>(null);
  const [aliasPulseTrigger, setAliasPulseTrigger] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const konamiIdxRef = useRef(0);
  const typedPartyRef = useRef('');
  const wasHiddenRef = useRef(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // ignore
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'light' ? '#faf9f6' : theme === 'matrix' ? '#030805' : '#121210'
      );
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EGGS, JSON.stringify(foundIds));
    } catch {
      // ignore
    }
  }, [foundIds]);

  const showToast = useCallback((title: string, subtitle: string, finale = false) => {
    setToast({ id: Date.now(), title, subtitle, finale });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), finale ? 5600 : 3200);
  }, []);

  const unlockEgg = useCallback(
    (id: EggId, options?: { skipDefaultPop?: boolean; customSubtitle?: string }) => {
      const meta = EASTER_EGGS.find((e) => e.id === id);
      if (!meta) return;

      setFoundIds((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        if (next.length === EASTER_EGGS.length) {
          launchFinaleCelebration();
          showToast(
            `🏆 All ${EASTER_EGGS.length}/${EASTER_EGGS.length} Secrets Unlocked!`,
            'Every unique mechanic discovered — legend status achieved!',
            true
          );
        } else {
          if (!options?.skipDefaultPop) {
            launchMicroPop({ x: 0.5, y: 0.86 });
          }
          showToast(
            `Secret ${next.length}/${EASTER_EGGS.length} · ${meta.title}`,
            options?.customSubtitle ?? 'Nice find! Click the peeking bot if you want another hint.'
          );
        }
        return next;
      });
    },
    [showToast]
  );

  // Smooth theme toggle (no longer an easter egg)
  const toggleTheme = useCallback(() => {
    setLogoMorphed((v) => !v);
    setTheme((current) => {
      if (current === 'matrix') return lastNormalTheme;
      const next = current === 'light' ? 'dark' : 'light';
      setLastNormalTheme(next);
      return next;
    });
  }, [lastNormalTheme]);

  // Unique mechanic: hover & hold PT logo 1s -> 360° barrel roll
  const triggerBarrelRoll = useCallback(() => {
    setRolling(false);
    window.requestAnimationFrame(() => {
      setRolling(true);
      window.setTimeout(() => setRolling(false), 900);
    });
    unlockEgg('logo-hold', {
      skipDefaultPop: true,
      customSubtitle: 'Weeee — 360° barrel roll unlocked!',
    });
  }, [unlockEgg]);

  const toggleMatrix = useCallback(() => {
    setTheme((current) => {
      if (current === 'matrix') return lastNormalTheme;
      setLastNormalTheme(current);
      return 'matrix';
    });
    launchMatrixPulse();
    unlockEgg('matrix-mode', {
      skipDefaultPop: true,
      customSubtitle: 'Phosphor CRT override active.',
    });
  }, [lastNormalTheme, unlockEgg]);

  const triggerParty = useCallback(() => {
    launchPartyCannons();
    unlockEgg('party-code', {
      skipDefaultPop: true,
      customSubtitle: 'Party cannons deployed!',
    });
  }, [unlockEgg]);

  // Fun bonus shell commands (not duplicate secrets!)
  const triggerBonusCoffee = useCallback(() => {
    launchCoffeeSparkles({ x: 0.5, y: 0.78 });
    showToast('Bonus · Espresso Compiled', '☕ +20 focus! (Just a shell perk.)');
  }, [showToast]);

  const triggerBonusSudoHire = useCallback(() => {
    launchGoldShower();
    showToast('Bonus · ACCESS GRANTED', 'Root perk unlocked — inbox is open!');
  }, [showToast]);

  // Unique mechanic: Highlighting text anywhere on the page catches the bot's attention
  useEffect(() => {
    let debounceId: number | null = null;
    const onSelectionChange = () => {
      if (debounceId) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(() => {
        const sel = window.getSelection()?.toString().trim() ?? '';
        if (sel.length >= 8) {
          setBotCustomQuote({ id: Date.now(), text: 'Nice highlight! Ctrl+C? 👀' });
          unlockEgg('text-highlight', {
            skipDefaultPop: true,
            customSubtitle: 'The peeking bot caught you selecting text!',
          });
        }
      }, 280);
    };
    document.addEventListener('selectionchange', onSelectionChange);
    return () => {
      document.removeEventListener('selectionchange', onSelectionChange);
      if (debounceId) window.clearTimeout(debounceId);
    };
  }, [unlockEgg]);

  // Unique mechanic: Switching browser tab & coming back triggers a warm welcome
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        wasHiddenRef.current = true;
        document.title = 'Come back! (•_•)';
      } else if (wasHiddenRef.current) {
        wasHiddenRef.current = false;
        document.title = DEFAULT_TITLE;
        launchGoldShower();
        unlockEgg('tab-wanderer', {
          skipDefaultPop: true,
          customSubtitle: 'Welcome back, explorer!',
        });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      document.title = DEFAULT_TITLE;
    };
  }, [unlockEgg]);

  // Unique mechanic: DevTools Console Whisper
  useEffect(() => {
    console.log(
      `%c  PT %c Hey curious dev! Found the console?\n%cRun %cwindow.findSecret()%c to unlock a secret. Or press Ctrl+K on the page!`,
      'background:#272522;color:#faf9f6;font-weight:800;padding:3px 6px;border-radius:4px;font-family:monospace;',
      'color:#9a5b13;font-weight:700;font-family:monospace;',
      'color:#6f6c64;font-family:monospace;',
      'color:#d97706;font-weight:700;font-family:monospace;',
      'color:#6f6c64;font-family:monospace;'
    );
    window.findSecret = () => {
      launchTechBurst();
      unlockEgg('console-egg', {
        skipDefaultPop: true,
        customSubtitle: 'Classic DevTools explorer!',
      });
      return '🎉 200 OK — Console secret unlocked! Check the top-right counter.';
    };
    return () => {
      delete window.findSecret;
    };
  }, [unlockEgg]);

  // Global keyboard shortcuts: Ctrl/Cmd+K shell + Konami / "party"
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((open) => {
          const next = !open;
          if (next) unlockEgg('mini-terminal', { skipDefaultPop: true });
          return next;
        });
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (isTypingField) return;

      if (e.key.toLowerCase() === KONAMI[konamiIdxRef.current].toLowerCase()) {
        konamiIdxRef.current += 1;
        if (konamiIdxRef.current === KONAMI.length) {
          konamiIdxRef.current = 0;
          triggerParty();
        }
      } else {
        konamiIdxRef.current = 0;
      }

      if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
        typedPartyRef.current = (typedPartyRef.current + e.key.toLowerCase()).slice(-5);
        if (typedPartyRef.current === 'party') {
          typedPartyRef.current = '';
          triggerParty();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerParty, unlockEgg]);

  const handleTriggerFromGuide = (id: EggId) => {
    switch (id) {
      case 'ping-dot':
        setGuideOpen(false);
        navigate('/');
        unlockEgg('ping-dot');
        break;
      case 'title-click':
        setGuideOpen(false);
        navigate('/');
        setAliasPulseTrigger((n) => n + 1);
        unlockEgg('title-click');
        break;
      case 'peek-bot':
        setGuideOpen(false);
        setBotWaveTrigger((n) => n + 1);
        unlockEgg('peek-bot', { skipDefaultPop: true });
        break;
      case 'text-highlight':
        setGuideOpen(false);
        setBotCustomQuote({ id: Date.now(), text: 'Nice highlight! Ctrl+C? 👀' });
        unlockEgg('text-highlight', {
          skipDefaultPop: true,
          customSubtitle: 'The peeking bot caught you selecting text!',
        });
        break;
      case 'footer-glyph':
        setGuideOpen(false);
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        launchMicroPop({ x: 0.38, y: 0.92 });
        unlockEgg('footer-glyph', {
          skipDefaultPop: true,
          customSubtitle: 'Sharp eyes — spotted the sneaky π glyph!',
        });
        break;
      case 'logo-hold':
        setGuideOpen(false);
        window.setTimeout(() => triggerBarrelRoll(), 140);
        break;
      case 'mini-terminal':
        setGuideOpen(false);
        setTerminalOpen(true);
        unlockEgg('mini-terminal', { skipDefaultPop: true });
        break;
      case 'matrix-mode':
        toggleMatrix();
        break;
      case 'party-code':
        triggerParty();
        break;
      case 'tab-wanderer':
        launchGoldShower();
        unlockEgg('tab-wanderer', {
          skipDefaultPop: true,
          customSubtitle: 'Welcome back, explorer!',
        });
        break;
      case 'lost-packet':
        setGuideOpen(false);
        navigate('/lost');
        break;
      case 'console-egg':
        if (typeof window.findSecret === 'function') {
          console.log(window.findSecret());
        } else {
          launchTechBurst();
          unlockEgg('console-egg', { skipDefaultPop: true });
        }
        break;
    }
  };

  const resetSecrets = () => {
    setFoundIds([]);
    if (theme === 'matrix') setTheme(lastNormalTheme);
    showToast('Secrets reset', 'Happy hunting again!');
  };

  return (
    <div className="relative min-h-screen">
      <div className="hero-aurora pointer-events-none absolute inset-x-0 top-0 h-[440px]" />
      <div
        className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-80 opacity-45"
        style={{
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => {
          setTerminalOpen(true);
          unlockEgg('mini-terminal', { skipDefaultPop: true });
        }}
        onOpenGuide={() => setGuideOpen(true)}
        onLogoHoldCharge={triggerBarrelRoll}
        foundCount={foundIds.length}
        totalEggs={EASTER_EGGS.length}
        logoMorphed={logoMorphed}
      />

      <main className={`relative mx-auto max-w-4xl px-5 sm:px-6 ${rolling ? 'barrel-roll-active' : ''}`}>
        <AnimatePresence>
          {theme === 'matrix' && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-4 flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2 font-mono text-[11px]"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              <span>SYSTEM OVERRIDE: Phosphor Matrix Theme Active</span>
              <button
                type="button"
                onClick={toggleMatrix}
                className="underline decoration-dotted underline-offset-4 hover:opacity-80 cursor-pointer"
              >
                Exit
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Routes location={location}>
              <Route
                path="/"
                element={
                  <HomePage
                    onUnlockEgg={unlockEgg}
                    onOpenGuide={() => setGuideOpen(true)}
                    onOpenDiagram={setDiagramProject}
                    foundCount={foundIds.length}
                    totalEggs={EASTER_EGGS.length}
                    aliasPulseTrigger={aliasPulseTrigger}
                  />
                }
              />
              <Route
                path="/projects"
                element={
                  <ProjectsPage
                    onOpenDiagram={setDiagramProject}
                    onUnlockEgg={unlockEgg}
                  />
                }
              />
              <Route
                path="/experience"
                element={<ExperiencePage onUnlockEgg={unlockEgg} />}
              />
              <Route
                path="/skills"
                element={<SkillsPage onUnlockEgg={unlockEgg} />}
              />
              <Route
                path="/education"
                element={<EducationPage onUnlockEgg={unlockEgg} />}
              />
              <Route
                path="/contact"
                element={<ContactPage />}
              />
              <Route
                path="*"
                element={
                  <NotFoundPage
                    onUnlockEgg={unlockEgg}
                    onOpenTerminal={() => {
                      setTerminalOpen(true);
                      unlockEgg('mini-terminal', { skipDefaultPop: true });
                    }}
                  />
                }
              />
            </Routes>
          </motion.div>
        </AnimatePresence>

        <footer className="mt-6 border-t py-10" style={{ borderColor: 'var(--border)' }}>
          <div
            className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center"
            style={{
              backgroundColor: foundIds.length === EASTER_EGGS.length ? 'var(--amber-soft)' : 'var(--surface-subtle)',
              borderColor: foundIds.length === EASTER_EGGS.length ? 'var(--amber-border)' : 'var(--border)',
            }}
          >
            <div>
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                {foundIds.length === EASTER_EGGS.length ? (
                  <Trophy className="h-4 w-4" style={{ color: 'var(--amber)' }} />
                ) : (
                  <Sparkles className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                )}
                <span>
                  {foundIds.length === EASTER_EGGS.length
                    ? `You found all ${EASTER_EGGS.length}/${EASTER_EGGS.length} secrets!`
                    : `Can you find all ${EASTER_EGGS.length} secrets & easter eggs hidden here?`}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                {foundIds.length}/{EASTER_EGGS.length} discovered — every secret has a completely unique trigger!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent)] cursor-pointer"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: foundIds.length === EASTER_EGGS.length ? 'var(--amber-border)' : 'var(--accent-border)',
                color: foundIds.length === EASTER_EGGS.length ? 'var(--amber)' : 'var(--accent-strong)',
              }}
            >
              Secrets &amp; Cheats Guide
            </button>
          </div>

          <div className="flex flex-col items-center justify-between gap-2 text-xs text-[var(--ink-muted)] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.{' '}
              <button
                type="button"
                onClick={() => {
                  launchMicroPop({ x: 0.38, y: 0.92 });
                  unlockEgg('footer-glyph', {
                    skipDefaultPop: true,
                    customSubtitle: 'Sharp eyes — spotted the sneaky π glyph!',
                  });
                }}
                aria-label="Sneaky footer glyph"
                title="π"
                className="ml-0.5 inline-block font-mono text-[11px] opacity-35 transition-all hover:scale-125 hover:opacity-100 hover:text-[var(--amber)] cursor-pointer"
              >
                π
              </button>
            </p>
            <p className="font-mono text-[11px]">
              Press <kbd className="rounded border px-1.5 py-0.5 text-[10px]" style={{ borderColor: 'var(--border-strong)' }}>Ctrl+K</kbd> for shell · type <span style={{ color: 'var(--accent-strong)' }}>party</span>
            </p>
          </div>
        </footer>
      </main>

      <PeekingBot
        theme={theme}
        waveTrigger={botWaveTrigger}
        customQuote={botCustomQuote}
        foundIds={foundIds}
        onClickBot={() => unlockEgg('peek-bot', { skipDefaultPop: true })}
      />

      <ProjectModal
        project={diagramProject}
        onClose={() => setDiagramProject(null)}
      />

      <SecretTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onUnlockEgg={unlockEgg}
        onToggleMatrix={toggleMatrix}
        onTriggerParty={triggerParty}
        onTriggerCoffee={triggerBonusCoffee}
        onTriggerFlip={triggerBarrelRoll}
        onTriggerSudoHire={triggerBonusSudoHire}
        onOpenGuide={() => setGuideOpen(true)}
        foundCount={foundIds.length}
        totalEggs={EASTER_EGGS.length}
      />

      <SecretsGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        foundIds={foundIds}
        onTriggerEgg={handleTriggerFromGuide}
        onReset={resetSecrets}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 rounded-xl border px-4 py-3 shadow-lg will-change-transform"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: toast.finale ? 'var(--amber-border)' : 'var(--accent-border)',
              boxShadow: 'var(--shadow-float)',
            }}
          >
            <div className="flex items-start gap-2.5">
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0"
                style={{ color: toast.finale ? 'var(--amber)' : 'var(--accent)' }}
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--ink)]">{toast.title}</p>
                <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">{toast.subtitle}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <PortfolioShell />
    </HashRouter>
  );
}

export default App;
