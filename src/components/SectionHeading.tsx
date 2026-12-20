interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  onUnlockEgg?: unknown;
}

export function SectionHeading({
  index,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div
      className="mb-6 flex items-baseline justify-between gap-4 border-b pb-3"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2.5">
        <span
          className="inline-flex h-6 min-w-[28px] items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold select-none"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-strong)',
          }}
        >
          {index}
        </span>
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
