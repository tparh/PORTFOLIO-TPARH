import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { launchUnlockSpark } from '../utils/confetti';
import type { EggId } from '../data/easterEggs';

interface HeroProps {
  onUnlockEgg: (id: EggId) => void;
  onOpenGuide: () => void;
  foundCount: number;
  totalEggs: number;
  aliasPulseTrigger: number;
}

const BOOP_MESSAGES = [
  '200 OK · Coffee: 84%',
  'All 7 microservices healthy.',
  'Ping: 11ms · Building cool stuff',
  'Zero segfaults today!',
];

const FUN_ALIASES = [
  'Parth Thakre',
  'Packet Wrangler',
  'Bug Whisperer',
  'Caffeine Compiler',
  'Latency Chaser',
];

export function Hero({
  onUnlockEgg,
  onOpenGuide,
  foundCount,
  totalEggs,
  aliasPulseTrigger,
}: HeroProps) {
  const [boopText, setBoopText] = useState<string | null>(null);
  const [boopIdx, setBoopIdx] = useState(0);
  const [aliasIdx, setAliasIdx] = useState(0);
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);
  const boopTimerRef = useRef<number | null>(null);
  const aliasResetRef = useRef<number | null>(null);
  const prevTriggerRef = useRef(aliasPulseTrigger);

  // Triggered from the Cheats Guide "Try it" button
  if (aliasPulseTrigger !== prevTriggerRef.current) {
    prevTriggerRef.current = aliasPulseTrigger;
    const next = (aliasIdx + 1) % FUN_ALIASES.length;
    setAliasIdx(next === 0 ? 1 : next);
    if (aliasResetRef.current) window.clearTimeout(aliasResetRef.current);
    aliasResetRef.current = window.setTimeout(() => setAliasIdx(0), 3800);
  }

  const handleStatusBoop = (e: React.MouseEvent) => {
    e.stopPropagation();
    const msg = BOOP_MESSAGES[boopIdx % BOOP_MESSAGES.length];
    setBoopIdx((i) => i + 1);
    setBoopText(msg);
    onUnlockEgg('ping-dot');
    if (boopTimerRef.current) window.clearTimeout(boopTimerRef.current);
    boopTimerRef.current = window.setTimeout(() => setBoopText(null), 2600);
  };

  const handleTitleClick = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);

    if (tapCountRef.current >= 3) {
      tapCountRef.current = 0;
      const next = (aliasIdx + 1) % FUN_ALIASES.length;
      setAliasIdx(next === 0 ? 1 : next);
      launchUnlockSpark({ x: 0.45, y: 0.28 });
      onUnlockEgg('title-click');
      if (aliasResetRef.current) window.clearTimeout(aliasResetRef.current);
      aliasResetRef.current = window.setTimeout(() => setAliasIdx(0), 3800);
    } else {
      tapTimerRef.current = window.setTimeout(() => {
        tapCountRef.current = 0;
      }, 700);
    }
  };

  const displayName = FUN_ALIASES[aliasIdx];

  return (
    <section className="pt-10 pb-8 sm:pt-14 sm:pb-10">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        {/* Clean Portrait with Emerald Accent Ring & Boopable Live Dot */}
        <div className="relative shrink-0">
          <div
            className="h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-2xl border-2 p-0.5 transition-all duration-300"
            style={{
              borderColor: 'var(--accent-border)',
              backgroundColor: 'var(--surface)',
              boxShadow: 'var(--shadow-card-hover)',
            }}
          >
            <img
              src={PROFILE.photo}
              alt={PROFILE.name}
              className="h-full w-full rounded-[13px] object-cover object-top"
            />
          </div>

          {/* Pulsing Green Availability Dot (Easter Egg #1) */}
          <button
            type="button"
            onClick={handleStatusBoop}
            aria-label="Check live status"
            title="Poke for status"
            className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 cursor-pointer transition-transform hover:scale-115"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--accent-border)',
            }}
          >
            <span
              className="status-pulse h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
            />
          </button>

          <AnimatePresence>
            {boopText && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.92 }}
                className="absolute left-full -bottom-1 ml-3 z-20 whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium shadow-md"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent-strong)',
                }}
              >
                {boopText}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Identity & Pitch */}
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent-strong)',
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
              {PROFILE.availability}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)]">
              <MapPin className="h-3 w-3" />
              {PROFILE.location}
            </span>
          </div>

          <h1
            onClick={handleTitleClick}
            title="Psst... tap 3× quickly"
            className="inline-block cursor-pointer select-none text-3xl font-extrabold tracking-tight sm:text-4xl transition-colors"
            style={{ color: aliasIdx === 0 ? 'var(--ink)' : 'var(--accent-strong)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={displayName}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="inline-block"
              >
                {displayName}
              </motion.span>
            </AnimatePresence>
          </h1>

          <p className="mt-1 font-mono text-xs sm:text-[13px] font-medium" style={{ color: 'var(--accent-strong)' }}>
            {PROFILE.role} · {PROFILE.tagline}
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.heroBio}
          </p>
        </div>
      </div>

      {/* Primary Action Strip */}
      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <div
          className="inline-flex overflow-hidden rounded-lg border transition-all hover:shadow-sm"
          style={{ borderColor: 'var(--accent)' }}
        >
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--accent)', color: '#052016' }}
          >
            <FileText className="h-3.5 w-3.5" />
            View Resume
          </a>
          <a
            href={PROFILE.resumeUrl}
            download="Parth_Thakre_Resume.pdf"
            title="Download Resume PDF"
            aria-label="Download Resume PDF"
            className="inline-flex items-center justify-center border-l px-2.5 py-2 transition-colors hover:bg-[var(--accent-soft)]"
            style={{
              borderColor: 'var(--accent-border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--accent-strong)',
            }}
          >
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>

        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
        >
          <Github className="h-3.5 w-3.5" />
          GitHub
        </a>

        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
        >
          <Linkedin className="h-3.5 w-3.5" />
          LinkedIn
        </a>

        <a
          href={PROFILE.socials.leetcode}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:brightness-95"
          style={{
            borderColor: 'var(--amber-border)',
            backgroundColor: 'var(--amber-soft)',
            color: 'var(--amber)',
          }}
        >
          <Code2 className="h-3.5 w-3.5" />
          LeetCode
          <span className="font-mono text-[11px] opacity-85">750+</span>
        </a>

        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <Mail className="h-3.5 w-3.5" />
          Get in Touch
        </Link>
      </div>

      {/* Subtle invite to discover all 10 secrets */}
      <button
        type="button"
        onClick={onOpenGuide}
        className="mt-5 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-strong)] cursor-pointer"
      >
        <Sparkles className="h-3 w-3" style={{ color: 'var(--accent)' }} />
        <span>
          Can you find all <strong>{totalEggs} secrets</strong> hidden on this site?{' '}
          <span className="font-mono underline decoration-dotted underline-offset-4">
            {foundCount === totalEggs ? 'All 10 found!' : `${foundCount}/${totalEggs} found · guide`}
          </span>
        </span>
      </button>
    </section>
  );
}
