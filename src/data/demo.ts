// Scripted replay shown in the hero. Every fact here comes from the tax
// research case study (src/data/caseStudies.ts); keep the two in step.

export interface DemoStep {
  title: string;
  text: string;
  /** Diagram nodes highlighted during this step */
  nodes: string[];
}

export const demoQuestion = 'Can a construction contractor treat workers as 1099 subcontractors?';

export const demoSteps: DemoStep[] = [
  { title: 'Question', text: 'With vector-only search, the agent cited the wrong guides.', nodes: [] },
  { title: 'Expand', text: 'An LLM adds two versions in formal legal wording.', nodes: ['expand'] },
  { title: 'Search', text: 'Vector and BM25 search run in parallel for every version.', nodes: ['vector', 'bm25'] },
  { title: 'Fuse and boost', text: 'The lists merge. Guides that match the industry score 3× higher.', nodes: ['fuse'] },
  { title: 'Rerank', text: 'An LLM drops guides for the wrong industry or audience.', nodes: ['rerank'] },
  { title: 'Cite', text: 'The agent now cites the right guide.', nodes: ['cite'] },
];

const SEARCH = 2;
const FUSE = 3;
const RERANK = 4;
const CITE = 5;

export type SourceState = 'waiting' | 'found' | 'dropped' | 'kept';

export interface DemoSource {
  name: string;
  /** Why the reranker drops it; undefined for the right answer */
  dropReason?: string;
}

export const demoSources: DemoSource[] = [
  { name: 'Attorneys audit guide', dropReason: 'wrong industry' },
  { name: 'Indian Tribal Governments publication', dropReason: 'wrong audience' },
  { name: 'Construction Industry audit guide' },
];

/** What a source looks like at a given step */
export const sourceAt = (source: DemoSource, step: number): { state: SourceState; note: string } => {
  if (step < SEARCH) return { state: 'waiting', note: '' };
  if (source.dropReason) {
    return step >= RERANK ? { state: 'dropped', note: source.dropReason } : { state: 'found', note: 'found' };
  }
  if (step >= CITE) return { state: 'kept', note: 'cited' };
  if (step >= RERANK) return { state: 'kept', note: 'kept' };
  return { state: 'found', note: step >= FUSE ? 'industry match' : 'found' };
};
