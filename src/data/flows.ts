// Small pipeline sketches: the case study cards and the homepage demo.
import type { FlowLayout } from '@/components/case-study/FlowDiagram';

/** Keyed by case study slug */
export const cardFlows: Record<string, { label: string; layout: FlowLayout }> = {
  'eval-platform': {
    label: 'A test case with a known answer goes to the agent, is checked by the tax engine and an LLM judge, and gets a score.',
    layout: {
      width: 480,
      height: 130,
      nodes: [
        { id: 'case', label: 'Test case', sub: 'known answer', x: 0, y: 36, w: 100, h: 58, accent: true },
        { id: 'agent', label: 'Agent', sub: 'real product', x: 125, y: 36, w: 100, h: 58 },
        { id: 'engine', label: 'Tax engine', sub: 'exact check', x: 250, y: 0, w: 105, h: 56 },
        { id: 'judge', label: 'LLM judge', sub: 'workflow', x: 250, y: 74, w: 105, h: 56 },
        { id: 'score', label: 'Score', sub: 'pinned', x: 380, y: 36, w: 100, h: 58, accent: true },
      ],
      edges: [['case', 'agent'], ['agent', 'engine'], ['agent', 'judge'], ['engine', 'score'], ['judge', 'score']],
    },
  },
  'tax-research-pipeline': {
    label: '138 sources are checked for new documents, which are embedded into a searchable library of over 3 million documents.',
    layout: {
      width: 480,
      height: 130,
      nodes: [
        { id: 'sources', label: '138', sub: 'sources', x: 0, y: 36, w: 100, h: 58, accent: true },
        { id: 'discover', label: 'Discover', sub: 'new only', x: 125, y: 36, w: 100, h: 58 },
        { id: 'embed', label: 'Embed', sub: 'chunks', x: 250, y: 36, w: 100, h: 58 },
        { id: 'library', label: '3M+ docs', sub: 'searchable', x: 375, y: 36, w: 105, h: 58, accent: true },
      ],
      edges: [['sources', 'discover'], ['discover', 'embed'], ['embed', 'library']],
    },
  },
};

export const demoWide: FlowLayout = {
  width: 560,
  height: 120,
  nodes: [
    { id: 'expand', label: 'Expand', sub: '3 queries', x: 0, y: 35, w: 100, h: 50 },
    { id: 'vector', label: 'Vector', sub: 'meaning', x: 130, y: 0, w: 110, h: 50 },
    { id: 'bm25', label: 'BM25', sub: 'exact words', x: 130, y: 70, w: 110, h: 50 },
    { id: 'fuse', label: 'Fuse', sub: 'and boost', x: 270, y: 35, w: 100, h: 50 },
    { id: 'rerank', label: 'Rerank', sub: 'LLM', x: 394, y: 35, w: 92, h: 50 },
    { id: 'cite', label: 'Cite', x: 506, y: 35, w: 54, h: 50 },
  ],
  edges: [['expand', 'vector'], ['expand', 'bm25'], ['vector', 'fuse'], ['bm25', 'fuse'], ['fuse', 'rerank'], ['rerank', 'cite']],
};

export const demoTall: FlowLayout = {
  width: 320,
  height: 198,
  nodes: [
    { id: 'expand', label: 'Expand', sub: '3 queries', x: 100, y: 0, w: 120, h: 48 },
    { id: 'vector', label: 'Vector', sub: 'meaning', x: 10, y: 72, w: 132, h: 48 },
    { id: 'bm25', label: 'BM25', sub: 'exact words', x: 178, y: 72, w: 132, h: 48 },
    { id: 'fuse', label: 'Fuse', sub: 'and boost', x: 0, y: 150, w: 92, h: 48 },
    { id: 'rerank', label: 'Rerank', sub: 'LLM', x: 114, y: 150, w: 92, h: 48 },
    { id: 'cite', label: 'Cite', sub: 'sources', x: 228, y: 150, w: 92, h: 48 },
  ],
  edges: [
    ['expand', 'vector', 'down'], ['expand', 'bm25', 'down'], ['vector', 'fuse', 'down'], ['bm25', 'fuse', 'down'],
    ['fuse', 'rerank'], ['rerank', 'cite'],
  ],
};
