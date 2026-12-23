import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FlowDiagram from '@/components/case-study/FlowDiagram';
import { demoQuestion, demoSources, demoSteps, sourceAt, type SourceState } from '@/data/demo';
import { demoTall, demoWide } from '@/data/flows';

const STEP_MS = 2800;
const LAST = demoSteps.length - 1;

const marks: Record<SourceState, string> = { waiting: '·', found: '○', dropped: '✕', kept: '✓' };

const PipelineDemo = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  // Plays through once on its own; any manual step takes over
  const [playing, setPlaying] = useState(true);
  const running = playing && !reduceMotion && step < LAST;

  useEffect(() => {
    if (!running || !inView) return;
    const timer = window.setTimeout(() => setStep((s) => Math.min(s + 1, LAST)), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, inView, step]);

  const goTo = (next: number) => {
    setPlaying(false);
    setStep(next);
  };
  const replay = () => {
    setStep(0);
    setPlaying(true);
  };
  const selectNode = (id: string) => goTo(demoSteps.findIndex((s) => s.nodes.includes(id)));

  const current = demoSteps[step];
  const reached = demoSteps.slice(0, step + 1).flatMap((s) => s.nodes);
  const diagram = { label: 'Search pipeline. Select a stage to jump to it.', active: current.nodes, reached, onSelect: selectNode };

  const buttonClass = 'text-[14px] py-1 transition-colors duration-300';

  return (
    <div ref={ref} className="rounded-xl border border-white/[0.09] bg-surface overflow-hidden">
      <div className="flex items-center justify-between gap-4 min-h-[58px] px-5 md:px-6 py-3.5 border-b border-white/[0.09]">
        <h2 className="font-body text-[14px] font-medium text-[hsl(var(--color-text))]">Watch my pipeline answer a tax question</h2>
        {!reduceMotion && step < LAST && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`${buttonClass} shrink-0 text-[hsl(var(--color-text-secondary))] hover:text-clay`}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
        )}
      </div>

      <div className="px-5 md:px-6 py-5">
        <p className="font-heading text-[18px] md:text-[19px] font-medium leading-snug text-[hsl(var(--color-text))] mb-5">
          {demoQuestion}
        </p>

        <FlowDiagram layout={demoWide} className="hidden sm:block" {...diagram} />
        <FlowDiagram layout={demoTall} className="sm:hidden" {...diagram} />

        <ul className="mt-5">
          {demoSources.map((source) => {
            const { state, note } = sourceAt(source, step);
            return (
              <li
                key={source.name}
                className={`flex items-baseline gap-3 py-2.5 border-t border-white/[0.09] text-[14px] leading-[22px] transition-opacity duration-500 ${
                  state === 'waiting' ? 'opacity-40' : ''
                } ${state === 'kept' ? 'text-[hsl(var(--color-text))]' : 'text-[hsl(var(--color-text-secondary))]'}`}
              >
                <span aria-hidden="true" className={`w-4 shrink-0 text-center ${state === 'kept' ? 'text-online' : ''}`}>
                  {marks[state]}
                </span>
                <span className={`min-w-0 ${state === 'dropped' ? 'line-through' : ''}`}>{source.name}</span>
                <span className="hidden sm:inline ml-auto shrink-0 text-[13px] leading-none text-[hsl(var(--color-text-muted))]">{note}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row items-start justify-between gap-2 sm:gap-5 px-5 md:px-6 py-3.5 border-t border-white/[0.09]">
        {/* Announced only when the visitor steps through by hand, not during autoplay */}
        <p aria-live={running ? 'off' : 'polite'} className="min-h-[66px] sm:min-h-[44px] text-[14px] leading-[22px] text-[hsl(var(--color-text-secondary))]">
          <span className="block text-[hsl(var(--color-text))]">
            Step {step + 1} of {demoSteps.length}: {current.title}
          </span>
          {current.text}
        </p>
        <button
          type="button"
          onClick={() => (step === LAST ? replay() : goTo(step + 1))}
          className={`${buttonClass} shrink-0 font-medium text-clay hover:text-[hsl(var(--color-text))]`}
        >
          {step === LAST ? 'Replay' : 'Next step →'}
        </button>
      </div>

      <p className="px-5 md:px-6 py-3 border-t border-white/[0.09] text-[13px] text-[hsl(var(--color-text-muted))]">
        Scripted replay from the{' '}
        <Link to="/work/instead/tax-research-pipeline" className="text-clay underline underline-offset-4 decoration-clay/30 hover:text-clay-hover">
          tax research case study
        </Link>
      </p>
    </div>
  );
};

export default PipelineDemo;
