import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Terminal } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import type { EggId } from '../data/easterEggs';

interface SecretTerminalProps {
  open: boolean;
  onClose: () => void;
  onUnlockEgg: (id: EggId) => void;
  onToggleMatrix: () => void;
  onTriggerParty: () => void;
  onOpenGuide: () => void;
  foundCount: number;
  totalEggs: number;
}

interface TermLine {
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_CMDS = ['help', 'whoami', 'projects', 'matrix', 'party', 'secrets'];

export function SecretTerminal({
  open,
  onClose,
  onUnlockEgg,
  onToggleMatrix,
  onTriggerParty,
  onOpenGuide,
  foundCount,
  totalEggs,
}: SecretTerminalProps) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    { type: 'accent', text: 'parth@portfolio:~$ welcome! Type "help" to see commands.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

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
            text: 'Commands: whoami · projects · skills · matrix · party · secrets · hire · clear · exit',
          },
        ]);
        break;
      case 'whoami':
        push([
          {
            type: 'accent',
            text: `${PROFILE.name} — ${PROFILE.role} (${PROFILE.location})`,
          },
          {
            type: 'out',
            text: 'Backend · Distributed Systems · GenAI/RAG · 750+ LeetCode (1680 rating).',
          },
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
      case 'matrix':
        onToggleMatrix();
        onUnlockEgg('matrix-mode');
        push([
          {
            type: 'accent',
            text: 'Phosphor CRT override toggled. Secret unlocked!',
          },
        ]);
        break;
      case 'party':
        onTriggerParty();
        onUnlockEgg('party-code');
        push([{ type: 'accent', text: '🎉 Launching confetti cannons!' }]);
        break;
      case 'secrets':
        push([
          {
            type: 'accent',
            text: `Secrets discovered: ${foundCount}/${totalEggs}. Opening guide...`,
          },
        ]);
        window.setTimeout(() => {
          onClose();
          onOpenGuide();
        }, 420);
        break;
      case 'hire':
      case 'contact':
        push([
          {
            type: 'accent',
            text: `Let's talk! Email: ${PROFILE.email}`,
          },
          {
            type: 'out',
            text: `LinkedIn: ${PROFILE.socials.linkedin}`,
          },
        ]);
        break;
      case 'clear':
        setLines([{ type: 'accent', text: 'Terminal cleared. Type "help" for commands.' }]);
        break;
      case 'exit':
      case 'quit':
        onClose();
        break;
      default:
        push([
          {
            type: 'out',
            text: `command not found: "${cmd}". Try "help", "matrix", or "party".`,
          },
        ]);
    }
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border font-mono text-xs"
            style={{
              backgroundColor: '#0b100d',
              borderColor: '#1f422e',
              boxShadow: '0 24px 64px rgba(0,0,0,0.65)',
              color: '#d4f5e2',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Titlebar */}
            <div
              className="flex items-center justify-between border-b px-4 py-2.5"
              style={{ borderColor: '#1c3626', backgroundColor: '#0f1713' }}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 inline-flex items-center gap-1.5 text-[11px] text-emerald-300/90">
                  <Terminal className="h-3 w-3" />
                  parth@portfolio ~ bash
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="rounded-md p-1 text-emerald-200/70 hover:bg-emerald-500/15 hover:text-emerald-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick command pills */}
            <div
              className="flex flex-wrap gap-1.5 border-b px-4 py-2"
              style={{ borderColor: '#172d20', backgroundColor: '#0d1410' }}
            >
              {QUICK_CMDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCommand(c)}
                  className="rounded border px-2 py-0.5 text-[10.5px] transition-colors hover:bg-emerald-500/20 cursor-pointer"
                  style={{ borderColor: '#214d35', color: '#79f2b1' }}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Output history */}
            <div className="h-64 space-y-1.5 overflow-y-auto px-4 py-3 leading-relaxed">
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.type === 'cmd'
                      ? 'text-emerald-100/70'
                      : line.type === 'accent'
                      ? 'text-emerald-400'
                      : 'text-emerald-100/90'
                  }
                >
                  {line.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Prompt input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 border-t px-4 py-2.5"
              style={{ borderColor: '#1c3626', backgroundColor: '#0f1713' }}
            >
              <span className="text-emerald-400">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='type "help", "matrix", "party"...'
                className="flex-1 bg-transparent text-xs text-emerald-100 placeholder:text-emerald-200/35 focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
