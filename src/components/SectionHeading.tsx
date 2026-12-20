import { useState } from 'react';
import type { EggId } from '../data/easterEggs';

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  onUnlockEgg?: (id: EggId) => void;
}

export function SectionHeading({
  index,
  title,
  subtitle,
  onUnlockEgg,
}: SectionHeadingProps) {
  const [pulsing, setPulsing] = useState(false);

  const handleDoubleClick = () => {
    setPulsing(true);
    onUnlockEgg?.('blueprint-pulse');
    window.setTimeout(() => setPulsing(false), 820);
  };

  return (
    <div
      className="mb-6 flex items-baseline justify-between gap-4 border-b pb-3"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onDoubleClick={handleDoubleClick}
          title="Double-click for radar ping"
          className="relative inline-flex h-6 min-w-[28px] items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold transition-colors hover:border-[var(--accent)] cursor-pointer select-none"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-strong)',
          }}
        >
          {pulsing && (
            <span
              className="radar-ring pointer-events-none absolute inset-0 rounded-md border-2"
              style={{ borderColor: 'var(--accent)' }}
            />
          )}
          {index}
        </button>
        <h2 className="text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <span className="hidden sm:inline font-mono text-[11px] text-[var(--ink-muted)]">
          {subtitle}
        </span>
      )}
    </div>
  );
}
