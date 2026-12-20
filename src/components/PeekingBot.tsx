import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { EggId } from '../data/easterEggs';

interface PeekingBotProps {
  onClickBot: () => void;
  theme: 'light' | 'dark' | 'matrix';
  waveTrigger: number;
  customQuote?: { id: number; text: string } | null;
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
  'Always check the retry loop before lunch.',
  'Cache invalidation strikes when you blink.',
  'A good schema saves three rewrites later.',
  'If it works first try, add one more test.',
  'gRPC says hello faster than REST wakes up.',
  'Redis is basically caffeinated RAM.',
  'One atomic update beats ten optimistic prayers.',
  'Docker compose up, problems down. Mostly.',
  'Dead-letter queues are just bug time capsules.',
  'Readable code is a love letter to future you.',
  'May your deploys be boring and your latency low.',
  'Still thinking about that one missing semicolon.',
  'Commit early, push cleanly, stay hydrated.',
];

const MASTER_QUOTES = [
  '9/9 found! You officially out-curiositied 99% of visitors.',
  'All secrets unlocked — feel free to just hang out with me!',
  'No more hints left. Want a fresh dev quote instead?',
  'Completionist badge earned! Parth owes you virtual chai.',
  'Seriously, 9/9? Even QA would be impressed.',
];

const NUDGE_QUOTES = [
  'Psst... hey! Over here 👋',
  'Hey! I have hints if you tap me!',
  'Psst — try clicking me!',
];

const EGG_HINTS: Record<Exclude<EggId, 'peek-bot'>, string> = {
  'text-highlight': 'Hint: Highlight a sentence on the page with your mouse!',
  'logo-hold': 'Hint: Hover & hold your cursor on the PT logo for 1s!',
  'footer-glyph': 'Hint: Check the bottom copyright line for a π symbol!',
  'mini-terminal': 'Hint: Press Ctrl+K (or Cmd+K) for a secret shell!',
  'snake-game': 'Hint: Inside the Ctrl+K terminal, try running "snake"!',
  'matrix-mode': 'Hint: Inside the Ctrl+K terminal, try typing "matrix"!',
  'party-code': 'Hint: Enter the Konami code or type "party"!',
  'lost-packet': 'Hint: Try visiting #/lost in the browser address bar!',
};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Increased by +4 seconds over the previous timings (3.8s -> 7.8s, 3.2s -> 7.2s)
const CLICK_DISPLAY_MS = 7800;
const CUSTOM_DISPLAY_MS = 7200;

export function PeekingBot({ onClickBot, theme, waveTrigger, customQuote, foundIds }: PeekingBotProps) {
  const [peeking, setPeeking] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [quote, setQuote] = useState<string | null>(null);
  const [sleeping, setSleeping] = useState(false);

  const hideTimerRef = useRef<number | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const turnRef = useRef(0);
  const nudgeIdxRef = useRef(0);
  const quoteDeckRef = useRef<string[]>([]);
  const lastQuoteRef = useRef<string>('');
  const masterShownRef = useRef(false);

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

  // Gentle "psst" / "hey" nudge if the visitor hasn't discovered the bot yet
  useEffect(() => {
    if (foundIds.includes('peek-bot')) return;

    const showNudge = () => {
      const msg = NUDGE_QUOTES[nudgeIdxRef.current % NUDGE_QUOTES.length];
      nudgeIdxRef.current += 1;
      setSleeping(false);
      setPeeking(true);
      setQuote(msg);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = window.setTimeout(() => setQuote(null), CLICK_DISPLAY_MS);
    };

    const firstTimer = window.setTimeout(showNudge, 5000);
    const repeatTimer = window.setInterval(showNudge, 28000);

    return () => {
      window.clearTimeout(firstTimer);
      window.clearInterval(repeatTimer);
    };
  }, [foundIds]);

  const drawFromDeck = (pool: string[]) => {
    if (quoteDeckRef.current.length === 0) {
      const next = shuffle(pool);
      if (next.length > 1 && next[0] === lastQuoteRef.current) {
        [next[0], next[next.length - 1]] = [next[next.length - 1], next[0]];
      }
      quoteDeckRef.current = next;
    }
    const picked = quoteDeckRef.current.shift()!;
    lastQuoteRef.current = picked;
    return picked;
  };

  const pickSmartMessage = () => {
    const turn = turnRef.current++;
    const missingHints = (Object.keys(EGG_HINTS) as Array<Exclude<EggId, 'peek-bot'>>)
      .filter((id) => !foundIds.includes(id))
      .map((id) => EGG_HINTS[id]);

    if (missingHints.length > 0 && turn % 2 === 0) {
      const hint = missingHints[Math.floor(turn / 2) % missingHints.length];
      lastQuoteRef.current = hint;
      return hint;
    }

    if (missingHints.length === 0 && !masterShownRef.current) {
      masterShownRef.current = true;
      quoteDeckRef.current = shuffle([...MASTER_QUOTES, ...GENERAL_QUOTES]);
    }

    const pool = missingHints.length === 0 ? [...MASTER_QUOTES, ...GENERAL_QUOTES] : GENERAL_QUOTES;
    return drawFromDeck(pool);
  };

  const triggerSayHi = () => {
    setSleeping(false);
    setPeeking(true);
    setQuote(pickSmartMessage());
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setQuote(null), CLICK_DISPLAY_MS);
  };

  useEffect(() => {
    if (waveTrigger > 0) {
      triggerSayHi();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [waveTrigger]);

  useEffect(() => {
    if (!customQuote) return;
    setSleeping(false);
    setPeeking(true);
    setQuote(customQuote.text);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setQuote(null), CUSTOM_DISPLAY_MS);
  }, [customQuote]);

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
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="mb-1.5 max-w-[240px] rounded-xl border px-3 py-2 font-mono text-[11px] font-medium leading-snug shadow-md"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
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
            fill={theme === 'light' ? '#1c1b18' : '#0f0f0d'}
          />
          {sleeping ? (
            <>
              <path d="M21 29h6" stroke={theme === 'light' ? '#faf9f6' : 'var(--accent)'} strokeWidth="2.2" strokeLinecap="round" />
              <path d="M37 29h6" stroke={theme === 'light' ? '#faf9f6' : 'var(--accent)'} strokeWidth="2.2" strokeLinecap="round" />
            </>
          ) : blinking ? (
            <>
              <line x1="22" y1="29" x2="27" y2="29" stroke={theme === 'light' ? '#faf9f6' : 'var(--accent)'} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="37" y1="29" x2="42" y2="29" stroke={theme === 'light' ? '#faf9f6' : 'var(--accent)'} strokeWidth="2.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="24.5" cy="29" r="3.2" fill={theme === 'light' ? '#faf9f6' : 'var(--accent)'} />
              <circle cx="39.5" cy="29" r="3.2" fill={theme === 'light' ? '#faf9f6' : 'var(--accent)'} />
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
