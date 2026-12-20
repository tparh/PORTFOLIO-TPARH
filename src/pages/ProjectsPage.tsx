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
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-strong)',
          }}
        >
          Selected Work · 3 Projects
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
          Projects
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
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
