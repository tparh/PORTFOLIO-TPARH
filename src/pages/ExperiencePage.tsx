import {
  Award,
  ExternalLink,
  Server,
  Sparkles,
  Activity,
  Cpu,
  Radio,
  ArrowRight,
  MonitorDot,
} from 'lucide-react';
import { EXPERIENCE, FOCUS_AREAS } from '../data/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import type { EggId } from '../data/easterEggs';

const FOCUS_ICONS = {
  server: Server,
  sparkles: Sparkles,
  activity: Activity,
  cpu: Cpu,
};

export function ExperiencePage({
  onUnlockEgg,
}: {
  onUnlockEgg: (id: EggId) => void;
}) {
  return (
    <div className="py-10 sm:py-12">
      <div className="mb-8">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--accent-border)',
            color: 'var(--accent-strong)',
          }}
        >
          Industrial Experience &amp; Engineering Focus
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
          Experience
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
          Hands-on industrial IoT &amp; telemetry engineering combined with backend system design focus areas.
        </p>
      </div>

      <section className="mb-10">
        <SectionHeading
          index="01"
          title="Internships"
          subtitle="Verified Credential"
          onUnlockEgg={onUnlockEgg}
        />

        <div className="space-y-4">
          {EXPERIENCE.map((item) => (
            <article
              key={item.role}
              className="card-surface overflow-hidden rounded-2xl"
              style={{ borderColor: 'var(--accent-border)' }}
            >
              <div
                className="h-1 w-full"
                style={{
                  background:
                    'linear-gradient(90deg, var(--accent-deep), var(--accent), color-mix(in srgb, var(--accent) 25%, transparent))',
                }}
              />
              <div className="p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-[var(--ink)]">{item.role}</h2>
                    <p className="mt-0.5 text-[15px] font-semibold" style={{ color: 'var(--accent-strong)' }}>
                      {item.organization}
                    </p>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {item.subline} · {item.location}
                    </p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <span
                      className="inline-block rounded-md border px-3 py-1 font-mono text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--surface-subtle)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {item.period}
                    </span>
                    <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                      {item.duration}
                    </p>
                  </div>
                </div>

                {/* Compact Visual IoT Telemetry Flow Strip */}
                <div
                  className="mt-5 flex flex-wrap items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 font-mono text-xs"
                  style={{
                    backgroundColor: 'var(--surface-subtle)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <span className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
                    <Radio className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                    Industrial Sensors
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold" style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--accent-strong)' }}>
                    <Activity className="h-3 w-3" />
                    Telemetry Pipeline
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}>
                    <MonitorDot className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                    Live Monitoring UI
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border px-2.5 py-1 font-mono text-xs"
                        style={{
                          backgroundColor: 'var(--surface-subtle)',
                          borderColor: 'var(--border)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                      style={{
                        borderColor: 'var(--accent)',
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-ink)',
                      }}
                    >
                      <Award className="h-3.5 w-3.5" />
                      View VNIT Certificate
                      <ExternalLink className="h-3 w-3 opacity-80" />
                    </a>
                  )}
                </div>

                {item.certificateId && (
                  <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
                    Credential ID: {item.certificateId}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          index="02"
          title="Core Engineering Areas"
          subtitle="Where I focus my depth"
          onUnlockEgg={onUnlockEgg}
        />

        <div className="grid gap-3.5 sm:grid-cols-2">
          {FOCUS_AREAS.map((area) => {
            const Icon = FOCUS_ICONS[area.icon];
            return (
              <div key={area.title} className="card-surface rounded-xl p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold tracking-wider"
                    style={{
                      backgroundColor: 'var(--surface-subtle)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {area.tag}
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-[var(--ink)]">{area.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
