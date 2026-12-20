import { GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import type { EggId } from '../data/easterEggs';

export function EducationPage({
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
          Academic Background
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
          Education
        </h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
          A progression from Electronics &amp; Telecommunication fundamentals into Information Technology &amp; software systems.
        </p>
      </div>

      <SectionHeading
        index="01"
        title="Academic Timeline"
        subtitle="Nagpur, India"
        onUnlockEgg={onUnlockEgg}
      />

      <div className="relative space-y-5 pl-6 sm:pl-8">
        {/* Vertical emerald timeline line */}
        <div
          className="absolute bottom-4 left-[9px] top-3 w-0.5 sm:left-[11px]"
          style={{
            background:
              'linear-gradient(to bottom, var(--accent), var(--accent-border), transparent)',
          }}
        />

        {EDUCATION.map((edu, idx) => (
          <div key={edu.school} className="relative">
            {/* Timeline node */}
            <div
              className="absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[28px]"
              style={{
                backgroundColor: idx === 0 ? 'var(--accent)' : 'var(--surface)',
                borderColor: 'var(--accent)',
              }}
            />

            <article className="card-surface rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <div
                    className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[var(--ink)]">{edu.school}</h2>
                    <p className="text-[15px] font-medium text-[var(--ink-secondary)]">{edu.degree}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-[var(--ink-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                  <span
                    className="rounded-lg border px-3 py-1.5 font-mono text-[13px] font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-strong)',
                    }}
                  >
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                  {edu.note && (
                    <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                      {edu.note}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-t pt-4 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]" style={{ borderColor: 'var(--border)' }}>
                {edu.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: 'var(--accent)' }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}
