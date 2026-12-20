import { Link } from 'react-router-dom';
import {
  FileText,
  Download,
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
  Briefcase,
  Wrench,
  GraduationCap,
  ArrowRight,
} from 'lucide-react';
import { ProjectsSection } from '../components/ProjectsSection';
import { PROFILE, type ProjectItem } from '../data/portfolio';
import type { EggId } from '../data/easterEggs';

interface HomePageProps {
  onUnlockEgg: (id: EggId) => void;
  onOpenGuide: () => void;
  onOpenDiagram: (project: ProjectItem) => void;
  foundCount: number;
  totalEggs: number;
}

const EXPLORE_LINKS = [
  {
    to: '/projects',
    label: 'All Projects',
    desc: 'OrderPulse, Thali Trail & AI Research Assistant',
    icon: Code2,
  },
  {
    to: '/experience',
    label: 'Experience',
    desc: 'VNIT Siemens CoE · Industrial IoT & Telemetry',
    icon: Briefcase,
  },
  {
    to: '/skills',
    label: 'Skills & Stack',
    desc: 'Distributed Systems, Kafka, gRPC, RAG, Ops',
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
    desc: 'Signal console, copy email & message',
    icon: Mail,
  },
];

export function HomePage({
  onUnlockEgg,
  onOpenGuide,
  onOpenDiagram,
  foundCount,
  totalEggs,
}: HomePageProps) {
  return (
    <div>
      {/* Top Split: Parth Thakre on Left | Compact About + DSA on Right */}
      <section className="pt-8 pb-6 sm:pt-10 sm:pb-7">
        <div className="grid gap-6 md:grid-cols-12 md:items-stretch">
          {/* LEFT: Identity, Portrait & Quick Links */}
          <div className="flex flex-col justify-between md:col-span-7">
            <div className="flex items-start gap-4 sm:gap-5">
              <div
                className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border shadow-sm"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--surface)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-medium"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full status-pulse" style={{ backgroundColor: 'var(--accent)' }} />
                    {PROFILE.availability}
                  </span>
                </div>

                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl text-[var(--ink)]">
                  {PROFILE.name}
                </h1>

                <p className="mt-0.5 font-mono text-[11.5px] font-medium text-[var(--ink-secondary)]">
                  {PROFILE.role} · {PROFILE.tagline}
                </p>

                <p className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-[var(--ink-muted)]">
                  <MapPin className="h-3 w-3" />
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* Action Buttons: Resume · GitHub · LinkedIn · Contact */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <div
                className="inline-flex overflow-hidden rounded-lg border"
                style={{ borderColor: 'var(--accent)' }}
              >
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Resume
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Parth_Thakre_Resume.pdf"
                  title="Download Resume PDF"
                  aria-label="Download Resume PDF"
                  className="inline-flex items-center justify-center border-l px-2 py-1.5 transition-colors hover:bg-[var(--surface-subtle)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--surface)',
                    color: 'var(--ink)',
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)]"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              >
                <Mail className="h-3.5 w-3.5" />
                Contact
              </Link>
            </div>
          </div>

          {/* RIGHT: Compact About + DSA Summary Card */}
          <div className="card-surface flex flex-col justify-between rounded-2xl p-4 sm:p-5 md:col-span-5">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  About
                </span>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] cursor-pointer"
                >
                  <Sparkles className="h-3 w-3" style={{ color: 'var(--amber)' }} />
                  {foundCount}/{totalEggs} secrets
                </button>
              </div>
              <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                IT undergrad building fault-tolerant backends, Kafka microservices, and citation-grounded RAG pipelines — focused on concurrency, observability, and clean system design.
              </p>
            </div>

            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="group mt-4 flex items-center justify-between rounded-xl border px-3 py-2.5 transition-colors hover:brightness-95"
              style={{
                borderColor: 'var(--amber-border)',
                backgroundColor: 'var(--amber-soft)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <Trophy className="h-4 w-4 shrink-0" style={{ color: 'var(--amber)' }} />
                <div>
                  <div className="font-mono text-xs font-bold text-[var(--ink)]">
                    {PROFILE.leetcode.solved} Solved · {PROFILE.leetcode.rating} Rating
                  </div>
                  <div className="font-mono text-[10px] text-[var(--ink-muted)]">
                    C++ · DP, Graphs, Greedy, Recursion
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs transition-transform group-hover:translate-x-0.5" style={{ color: 'var(--amber)' }}>
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Flagship Microservices Project (OrderPulse) Directly Below */}
      <ProjectsSection
        onOpenDiagram={onOpenDiagram}
        onUnlockEgg={onUnlockEgg}
        onlyFeatured={true}
      />

      {/* Explore More Strip Below */}
      <section className="py-6">
        <div className="mb-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Explore More
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPLORE_LINKS.map(({ to, label, desc, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="card-surface group flex items-center justify-between gap-2.5 rounded-xl p-3.5"
            >
              <div className="flex min-w-0 items-start gap-2.5">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--ink)',
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-[var(--ink)]">{label}</h3>
                  <p className="mt-0.5 truncate text-[11px] text-[var(--ink-muted)]">{desc}</p>
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ink)]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
