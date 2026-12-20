import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const diagrams = project?.diagrams ?? [];
  const current = diagrams[activeIdx];

  return (
    <AnimatePresence>
      {project && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-float)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-5 py-3.5"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <h3 className="text-sm font-bold text-[var(--ink)]">
                  {project.name} — Architecture Diagrams
                </h3>
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {project.architectureType}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={current.src}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Full Size</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] cursor-pointer"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {diagrams.length > 1 && (
              <div
                className="flex gap-2 border-b px-5 py-2.5"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-subtle)' }}
              >
                {diagrams.map((d, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={d.label}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className="rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--accent)' : 'transparent',
                        color: active ? '#061510' : 'var(--ink-secondary)',
                      }}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="overflow-auto p-4 sm:p-6" style={{ backgroundColor: '#f8faf9' }}>
              <img
                src={current.src}
                alt={`${project.name} ${current.label}`}
                className="mx-auto max-h-[65vh] w-auto rounded-lg object-contain"
              />
            </div>

            <div
              className="border-t px-5 py-3 text-xs text-[var(--ink-secondary)]"
              style={{ borderColor: 'var(--border)' }}
            >
              {current.caption}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
