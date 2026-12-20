import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { EggId } from '../data/easterEggs';

interface PeekingBotProps {
  onClickBot: () => void;
  theme: 'light' | 'dark' | 'matrix';
  waveTrigger: number;
  foundIds: EggId[];
}

const GENERAL_QUOTES = [
  'Works on my container!',
  '750+ LC solved, still fear off-by-one bugs.',
  'Kafka consumers are currently vibing.',
  'Did you inspect OrderPulse’s diagrams yet?',
  'Zero unhandled promise rejections today!',
  'Pro tip: never skip idempotency keys.',
  'Sleep is just garbage collection for humans.',
  'Jaeger traces > console.log debugging.',
  'Ship small, trace everything, breathe easy.',
];

const EGG_HINTS: Record<Exclude<EggId, 'peek-bot'>, string> = {
  'ping-dot': 'Hint: Poke the tiny pulsing green dot on Parth’s photo!',
  'theme-flip': 'Hint: Flip the sun/moon theme toggle — watch PT morph!',
  'title-click': 'Hint: Tap the big "Parth Thakre" heading 3× quickly!',
  'blueprint-pulse': 'Hint: Double-click any green section number like 01 or 02!',
  'wave-signal': 'Hint: Visit Contact & press Wave, Ping, or Coffee!',
  'mini-terminal': 'Hint: Press Ctrl+K (or Cmd+K) for a secret shell!',
  'matrix-mode': 'Hint: Inside the Ctrl+K terminal, try typing "matrix"!',
  'party-code': 'Hint: Try typing "party" anywhere outside a form!',
  'console-egg': 'Hint: Open F12 Console and run window.findSecret()!',
};

export function PeekingBot({ onClickBot, theme, waveTrigger, foundIds }: PeekingBotProps) {
  const [peeking, setPeeking] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [quote, setQuote] = useState<string | null>(null);
  const [turn, setTurn] = useState(0);
  const [sleeping, setSleeping] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setPeeking(window.scrollY > 100);
      setSleeping(false);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => setSleeping(true), 22000);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 180);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const pickSmartMessage = () => {
    const missingHints = (Object.keys(EGG_HINTS) as Array<Exclude<EggId, 'peek-bot'>>)
      .filter((id) => !foundIds.includes(id))
      .map((id) => EGG_HINTS[id]);

    // Alternate between an undiscovered secret hint and a witty dev quip!
    if (missingHints.length > 0 && turn % 2 === 0) {
      return missingHints[Math.floor(turn / 2) % missingHints.length];
    }
    if (missingHints.length === 0 && turn % 3 === 0) {
      return 'Legend! You found all 10/10 secrets! 🏆';
    }
    return GENERAL_QUOTES[turn % GENERAL_QUOTES.length];
  };

  const triggerSayHi = () => {
    setSleeping(false);
    setPeeking(true);
    setQuote(pickSmartMessage());
    setTurn((t) => t + 1);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setQuote(null), 3800);
  };

  useEffect(() => {
    if (waveTrigger > 0) {
      triggerSayHi();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waveTrigger]);

  const handleClick = () => {
    triggerSayHi();
    onClickBot();
  };

  return (
    <div className="fixed bottom-0 right-4 z-30 flex flex-col items-end sm:right-6">
      <AnimatePresence>
        {quote && (
          <motion.div
            key={quote}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.9 }}
            className="mb-1.5 max-w-[235px] rounded-xl border px-3 py-2 font-mono text-[11px] font-medium leading-snug shadow-md"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--accent-border)',
              color: 'var(--ink)',
            }}
          >
            {quote}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleClick}
        initial={false}
        animate={{ y: peeking ? 2 : 18 }}
        whileHover={{ y: -2, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        aria-label="Say hi to peeking bot"
        title="Click me for hints & dev quips!"
        className="relative flex h-12 w-14 items-end justify-center cursor-pointer select-none focus:outline-none"
      >
        <svg viewBox="0 0 64 52" className="h-12 w-14 drop-shadow-sm" aria-hidden="true">
          <line x1="32" y1="12" x2="32" y2="4" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="4" r="3" fill={sleeping ? 'var(--ink-muted)' : 'var(--accent)'} />
          <rect
            x="10"
            y="12"
            width="44"
            height="42"
            rx="12"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="2.5"
          />
          <rect
            x="16"
            y="21"
            width="32"
            height="16"
            rx="6"
            fill={theme === 'light' ? '#101b15' : '#06110b'}
          />
          {sleeping ? (
            <>
              <path d="M21 29h6" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M37 29h6" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
            </>
          ) : blinking ? (
            <>
              <line x1="22" y1="29" x2="27" y2="29" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="37" y1="29" x2="42" y2="29" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="24.5" cy="29" r="3.2" fill="var(--accent)" />
              <circle cx="39.5" cy="29" r="3.2" fill="var(--accent)" />
              <circle cx="25.5" cy="28" r="1" fill="#ffffff" />
              <circle cx="40.5" cy="28" r="1" fill="#ffffff" />
            </>
          )}
          <path d="M27 42q5 3.5 10 0" fill="none" stroke="var(--ink-muted)" strokeWidth="2" strokeLinecap="round" />
          <rect x="13" y="45" width="9" height="6" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
          <rect x="42" y="45" width="9" height="6" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.5" />
        </svg>

        {sleeping && (
          <span className="pointer-events-none absolute -top-2 right-0 font-mono text-[10px] font-bold text-[var(--ink-muted)] animate-pulse">
            zZ
          </span>
        )}
      </motion.button>
    </div>
  );
}
