import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Trophy,
  Code2,
  Briefcase,
  Wrench,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectsSection } from '../components/ProjectsSection';
import { PROFILE, type ProjectItem } from '../data/portfolio';
import type { EggId } from '../data/easterEggs';

interface HomePageProps {
  onUnlockEgg: (id: EggId) => void;
  onOpenGuide: () => void;
  onOpenDiagram: (project: ProjectItem) => void;
  foundCount: number;
  totalEggs: number;
  aliasPulseTrigger: number;
}

const EXPLORE_LINKS = [
  {
    to: '/experience',
    label: 'Experience',
    desc: 'VNIT Siemens CoE · Industrial IoT & Telemetry',
    icon: Briefcase,
  },
  {
    to: '/skills',
    label: 'Skills & Stack',
    desc: 'Microservices, Kafka, gRPC, RAG, Observability',
    icon: Wrench,
  },
  {
    to: '/education',
    label: 'Education',
    desc: 'B.Tech IT (8.56) · Diploma E&TC (85.85%)',
    icon: GraduationCap,
  },
  {
    to: '/contact',
    label: 'Contact',
    desc: 'Live signal console, copy email & message form',
    icon: Mail,
  },
];

export function HomePage({
  onUnlockEgg,
  onOpenGuide,
  onOpenDiagram,
  foundCount,
  totalEggs,
  aliasPulseTrigger,
}: HomePageProps) {
  return (
    <div>
      <Hero
        onUnlockEgg={onUnlockEgg}
        onOpenGuide={onOpenGuide}
        foundCount={foundCount}
        totalEggs={totalEggs}
        aliasPulseTrigger={aliasPulseTrigger}
      />

      {/* About + Standalone DSA / Problem Solving Highlight */}
      <section id="about" className="py-8">
        <SectionHeading
          index="01"
          title="About"
          subtitle="Engineering Mindset & Problem Solving"
          onUnlockEgg={onUnlockEgg}
        />

        <div className="grid gap-5 md:grid-cols-3">
          <div className="space-y-3 text-[14.5px] leading-relaxed text-[var(--ink-secondary)] md:col-span-2">
            {PROFILE.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Dedicated DSA / LeetCode Card paired with About */}
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noreferrer"
            className="card-surface group flex flex-col justify-between rounded-2xl p-4"
            style={{
              borderColor: 'var(--amber-border)',
              backgroundColor: 'var(--amber-soft)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--amber-border)',
                    color: 'var(--amber)',
                  }}
                >
                  <Trophy className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--amber)' }}>
                  @{PROFILE.leetcode.handle}
                </span>
              </div>

              <h3 className="mt-3 text-sm font-bold text-[var(--ink)]">
                DSA &amp; Problem Solving
              </h3>

              <div className="mt-2.5 flex items-baseline gap-4">
                <div>
                  <div className="font-mono text-2xl font-extrabold" style={{ color: 'var(--amber)' }}>
                    {PROFILE.leetcode.solved}
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    Solved
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-extrabold text-[var(--ink)]">
                    {PROFILE.leetcode.rating}
                  </div>
                  <div className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    Rating
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {PROFILE.leetcode.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded px-1.5 py-0.5 font-mono text-[10px] font-medium"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold transition-transform group-hover:translate-x-0.5"
              style={{ color: 'var(--amber)' }}
            >
              <Code2 className="h-3.5 w-3.5" />
              LeetCode ({PROFILE.leetcode.language}) →
            </div>
          </a>
        </div>
      </section>

      {/* Featured Projects */}
      <ProjectsSection
        onOpenDiagram={onOpenDiagram}
        onUnlockEgg={onUnlockEgg}
      />

      {/* Quick Route Cards to Rest of the Site */}
      <section className="py-8">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Explore More
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {EXPLORE_LINKS.map(({ to, label, desc, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="card-surface group flex items-center justify-between gap-3 rounded-xl p-4"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--ink)]">{label}</h3>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{desc}</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
