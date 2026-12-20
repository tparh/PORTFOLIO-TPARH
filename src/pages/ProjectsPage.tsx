import { ProjectsSection } from '../components/ProjectsSection';
import type { ProjectItem } from '../data/portfolio';
import type { EggId } from '../data/easterEggs';

export function ProjectsPage({
  onOpenDiagram,
  onUnlockEgg,
}: {
  onOpenDiagram: (project: ProjectItem) => void;
  onUnlockEgg: (id: EggId) => void;
}) {
  return (
    <div className="py-10 sm:py-12">
      <div className="mb-6">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-strong)',
          }}
        >
          Selected Work · 3 Projects
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)]">
          Projects
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-[var(--ink-secondary)]">
          Production-minded backend systems spanning event-driven microservices, modular monoliths, and citation-grounded RAG pipelines.
        </p>
      </div>

      <ProjectsSection
        onOpenDiagram={onOpenDiagram}
        onUnlockEgg={onUnlockEgg}
        onlyFeatured={false}
      />
    </div>
  );
}
