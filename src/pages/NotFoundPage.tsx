import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Terminal } from 'lucide-react';
import { launchTechBurst } from '../utils/confetti';
import type { EggId } from '../data/easterEggs';

export function NotFoundPage({
  onUnlockEgg,
  onOpenTerminal,
}: {
  onUnlockEgg: (id: EggId, options?: { skipDefaultPop?: boolean; customSubtitle?: string }) => void;
  onOpenTerminal: () => void;
}) {
  useEffect(() => {
    launchTechBurst();
    onUnlockEgg('lost-packet', {
      skipDefaultPop: true,
      customSubtitle: 'You wandered off the routing table and found the 404 egg!',
    });
  }, [onUnlockEgg]);

  return (
    <section className="py-16 sm:py-24 text-center">
      <div
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <Compass className="h-7 w-7" style={{ color: 'var(--amber)' }} />
      </div>

      <p className="font-mono text-sm font-semibold uppercase tracking-widest" style={{ color: 'var(--amber)' }}>
        404 · Packet Lost in Transit
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
        No route matched this URL
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[var(--ink-secondary)]">
        Either this link took a wrong turn at the API gateway, or you’re intentionally hunting secrets. Good news — you just unlocked one!
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
          style={{
            backgroundColor: 'var(--accent)',
            borderColor: 'var(--accent)',
            color: 'var(--accent-ink)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <button
          type="button"
          onClick={onOpenTerminal}
          className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] cursor-pointer"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <Terminal className="h-3.5 w-3.5" />
          Open Shell
        </button>
      </div>
    </section>
  );
}
