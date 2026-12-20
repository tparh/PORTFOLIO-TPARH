import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  Mail,
  Send,
  Github,
  Linkedin,
  Code2,
  FileText,
  Clock,
  Coffee,
  Hand,
  Zap,
  Activity,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { popConfetti, launchUnlockSpark } from '../utils/confetti';
import { SectionHeading } from '../components/SectionHeading';
import type { EggId } from '../data/easterEggs';

function getNagpurTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString();
  }
}

export function ContactPage({
  onUnlockEgg,
}: {
  onUnlockEgg: (id: EggId) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  // Redesigned Interactive Signal Switchboard state (replaces Live Courier Ping)
  const [clock, setClock] = useState(getNagpurTime);
  const [signalBusy, setSignalBusy] = useState(false);
  const [lastSignal, setLastSignal] = useState('System nominal · listening for hellos');
  const [waveCount, setWaveCount] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setClock(getNagpurTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const triggerSignal = (kind: 'wave' | 'ping' | 'coffee') => {
    setSignalBusy(true);
    setWaveCount((c) => c + 1);
    onUnlockEgg('wave-signal');
    launchUnlockSpark({ x: 0.5, y: 0.34 });

    if (kind === 'wave') {
      setLastSignal('WAVE RECEIVED · Hey there! Thanks for stopping by 👋');
    } else if (kind === 'ping') {
      const ms = Math.floor(7 + Math.random() * 14);
      setLastSignal(`200 OK · heartbeat ACK from Nagpur in ${ms}ms`);
    } else {
      setLastSignal('FUEL +1 · Brewing virtual espresso for the next commit ☕');
    }

    window.setTimeout(() => setSignalBusy(false), 1200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    popConfetti({ x: 0.42, y: 0.62 }, 58);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent(
      `Hello Parth — ${name.trim() ? `from ${name.trim()}` : 'Portfolio Inquiry'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Visitor'}${email.trim() ? ` (${email.trim()})` : ''}`
    );
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_self');
    setSentNotice(true);
    popConfetti({ x: 0.58, y: 0.68 }, 62);
    window.setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <div className="py-10 sm:py-12">
      <div className="mb-8">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-strong)',
          }}
        >
          Inbox Open
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)]">
          Get in Touch
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-secondary)]">
          Always happy to chat about backend roles, distributed systems, RAG builds, or interesting engineering ideas.
        </p>
      </div>

      <SectionHeading
        index="01"
        title="Reach Out"
        subtitle="Direct email & quick signal"
        onUnlockEgg={onUnlockEgg}
      />

      <div className="card-surface overflow-hidden rounded-2xl p-5 sm:p-6">
        {/* Redesigned Creative Header: Live Presence & Signal Switchboard */}
        <div
          className="mb-6 overflow-hidden rounded-xl border p-4 sm:p-5"
          style={{
            background:
              'linear-gradient(135deg, var(--accent-soft) 0%, var(--surface-subtle) 65%)',
            borderColor: 'var(--accent-border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold" style={{ color: 'var(--accent-strong)' }}>
              <Activity className="h-3.5 w-3.5" />
              LIVE TELEMETRY · NAGPUR, IN
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <Clock className="h-3 w-3" style={{ color: 'var(--accent)' }} />
              {clock} IST
            </div>
          </div>

          {/* Animated ECG / Heartbeat Waveform */}
          <div className="relative my-3.5 h-12 overflow-hidden rounded-lg border px-2" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              {/* Subtle faint baseline */}
              <path
                d="M0 30 L110 30 L125 30 L140 12 L155 48 L170 6 L185 52 L200 30 L320 30 L335 30 L350 18 L365 42 L380 14 L395 46 L410 30 L600 30"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2"
              />
              {/* Glowing traveling emerald pulse */}
              <path
                d="M0 30 L110 30 L125 30 L140 12 L155 48 L170 6 L185 52 L200 30 L320 30 L335 30 L350 18 L365 42 L380 14 L395 46 L410 30 L600 30"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={signalBusy ? 'signal-line-fast' : 'signal-line'}
              />
            </svg>
          </div>

          {/* Interactive Reaction Chips + Readout */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={lastSignal + waveCount}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="font-mono text-[11px] font-medium text-[var(--ink-secondary)]"
              >
                {lastSignal}
              </motion.p>
            </AnimatePresence>

            <div className="flex shrink-0 flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => triggerSignal('wave')}
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Hand className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                Wave
              </button>
              <button
                type="button"
                onClick={() => triggerSignal('ping')}
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Zap className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                Ping
              </button>
              <button
                type="button"
                onClick={() => triggerSignal('coffee')}
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <Coffee className="h-3 w-3" style={{ color: 'var(--amber)' }} />
                Coffee
              </button>
            </div>
          </div>
        </div>

        {/* Unchanged Email Copy (with confetti), Mailto, Socials & Form */}
        <div className="grid gap-6 md:grid-cols-5">
          <div className="space-y-4 md:col-span-2">
            <div>
              <h2 className="text-base font-bold text-[var(--ink)]">Let’s build something reliable.</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Whether it’s a backend/SWE internship, an interesting distributed systems problem, or just saying hi — my inbox is open.
              </p>
            </div>

            <div className="space-y-2">
              <div
                className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2"
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  borderColor: 'var(--border)',
                }}
              >
                <span className="truncate font-mono text-[11.5px] text-[var(--ink)]">
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10.5px] font-medium transition-colors hover:bg-[var(--surface)] cursor-pointer"
                  style={{
                    borderColor: copied ? 'var(--accent-border)' : 'var(--border-strong)',
                    color: copied ? 'var(--accent-strong)' : 'var(--ink-secondary)',
                  }}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  borderColor: 'var(--accent)',
                  color: '#052016',
                }}
              >
                <Mail className="h-3.5 w-3.5" />
                Open in Email Client
              </a>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { label: 'GitHub', href: PROFILE.socials.github, icon: Github },
                { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: Linkedin },
                { label: 'LeetCode', href: PROFILE.socials.leetcode, icon: Code2 },
                { label: 'Resume', href: PROFILE.resumeUrl, icon: FileText },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <Icon className="h-3 w-3" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 md:col-span-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1 block font-mono text-[10.5px] font-medium text-[var(--ink-muted)]">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  className="w-full rounded-lg border px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-colors focus:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderColor: 'var(--border)',
                  }}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1 block font-mono text-[10.5px] font-medium text-[var(--ink-muted)]">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-lg border px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-colors focus:border-[var(--accent)]"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderColor: 'var(--border)',
                  }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1 block font-mono text-[10.5px] font-medium text-[var(--ink-muted)]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hey Parth, loved OrderPulse! Would love to chat about..."
                className="w-full resize-none rounded-lg border px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 transition-colors focus:border-[var(--accent)]"
                style={{
                  backgroundColor: 'var(--surface-subtle)',
                  borderColor: 'var(--border)',
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] text-[var(--ink-muted)]">
                {sentNotice
                  ? 'Draft opened in your email app!'
                  : 'Opens pre-filled draft to parththakre613@gmail.com'}
              </span>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:bg-[var(--accent-soft)] cursor-pointer"
                style={{
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent-strong)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <Send className="h-3.5 w-3.5" />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
