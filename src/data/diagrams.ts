// Interactive pipeline diagrams for the case study pages.
// Each diagram has a wide layout (desktop) and a tall layout (phones), in SVG
// units. Nodes in both layouts point at the same detail entries.

export interface DiagramNode {
  id: string;
  /** Key into Diagram.details (defaults to id) */
  detail?: string;
  label: string;
  sub?: string[];
  x: number;
  y: number;
  w: number;
  h: number;
  /** Start/end of the flow */
  accent?: boolean;
  /** Smaller pill-style node */
  small?: boolean;
  /** Dashed group rectangle drawn behind other nodes */
  band?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  /** Curved loop back (wide: over the top at loopAt y; tall: out to the right at loopAt x) */
  loop?: boolean;
  loopAt?: number;
  label?: string;
}

export interface DiagramLayout {
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface Diagram {
  id: string;
  label: string;
  wide: DiagramLayout;
  tall: DiagramLayout;
  details: Record<string, { title: string; points: string[] }>;
}

/* ------------------------------------------------------------------ */
/* LLM evaluation platform: one eval run                               */
/* ------------------------------------------------------------------ */

const evalRun: Diagram = {
  id: 'eval-run',
  label: 'One eval run',
  wide: {
    width: 900,
    height: 288,
    nodes: [
      { id: 'pinned', label: 'Pinned: build · config · prompt · engine', x: 345, y: 24, w: 380, h: 240, band: true },
      { id: 'reference', label: 'Reference', sub: ['Known-correct', 'return'], x: 0, y: 114, w: 140, h: 72, accent: true },
      { id: 'generator', label: 'Generate docs', sub: ['Render & verify', 'Realism ≥ 0.7'], x: 175, y: 114, w: 140, h: 72 },
      { id: 'stack', label: 'Product stack', sub: ['Real product', 'Agent runs once'], x: 365, y: 114, w: 140, h: 72 },
      { id: 'engine', label: 'Tax engine', sub: ['Line accuracy', 'Bottom line'], x: 545, y: 58, w: 160, h: 72 },
      { id: 'judge', label: 'Judge panel', sub: ['Workflow steps', '3 readings'], x: 545, y: 170, w: 160, h: 72 },
      { id: 'result', label: 'Pinned score', sub: ['+ provenance', '+ cost per step'], x: 765, y: 114, w: 135, h: 72, accent: true },
    ],
    edges: [
      { from: 'reference', to: 'generator' },
      { from: 'generator', to: 'stack' },
      { from: 'stack', to: 'engine' },
      { from: 'stack', to: 'judge' },
      { from: 'engine', to: 'result' },
      { from: 'judge', to: 'result' },
    ],
  },
  tall: {
    width: 360,
    height: 568,
    nodes: [
      { id: 'pinned', label: 'Pinned build, config, prompt', x: 8, y: 212, w: 344, h: 240, band: true },
      { id: 'reference', label: 'Reference', sub: ['Known-correct return'], x: 80, y: 0, w: 200, h: 56, accent: true },
      { id: 'generator', label: 'Generate docs', sub: ['Render & verify', 'Realism judge ≥ 0.7'], x: 80, y: 100, w: 200, h: 72 },
      { id: 'stack', label: 'Product stack', sub: ['Real product', 'Agent runs once'], x: 80, y: 246, w: 200, h: 72 },
      { id: 'engine', label: 'Tax engine', sub: ['Line accuracy', 'Bottom line'], x: 20, y: 360, w: 155, h: 72 },
      { id: 'judge', label: 'Judge panel', sub: ['Workflow steps', '3 readings'], x: 185, y: 360, w: 155, h: 72 },
      { id: 'result', label: 'Pinned score', sub: ['+ provenance & cost'], x: 80, y: 496, w: 200, h: 56, accent: true },
    ],
    edges: [
      { from: 'reference', to: 'generator' },
      { from: 'generator', to: 'stack' },
      { from: 'stack', to: 'engine' },
      { from: 'stack', to: 'judge' },
      { from: 'engine', to: 'result' },
      { from: 'judge', to: 'result' },
    ],
  },
  details: {
    reference: {
      title: 'Reference return',
      points: [
        'Every case starts from a return whose values come from the tax engine, so the right answer is known before the agent runs.',
        '20 real TY25 reference clients in the test fixtures; prior-year (TY24) computation supported.',
        'Real client data was ruled out: privacy, no reliable answer key, and no way to shape it to the cases that matter.',
      ],
    },
    generator: {
      title: 'Synthetic document generator',
      points: [
        'Binds the reference values to slots in document templates and renders the pages to PDF with headless Chromium.',
        'Verifies every page: each value is in its slot, displayed values match by hash, nothing overlaps.',
        'Several visual styles per family, including each issuer’s own statement layout; every document must pass the realism judge at ≥ 0.7.',
        'W-2s, 1099s, 1098s, organizers, books and ledgers, financial statements and prior-year returns.',
      ],
    },
    stack: {
      title: 'Isolated product stack',
      points: [
        'One VM per stack running the real product: the API image from a pinned commit with its Temporal workers.',
        'Its own Postgres, MongoDB, Temporal and Redis. Production secrets are never copied; model keys have their own rate and spend limits.',
        'Neutral seeded users with real authentication, so the agent can’t tell it’s being tested.',
        'The harness uploads the documents, sends the prompt and follows the agent over WebSocket. One run takes about 17 minutes.',
      ],
    },
    engine: {
      title: 'Deterministic scoring',
      points: [
        'Compares the agent’s return to the reference line by line: money within $1, everything else an exact match after normalization.',
        'Checks AGI, taxable income, total tax and the bottom line, plus the dollar impact of any difference.',
        'Lines where the reference itself is inconsistent are excluded, so a bad answer key never counts against the agent.',
        'Result: 95% field-level accuracy across graded lines.',
      ],
    },
    judge: {
      title: 'LLM judge panel',
      points: [
        'Grades what has no numeric answer: did the agent follow the firm’s written workflow?',
        'Deterministic probes decide every line they can first; the judge only sees what’s left.',
        'Three readings per item, with up to two tie-breaks below 0.7 confidence. Every verdict must quote evidence from the run.',
      ],
    },
    result: {
      title: 'Pinned, reproducible score',
      points: [
        'Stored with the build, config digest, prompt hash and tax-engine fingerprint, plus the run’s cost per step.',
        'Any finished run can be rescored without re-running the agent.',
      ],
    },
    pinned: {
      title: 'Build pinning',
      points: [
        'Every stack is pinned to an API commit and image digest, a config digest, the hash of the system prompt it serves, and a tax-engine bundle fingerprint.',
        'A batch refuses to start if its stacks disagree, and a run is flagged if its answer key came from a different engine version.',
      ],
    },
  },
};

/* ------------------------------------------------------------------ */
/* Tax research pipeline: ingestion                                    */
/* ------------------------------------------------------------------ */

const ingestion: Diagram = {
  id: 'ingestion',
  label: 'Ingestion · nightly',
  wide: {
    width: 900,
    height: 250,
    nodes: [
      { id: 'temporal', label: 'Temporal · nightly schedule, retries, per-source isolation', x: 140, y: 78, w: 620, h: 156, band: true },
      { id: 'sources', label: '138 sources', sub: ['IRS, states,', 'courts'], x: 0, y: 102, w: 125, h: 72, accent: true },
      { id: 'discover', label: 'Discover', sub: ['Index, sitemap', 'New URLs only'], x: 155, y: 102, w: 125, h: 72 },
      { id: 'scrape', label: 'Scrape', sub: ['Firecrawl batch', 'Clean markdown'], x: 310, y: 102, w: 125, h: 72 },
      { id: 'dedupe', label: 'Deduplicate', sub: ['SHA-256 hash', 'Unique index'], x: 465, y: 102, w: 125, h: 72 },
      { id: 'chunk', label: 'Chunk & embed', sub: ['512 / 1,024 tok', '1,024-dim'], x: 620, y: 102, w: 125, h: 72 },
      { id: 'atlas', label: 'MongoDB Atlas', sub: ['Vector + BM25', 'One collection'], x: 775, y: 102, w: 125, h: 72, accent: true },
    ],
    edges: [
      { from: 'sources', to: 'discover' },
      { from: 'discover', to: 'scrape' },
      { from: 'scrape', to: 'dedupe' },
      { from: 'dedupe', to: 'chunk' },
      { from: 'chunk', to: 'atlas' },
      { from: 'atlas', to: 'scrape', loop: true, loopAt: 14, label: 'revisit' },
    ],
  },
  tall: {
    width: 360,
    height: 620,
    nodes: [
      { id: 'temporal', label: 'Temporal orchestration', x: 30, y: 98, w: 286, h: 408, band: true },
      { id: 'sources', label: '138 sources', sub: ['IRS, states, courts'], x: 80, y: 0, w: 200, h: 56, accent: true },
      { id: 'discover', label: 'Discover', sub: ['Index, sitemap, feed', 'New URLs only'], x: 80, y: 132, w: 200, h: 72 },
      { id: 'scrape', label: 'Scrape', sub: ['Firecrawl batch', 'Clean markdown'], x: 80, y: 228, w: 200, h: 72 },
      { id: 'dedupe', label: 'Deduplicate', sub: ['SHA-256 content hash', 'Unique index'], x: 80, y: 324, w: 200, h: 72 },
      { id: 'chunk', label: 'Chunk & embed', sub: ['512 / 1,024 tokens', '1,024-dim vectors'], x: 80, y: 420, w: 200, h: 72 },
      { id: 'atlas', label: 'MongoDB Atlas', sub: ['Vector + BM25 search'], x: 80, y: 548, w: 200, h: 56, accent: true },
    ],
    edges: [
      { from: 'sources', to: 'discover' },
      { from: 'discover', to: 'scrape' },
      { from: 'scrape', to: 'dedupe' },
      { from: 'dedupe', to: 'chunk' },
      { from: 'chunk', to: 'atlas' },
      { from: 'atlas', to: 'scrape', loop: true, loopAt: 352, label: 'revisit' },
    ],
  },
  details: {
    sources: {
      title: '138 government sources',
      points: [
        '56 state administrative rules and revenue guidance sources, and 46 state and federal case-law sources.',
        '16 IRS sources: publications, bulletins, the Internal Revenue Manual, audit technique guides, written determinations and more.',
        '20 other federal and professional sources, including the Internal Revenue Code, Treasury regulations and Tax Court opinions.',
      ],
    },
    discover: {
      title: 'Dynamic discovery',
      points: [
        'Reads an HTML index, a sitemap, a CSV or JSON feed, or a navigation tree, and keeps only URLs that are new since the last run.',
        'On Adobe Experience Manager state sites the listing isn’t in the HTML: a data attribute points to a feed file, re-read every run because its path changes.',
        'A dry-run mode shows what discovery would find without fetching or writing anything.',
      ],
    },
    scrape: {
      title: 'Scrape with Firecrawl',
      points: [
        'Government sites are JavaScript-heavy and block bursts of requests. Firecrawl renders them, scrapes in batches and returns clean markdown.',
        'Direct requests are kept for the single index or sitemap fetch.',
        'A minimum content length rejects empty pages and JavaScript PDF viewers that return “Loading document…”.',
      ],
    },
    dedupe: {
      title: 'Deduplicate',
      points: [
        'SHA-256 content hash with a unique index in MongoDB: a completed document with the same hash is skipped before any chunking or embedding.',
        'A stable document identifier per source means a new tax year of the same guide is a new document.',
      ],
    },
    chunk: {
      title: 'Chunk and embed',
      points: [
        'Token-based chunks: 512-token target, 1,024 maximum. Small enough for precise citations, large enough for a whole legal provision.',
        'Each chunk keeps its section heading and page range and starts with the document identifier, e.g. “[Pub 544]”.',
        'OpenAI text-embedding-3-large reduced to 1,024 dimensions.',
      ],
    },
    atlas: {
      title: 'MongoDB Atlas',
      points: [
        'Vector Search and Atlas Search (BM25) on the same collection: documents, chunks, metadata and vectors in one system with nothing to sync.',
        'Filter fields are copied onto every chunk, so search needs no joins.',
        'Revisit re-fetches stored documents on a schedule; a changed hash sends the document back through chunking and embedding.',
      ],
    },
    temporal: {
      title: 'Temporal orchestration',
      points: [
        'A daily schedule with overlap protection; each source has its own cadence and a run is capped at 12 hours.',
        'Retries and timeouts per activity, and one failing source never stops the others.',
        'Every run is recorded per source (discovered, processed, failed, timing) and kept for 180 days, feeding the scraper dashboard.',
      ],
    },
  },
};

/* ------------------------------------------------------------------ */
/* Tax research pipeline: retrieval                                    */
/* ------------------------------------------------------------------ */

const retrieval: Diagram = {
  id: 'retrieval',
  label: 'Retrieval · per question',
  wide: {
    width: 900,
    height: 262,
    nodes: [
      { id: 'question', label: 'Question', sub: ['From agent'], x: 0, y: 103, w: 100, h: 56, accent: true },
      { id: 'expand', label: 'Expand', sub: ['+2 legal-style', 'variants'], x: 130, y: 95, w: 125, h: 72 },
      { id: 'q0', detail: 'expand', label: 'Original', x: 288, y: 17, w: 98, h: 44, small: true },
      { id: 'q1', detail: 'expand', label: 'Variant A', x: 288, y: 109, w: 98, h: 44, small: true },
      { id: 'q2', detail: 'expand', label: 'Variant B', x: 288, y: 201, w: 98, h: 44, small: true },
      { id: 'v0', detail: 'vector', label: 'Vector', x: 418, y: 0, w: 86, h: 34, small: true },
      { id: 'b0', detail: 'bm25', label: 'BM25', x: 418, y: 44, w: 86, h: 34, small: true },
      { id: 'v1', detail: 'vector', label: 'Vector', x: 418, y: 92, w: 86, h: 34, small: true },
      { id: 'b1', detail: 'bm25', label: 'BM25', x: 418, y: 136, w: 86, h: 34, small: true },
      { id: 'v2', detail: 'vector', label: 'Vector', x: 418, y: 184, w: 86, h: 34, small: true },
      { id: 'b2', detail: 'bm25', label: 'BM25', x: 418, y: 228, w: 86, h: 34, small: true },
      { id: 'rrf', label: 'Fuse & boost', sub: ['RRF, k = 60', 'Authority boost'], x: 540, y: 95, w: 130, h: 72 },
      { id: 'rerank', label: 'LLM rerank', sub: ['Drops wrong', 'industry'], x: 700, y: 95, w: 110, h: 72 },
      { id: 'cited', label: 'Cited', sub: ['sources'], x: 836, y: 103, w: 64, h: 56, accent: true },
    ],
    edges: [
      { from: 'question', to: 'expand' },
      { from: 'expand', to: 'q0' },
      { from: 'expand', to: 'q1' },
      { from: 'expand', to: 'q2' },
      { from: 'q0', to: 'v0' },
      { from: 'q0', to: 'b0' },
      { from: 'q1', to: 'v1' },
      { from: 'q1', to: 'b1' },
      { from: 'q2', to: 'v2' },
      { from: 'q2', to: 'b2' },
      { from: 'v0', to: 'rrf' },
      { from: 'b0', to: 'rrf' },
      { from: 'v1', to: 'rrf' },
      { from: 'b1', to: 'rrf' },
      { from: 'v2', to: 'rrf' },
      { from: 'b2', to: 'rrf' },
      { from: 'rrf', to: 'rerank' },
      { from: 'rerank', to: 'cited' },
    ],
  },
  tall: {
    width: 360,
    height: 584,
    nodes: [
      { id: 'question', label: 'Question', sub: ['From the agent'], x: 80, y: 0, w: 200, h: 56, accent: true },
      { id: 'expand', label: 'Expand', sub: ['Original + 2 variants', 'in legal style'], x: 80, y: 96, w: 200, h: 72 },
      { id: 'vector', label: 'Vector ×3', sub: ['Meaning'], x: 20, y: 208, w: 155, h: 56 },
      { id: 'bm25', label: 'BM25 ×3', sub: ['Exact terms'], x: 185, y: 208, w: 155, h: 56 },
      { id: 'rrf', label: 'Fuse & boost', sub: ['Weighted RRF, k = 60', 'Authority boosts'], x: 80, y: 304, w: 200, h: 72 },
      { id: 'rerank', label: 'LLM rerank', sub: ['Drops wrong industry', 'Keeps named sections'], x: 80, y: 416, w: 200, h: 72 },
      { id: 'cited', label: 'Cited sources', sub: ['To the agent'], x: 80, y: 528, w: 200, h: 56, accent: true },
    ],
    edges: [
      { from: 'question', to: 'expand' },
      { from: 'expand', to: 'vector' },
      { from: 'expand', to: 'bm25' },
      { from: 'vector', to: 'rrf' },
      { from: 'bm25', to: 'rrf' },
      { from: 'rrf', to: 'rerank' },
      { from: 'rerank', to: 'cited' },
    ],
  },
  details: {
    question: {
      title: 'The question',
      points: [
        'Comes from the agent while it researches a client’s situation, e.g. “can a construction contractor treat workers as 1099 subcontractors?”.',
        'The whole search runs under a 15-second timeout.',
      ],
    },
    expand: {
      title: 'Query expansion',
      points: [
        'An LLM writes two alternative queries in formal legal vocabulary: code sections and citation style. The original query is kept.',
        'Years and identifiers are preserved, so new notice and Rev. Proc. numbers still match exactly.',
        'Variants are embedded in parallel; a failed variant is dropped instead of failing the search.',
      ],
    },
    vector: {
      title: 'Vector search',
      points: [
        'MongoDB Atlas Vector Search over 1,024-dim embeddings: finds passages that mean the same thing in different words.',
        'One search per query variant, all in parallel, with an embedding cache with TTL and a timeout fallback keeping p50 under 800ms.',
        'On its own it ranked broad matches above exact ones like “§ 469” or a form number, which is why BM25 runs alongside it.',
      ],
    },
    bm25: {
      title: 'BM25 search',
      points: [
        'Atlas Search on the same collection: matches exact tokens that vector search misses.',
        'Section numbers (“§ 179”), form numbers, notice and Rev. Proc. numbers, case names and terms of art.',
      ],
    },
    rrf: {
      title: 'Weighted fusion and boosts',
      points: [
        'Reciprocal Rank Fusion: score = Σ weight / (k + rank), k = 60. Vector and BM25 each get 50% of the weight, so three vector queries can’t outvote an exact match.',
        'Authority boost from Internal Revenue Code ×2.0 down to procedural orders ×0.3; procedural Tax Court orders are excluded unless requested.',
        'Industry match ×3 when an audit technique guide shares a topic word with the question, e.g. “construction”.',
      ],
    },
    rerank: {
      title: 'LLM rerank',
      points: [
        'Keeps every source that genuinely answers the question, across statute, regulation, publication and FAQ.',
        'Drops wrong-industry and wrong-audience guides and always keeps industry-matched ones.',
        'A code section named in the question is always kept, and if the reranker fails everything is returned.',
      ],
    },
    cited: {
      title: 'Cited sources',
      points: [
        'The agent cites from the reranked list, with section headings and page ranges from each chunk.',
        'The construction question now cites the Construction Industry audit technique guide.',
      ],
    },
  },
};

export const diagrams: Record<string, Diagram> = {
  'eval-run': evalRun,
  ingestion,
  retrieval,
};
