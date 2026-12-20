import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Layers,
  ChevronDown,
  ChevronUp,
  Cpu,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import type { EggId } from '../data/easterEggs';

export function ProjectsSection({
  onOpenDiagram,
  onUnlockEgg,
  onlyFeatured = false,
  hideHeading = false,
}: {
  onOpenDiagram: (project: ProjectItem) => void;
  onUnlockEgg: (id: EggId) => void;
  onlyFeatured?: boolean;
  hideHeading?: boolean;
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    orderpulse: !onlyFeatured,
  });

  const visibleProjects = onlyFeatured
    ? PROJECTS.filter((p) => p.featured)
    : PROJECTS;

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className={hideHeading ? '' : 'py-5'}>
      {!hideHeading && (
        <SectionHeading
          index="02"
          title={onlyFeatured ? 'Featured Project' : 'All Projects'}
          subtitle={onlyFeatured ? 'Flagship Microservices' : 'Microservices · Modular Monolith · RAG'}
          onUnlockEgg={onUnlockEgg}
        />
      )}

      <div className="space-y-4">
        {visibleProjects.map((project, index) => {
          const isOpen = !!expanded[project.id];
          return (
            <article
              key={project.id}
              className="card-surface overflow-hidden rounded-2xl"
              style={{
                borderColor: project.featured ? 'var(--accent-border)' : 'var(--border)',
              }}
            >
              {project.featured && (
                <div
                  className="h-0.5 w-full"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 25%, transparent))',
                  }}
                />
              )}

              <div className="p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold" style={{ color: 'var(--accent)' }}>
                        0{index + 1}
                      </span>
                      {project.badge && (
                        <span
                          className="rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'var(--accent-border)',
                            color: 'var(--accent-strong)',
                          }}
                        >
                          {project.badge}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {project.architectureType} · {project.year}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold tracking-tight text-[var(--ink)]">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-[13.5px] font-medium text-[var(--ink-secondary)]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {project.diagrams && project.diagrams.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onOpenDiagram(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--accent)',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent-ink)',
                        }}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Diagrams
                      </button>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-subtle)]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--surface)',
                      }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  </div>
                </div>

                <p className="mt-2.5 text-xs font-medium text-[var(--ink-muted)]">
                  {project.summary}
                </p>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border px-2.5 py-1.5"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        borderColor: 'var(--border)',
                      }}
                    >
                      <div className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-mono text-xs font-bold text-[var(--ink)]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {project.diagrams && project.diagrams[0] && (
                  <button
                    type="button"
                    onClick={() => onOpenDiagram(project)}
                    className="group mt-3.5 block w-full overflow-hidden rounded-xl border text-left transition-colors hover:border-[var(--accent)] cursor-pointer"
                    style={{ borderColor: 'var(--border)', backgroundColor: '#f8fafc' }}
                  >
                    <div className="relative">
                      <img
                        src={project.diagrams[0].src}
                        alt={`${project.name} architecture preview`}
                        className="max-h-44 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                      <div
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10px] font-semibold text-white"
                        style={{ backgroundColor: 'rgba(15, 23, 42, 0.85)' }}
                      >
                        <Layers className="h-3 w-3" />
                        Inspect 2 Diagrams →
                      </div>
                    </div>
                  </button>
                )}

                <ul className="mt-3.5 space-y-1.5 text-[13px] leading-snug text-[var(--ink-secondary)]">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--accent)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors hover:border-[var(--accent-border)]"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* System Blueprint Panel */}
                <div className="mt-3.5 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                  <button
                    type="button"
                    onClick={() => toggleExpand(project.id)}
                    className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors hover:border-[var(--accent)] cursor-pointer"
                    style={{
                      backgroundColor: isOpen ? 'var(--accent-soft)' : 'var(--surface-subtle)',
                      borderColor: isOpen ? 'var(--accent-border)' : 'var(--border)',
                      color: isOpen ? 'var(--accent-strong)' : 'var(--ink-secondary)',
                    }}
                  >
                    <Cpu className="h-3.5 w-3.5" />
                    <span>{isOpen ? 'Hide System Blueprint' : 'Inspect System Blueprint'}</span>
                    {isOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        className="mt-3 rounded-xl border p-3.5"
                        style={{
                          backgroundColor: 'var(--surface-subtle)',
                          borderColor: 'var(--border-strong)',
                        }}
                      >
                        <div className="mb-2.5 flex items-center justify-between gap-2 border-b pb-2" style={{ borderColor: 'var(--border)' }}>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent-strong)' }}>
                            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                            {project.name} · Engineering Blueprint
                          </span>
                          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                            {project.specs.length} subsystems
                          </span>
                        </div>

                        <dl className="grid gap-2 sm:grid-cols-2">
                          {project.specs.map((spec) => (
                            <div
                              key={spec.label}
                              className="rounded-lg border px-3 py-2"
                              style={{
                                backgroundColor: 'var(--surface)',
                                borderColor: 'var(--border)',
                              }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink)]">
                                  {spec.label}
                                </dt>
                                {spec.badge && (
                                  <span
                                    className="rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold"
                                    style={{
                                      backgroundColor: 'var(--accent-soft)',
                                      color: 'var(--accent-strong)',
                                    }}
                                  >
                                    {spec.badge}
                                  </span>
                                )}
                              </div>
                              <dd className="mt-1 font-mono text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Link to all 3 projects when on Home */}
      {onlyFeatured && (
        <div className="mt-4 flex justify-end">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-strong)',
            }}
          >
            View All {PROJECTS.length} Projects (Thali Trail &amp; AI Research Assistant)
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
