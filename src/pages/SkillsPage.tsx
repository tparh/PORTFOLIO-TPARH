import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import type { EggId } from '../data/easterEggs';

type FilterKey = 'all' | 'systems' | 'ai' | 'data' | 'languages';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All (8)' },
  { key: 'systems', label: 'Systems & Backend' },
  { key: 'ai', label: 'AI & RAG' },
  { key: 'data', label: 'Data & Infra' },
  { key: 'languages', label: 'Languages & UI' },
];

export function SkillsPage({
  onUnlockEgg,
}: {
  onUnlockEgg: (id: EggId) => void;
}) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const visibleGroups =
    filter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.filter === filter);

  const totalSkills = visibleGroups.reduce((acc, g) => acc + g.items.length, 0);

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
          Technical Stack · {totalSkills} skills shown
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)]">
          Skills &amp; Technologies
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-secondary)]">
          A cohesive map of the distributed systems, backend, AI/RAG, observability, and tooling technologies I build with.
        </p>
      </div>

      <SectionHeading
        index="01"
        title="Skill Matrix"
        subtitle="Filter by domain"
        onUnlockEgg={onUnlockEgg}
      />

      {/* Interactive Filter Pill Bar */}
      <div
        className="mb-6 flex flex-wrap gap-1.5 rounded-xl border p-1.5"
        style={{
          backgroundColor: 'var(--surface-subtle)',
          borderColor: 'var(--border)',
        }}
      >
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className="relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              {active && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-lg"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
              <span
                className="relative z-10"
                style={{ color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)' }}
              >
                {f.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Uniform, Balanced Skill Cards with Emerald Hover Accents */}
      <motion.div layout className="grid gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group) => (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="card-surface group relative overflow-hidden rounded-2xl p-5"
            >
              {/* Crisp emerald vertical edge accent that brightens on hover */}
              <div
                className="absolute inset-y-0 left-0 w-1 opacity-40 transition-opacity duration-200 group-hover:opacity-100"
                style={{ backgroundColor: 'var(--accent)' }}
              />

              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--accent)' }}>
                  {group.index}
                </span>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  {group.items.length} items
                </span>
              </div>

              <h2 className="text-sm font-bold text-[var(--ink)]">{group.category}</h2>
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{group.description}</p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-strong)]"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      borderColor: 'var(--border)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
