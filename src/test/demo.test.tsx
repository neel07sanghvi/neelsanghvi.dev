import { describe, it, expect } from 'vitest';
import { caseStudies } from '@/data/caseStudies';
import { demoSources, demoSteps, sourceAt } from '@/data/demo';
import { cardFlows, demoTall, demoWide } from '@/data/flows';

describe('homepage demo', () => {
  it('reaches every diagram node in both layouts', () => {
    const steps = demoSteps.flatMap((s) => s.nodes).sort();
    expect(demoWide.nodes.map((n) => n.id).sort()).toEqual(steps);
    expect(demoTall.nodes.map((n) => n.id).sort()).toEqual(steps);
  });

  it('ends by citing only the construction guide', () => {
    const last = demoSteps.length - 1;
    const cited = demoSources.filter((s) => sourceAt(s, last).note === 'cited');
    expect(cited.map((s) => s.name)).toEqual(['Construction Industry audit guide']);
    expect(demoSources.filter((s) => sourceAt(s, last).state === 'dropped')).toHaveLength(2);
  });
});

describe('flow diagrams', () => {
  it('has a card diagram for every case study', () => {
    expect(Object.keys(cardFlows).sort()).toEqual(Object.keys(caseStudies).sort());
  });

  it('only connects nodes that exist', () => {
    for (const layout of [demoWide, demoTall, ...Object.values(cardFlows).map((f) => f.layout)]) {
      const ids = layout.nodes.map((n) => n.id);
      for (const [from, to] of layout.edges) {
        expect(ids).toContain(from);
        expect(ids).toContain(to);
      }
    }
  });
});
