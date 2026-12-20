import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { TerminalSnake } from './TerminalSnake';
import type { EggId } from '../data/easterEggs';

interface SecretTerminalProps {
  open: boolean;
  startInSnake?: boolean;
  onSnakeStarted?: () => void;
  onClose: () => void;
  onUnlockEgg: (id: EggId, options?: { skipDefaultPop?: boolean; customSubtitle?: string }) => void;
  onToggleMatrix: () => void;
  onTriggerParty: () => void;
  onTriggerCoffee: () => void;
  onTriggerFlip: () => void;
  onTriggerSudoHire: () => void;
  onNewSnakeHighScore: (score: number) => void;
  onOpenGuide: () => void;
  foundCount: number;
  totalEggs: number;
}

interface TermLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_CMDS = ['help', 'whoami', 'snake', 'sudo hire', 'coffee', 'flip', 'matrix', 'party'];

export function SecretTerminal({
  open,
  startInSnake = false,
  onSnakeStarted,
  onClose,
  onUnlockEgg,
  onToggleMatrix,
  onTriggerParty,
  onTriggerCoffee,
  onTriggerFlip,
  onTriggerSudoHire,
  onNewSnakeHighScore,
  onOpenGuide,
  foundCount,
  totalEggs,
}: SecretTerminalProps) {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'shell' | 'snake'>('shell');
  const [lines, setLines] = useState<TermLine[]>([
    { type: 'accent', text: 'parth@portfolio:~$ welcome! Type "help" or "snake" to play.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      setMode('shell');
      return;
    }
    if (startInSnake) {
      setMode('snake');
      onSnakeStarted?.();
      onUnlockEgg('snake-game', {
        skipDefaultPop: true,
        customSubtitle: 'Arcade mode unlocked! Steer with Arrows or WASD.',
      });
      return;
    }
    const t = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 180);
    return () => window.clearTimeout(t);
  }, [open, startInSnake, onSnakeStarted, onUnlockEgg]);

  useEffect(() => {
    if (mode === 'shell' && logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [lines, mode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (mode === 'snake') setMode('shell');
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, mode, onClose]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const push = (entries: TermLine[]) => {
      setLines((prev) => [...prev, { type: 'cmd', text: `> ${raw.trim()}` }, ...entries]);
    };

    switch (cmd) {
      case 'help':
      case 'ls':
        push([
          {
            type: 'out',
            text: 'Commands: whoami · projects · skills · snake · sudo hire · coffee · flip · matrix · party · secrets · clear · exit',
          },
        ]);
        break;
      case 'snake':
      case 'game':
        push([{ type: 'accent', text: 'Launching Terminal Snake...' }]);
        setMode('snake');
        onUnlockEgg('snake-game', {
          skipDefaultPop: true,
          customSubtitle: 'Arcade mode unlocked! Steer with Arrows or WASD.',
        });
        break;
      case 'whoami':
        push([
          { type: 'accent', text: `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location})` },
          { type: 'out', text: 'Backend · Distributed Systems · GenAI/RAG · 750+ LeetCode (1680 rating).' },
        ]);
        break;
      case 'projects':
        push(
          PROJECTS.map((p, i) => ({
            type: 'out' as const,
            text: `0${i + 1}. ${p.name} — ${p.architectureType} (${p.githubUrl})`,
          }))
        );
        break;
      case 'skills':
        push([
          {
            type: 'out',
            text: 'Core: C++, TypeScript, Node.js, gRPC, Kafka, PostgreSQL, Redis, Docker, FastAPI, ChromaDB, LangChain, OpenTelemetry, Jaeger.',
          },
        ]);
        break;
      case 'sudo hire':
      case 'sudo':
        onTriggerSudoHire();
        push([
          { type: 'accent', text: 'ACCESS GRANTED · Root privilege unlocked!' },
          { type: 'out', text: `Ready to build great systems. Reach out: ${PROFILE.email}` },
        ]);
        break;
      case 'coffee':
        onTriggerCoffee();
        push([{ type: 'accent', text: 'Fresh espresso compiled · +20 focus!' }]);
        break;
      case 'flip':
      case 'barrel':
      case 'roll':
        onTriggerFlip();
        push([{ type: 'accent', text: 'Initiating 360° barrel roll...' }]);
        break;
      case 'matrix':
        onToggleMatrix();
        onUnlockEgg('matrix-mode');
        push([{ type: 'accent', text: 'Phosphor Matrix override toggled! Secret unlocked.' }]);
        break;
      case 'party':
        onTriggerParty();
        onUnlockEgg('party-code');
        push([{ type: 'accent', text: 'Launching confetti cannons!' }]);
        break;
      case 'secrets':
        push([{ type: 'accent', text: `Secrets found: ${foundCount}/${totalEggs}. Opening guide...` }]);
        window.setTimeout(() => {
          onClose();
          onOpenGuide();
        }, 260);
        break;
      case 'hire':
      case 'contact':
        push([
          { type: 'accent', text: `Let's talk! Email: ${PROFILE.email}` },
          { type: 'out', text: `LinkedIn: ${PROFILE.socials.linkedin}` },
        ]);
        break;
      case 'clear':
        setLines([{ type: 'accent', text: 'Terminal cleared. Type "help" or "snake".' }]);
        break;
      case 'exit':
      case 'quit':
        onClose();
        break;
      default:
        push([
          {
            type: 'out',
            text: `command not found: "${cmd}". Try "help", "snake", "matrix", or "party".`,
          },
        ]);
    }
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="terminal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(8, 10, 15, 0.72)' }}
          onClick={onClose}
        >
          <motion.div
            key="terminal-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border font-mono text-xs will-change-transform"
            style={{
              backgroundColor: '#0e1117',
              borderColor: '#262d3b',
              boxShadow: '0 22px 54px rgba(0,0,0,0.55)',
              color: '#e2e8f0',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Titlebar */}
            <div
              className="flex items-center justify-between border-b px-4 py-2.5"
              style={{ borderColor: '#1f2532', backgroundColor: '#131722' }}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-stone-300/80" />
                <span className="ml-2 inline-flex items-center gap-1.5 text-[11px] text-stone-300">
                  <Terminal className="h-3 w-3 text-amber-300" />
                  {mode === 'snake' ? 'parth@portfolio ~ snake' : 'parth@portfolio ~ bash'}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-slate-100 cursor-pointer transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {mode === 'snake' ? (
              <TerminalSnake
                onExit={() => {
                  setMode('shell');
                  window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 80);
                }}
                onNewHighScore={onNewSnakeHighScore}
              />
            ) : (
              <>
                <div
                  className="flex flex-wrap gap-1.5 border-b px-4 py-2"
                  style={{ borderColor: '#1b202c', backgroundColor: '#10141d' }}
                >
                  {QUICK_CMDS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => runCommand(c)}
                      className="rounded border px-2 py-0.5 text-[10.5px] transition-colors hover:bg-white/10 cursor-pointer"
                      style={{
                        borderColor: c === 'snake' ? '#9a5b13' : '#3a3832',
                        color: c === 'snake' ? '#fcd34d' : '#e7e5e0',
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <div
                  ref={logRef}
                  className="h-64 space-y-1.5 overflow-y-auto px-4 py-3 leading-relaxed"
                >
                  {lines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.type === 'cmd'
                          ? 'text-slate-400'
                          : line.type === 'accent'
                          ? 'text-amber-300'
                          : 'text-stone-200'
                      }
                    >
                      {line.text}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(input);
                  }}
                  className="flex items-center gap-2 border-t px-4 py-2.5"
                  style={{ borderColor: '#1f2532', backgroundColor: '#131722' }}
                >
                  <span className="text-amber-300">$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='type "help", "snake", "matrix", "party"...'
                    className="flex-1 bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
                    autoComplete="off"
                    spellCheck={false}
                  />
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
