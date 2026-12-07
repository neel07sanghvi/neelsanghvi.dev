import { Fragment } from 'react';
import type { Flow, Stage } from '@/data/caseStudies';

const StageBox = ({ stage }: { stage: Stage }) => (
  <div
    className={`min-w-0 rounded-lg border p-3 bg-[hsl(var(--color-bg))]/60 ${
      // Stages with sub-boxes need more room; short end stages need less
      stage.parts ? 'lg:flex-[1.7]' : stage.accent ? 'lg:flex-[0.85]' : 'lg:flex-1'
    } ${
      stage.accent ? 'border-clay/40' : 'border-white/[0.08]'
    }`}
  >
    <p
      className={`font-heading text-[13px] font-semibold leading-snug mb-1.5 ${
        stage.accent ? 'text-clay' : 'text-[hsl(var(--color-text))]'
      }`}
    >
      {stage.title}
    </p>
    {stage.lines.map((line) => (
      <p key={line} className="font-mono text-[11px] leading-relaxed text-[hsl(var(--color-text-muted))]">
        {line}
      </p>
    ))}
    {stage.parts && (
      <div className="grid grid-cols-2 gap-2">
        {stage.parts.map((part) => (
          <div key={part.title} className="rounded-md border border-white/[0.08] p-2">
            <p className="font-heading text-[12px] font-medium text-[hsl(var(--color-taupe))] mb-1">
              {part.title}
            </p>
            {part.lines.map((line) => (
              <p key={line} className="font-mono text-[10.5px] leading-relaxed text-[hsl(var(--color-text-muted))]">
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
    )}
  </div>
);

/** Left-to-right pipeline on large screens, top-to-bottom on small ones. */
const FlowDiagram = ({ flow }: { flow: Flow }) => (
  <figure className="rounded-xl border border-white/[0.06] bg-surface/50 p-4 md:p-6">
    <figcaption className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-4">
      {flow.label}
    </figcaption>
    <div className="flex flex-col lg:flex-row items-stretch gap-2">
      {flow.stages.map((stage, i) => (
        <Fragment key={stage.title}>
          {i > 0 && (
            <div
              aria-hidden="true"
              className="flex items-center justify-center shrink-0 text-[hsl(var(--color-text-muted))] text-[13px] lg:w-4"
            >
              <span className="lg:hidden">↓</span>
              <span className="hidden lg:inline">→</span>
            </div>
          )}
          <StageBox stage={stage} />
        </Fragment>
      ))}
    </div>
    {flow.note && (
      <p className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] mt-4 pt-3 border-t border-white/[0.06]">
        {flow.note}
      </p>
    )}
  </figure>
);

export default FlowDiagram;
