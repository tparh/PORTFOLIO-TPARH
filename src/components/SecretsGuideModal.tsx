import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, Eye, EyeOff, Play, RotateCcw, HelpCircle } from 'lucide-react';
import { EASTER_EGGS, type EggId } from '../data/easterEggs';

interface SecretsGuideModalProps {
  open: boolean;
  onClose: () => void;
  foundIds: EggId[];
  onTriggerEgg: (id: EggId) => void;
  onReset: () => void;
}

export function SecretsGuideModal({
  open,
  onClose,
  foundIds,
  onTriggerEgg,
  onReset,
}: SecretsGuideModalProps) {
  const [showCheats, setShowCheats] = useState(false);
  const [confirmingCheats, setConfirmingCheats] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfirmingCheats(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const progress = Math.round((foundIds.length / EASTER_EGGS.length) * 100);

  const handleCheatsButton = () => {
    if (showCheats) {
      setShowCheats(false);
      setConfirmingCheats(false);
    } else {
      setConfirmingCheats(true);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="guide-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(8, 10, 15, 0.72)' }}
          onClick={onClose}
        >
          <motion.div
            key="guide-dialog"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border will-change-transform"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-float)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 border-b px-5 py-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  <h3 className="text-base font-bold text-[var(--ink)]">
                    Secrets &amp; Easter Eggs Guide
                  </h3>
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                  Can you find all {EASTER_EGGS.length} hidden interactions? Even the peeking bot drops hints when clicked!
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close secrets guide"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                style={{ borderColor: 'var(--border)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Progress bar & Cheats button */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
            >
              <div className="flex flex-1 items-center gap-3 min-w-[180px]">
                <div className="h-2 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'var(--border)' }}>
                  <div
                    className="h-full rounded-full transition-[width] duration-300 ease-out"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: foundIds.length === EASTER_EGGS.length ? 'var(--amber)' : 'var(--accent)',
                    }}
                  />
                </div>
                <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--ink)]">
                  {foundIds.length}/{EASTER_EGGS.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheatsButton}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer"
                  style={{
                    backgroundColor: showCheats ? 'var(--amber-soft)' : 'var(--surface)',
                    borderColor: showCheats ? 'var(--amber-border)' : 'var(--border-strong)',
                    color: showCheats ? 'var(--amber)' : 'var(--ink-secondary)',
                  }}
                >
                  {showCheats ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  {showCheats ? 'Hide Cheats' : 'Show Cheats'}
                </button>
                {foundIds.length > 0 && (
                  <button
                    type="button"
                    onClick={onReset}
                    title="Reset found secrets"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer transition-colors"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Snappy confirmation banner (no jerky height animation) */}
            <AnimatePresence initial={false}>
              {confirmingCheats && !showCheats && (
                <motion.div
                  key="confirm-cheats"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14, ease: 'easeOut' }}
                  className="flex flex-col gap-3 border-b px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  style={{
                    borderColor: 'var(--amber-border)',
                    backgroundColor: 'var(--amber-soft)',
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--amber)' }} />
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">
                        Wait — are you sure you want cheats?
                      </p>
                      <p className="text-[11px] text-[var(--ink-secondary)]">
                        Don’t wanna try hunting a couple yourself first? The peeking bot gives hints too!
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmingCheats(false)}
                      className="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent)',
                        borderColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      Keep Hunting
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmingCheats(false);
                        setShowCheats(true);
                      }}
                      className="rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors hover:bg-[var(--surface)] cursor-pointer"
                      style={{
                        borderColor: 'var(--amber-border)',
                        color: 'var(--amber)',
                        backgroundColor: 'var(--surface)',
                      }}
                    >
                      Show Cheats Anyway
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 10 Easter Eggs Grid */}
            <div className="grid gap-2.5 overflow-y-auto p-5 sm:grid-cols-2">
              {EASTER_EGGS.map((egg, idx) => {
                const found = foundIds.includes(egg.id);
                const num = String(idx + 1).padStart(2, '0');
                return (
                  <div
                    key={egg.id}
                    className="flex flex-col justify-between rounded-xl border p-3.5 transition-colors duration-150"
                    style={{
                      backgroundColor: found ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                      borderColor: found ? 'var(--accent-border)' : 'var(--border)',
                    }}
                  >
                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold">
                          {found ? (
                            <CheckCircle2 className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                          ) : (
                            <span className="text-[var(--ink-muted)]">{num}</span>
                          )}
                          <span className={found ? 'text-[var(--accent-strong)]' : 'text-[var(--ink)]'}>
                            {egg.title}
                          </span>
                        </span>
                        <span
                          className="rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase"
                          style={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          {egg.difficulty}
                        </span>
                      </div>

                      <p className="text-[11.5px] leading-relaxed text-[var(--ink-secondary)]">
                        {showCheats ? (
                          <>
                            <span className="font-semibold" style={{ color: 'var(--amber)' }}>
                              Cheat:{' '}
                            </span>
                            {egg.cheat}
                          </>
                        ) : (
                          egg.hint
                        )}
                      </p>
                    </div>

                    {(showCheats || found) && (
                      <div className="mt-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onTriggerEgg(egg.id)}
                          className="inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] font-semibold transition-colors hover:bg-[var(--surface)] cursor-pointer"
                          style={{
                            borderColor: 'var(--accent-border)',
                            color: 'var(--accent-strong)',
                          }}
                        >
                          <Play className="h-2.5 w-2.5" />
                          {egg.actionLabel}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
