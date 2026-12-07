// Case study content for /work/instead/:study
// Keep confidential details out: no customer/firm names, internal system names,
// costs, infrastructure specifics or unreleased features.

export interface Stage {
  title: string;
  lines: string[];
  /** Side-by-side sub-boxes inside the stage (e.g. two scorers) */
  parts?: { title: string; lines: string[] }[];
  accent?: boolean;
}

export interface Flow {
  label: string;
  note?: string;
  stages: Stage[];
}

export interface DetailCard {
  title: string;
  points: string[];
}

export interface Decision {
  choice: string;
  over: string;
  why: string;
}

export interface CaseStudy {
  slug: string;
  company: string;
  title: string;
  tagline: string;
  role: string;
  timeline: string;
  stack: string[];
  stats: { value: string; label: string }[];
  problem: {
    paragraphs: string[];
    story?: { title: string; body: string };
    list?: { title: string; items: string[] };
  };
  built: {
    intro: string;
    flows: Flow[];
  };
  steps?: { title: string; items: { title: string; body: string }[] };
  details: { title: string; cards: DetailCard[] }[];
  decisions: Decision[];
  hardParts: { lead: { title: string; body: string }; items: { title: string; body: string }[] };
  results: string[];
  next: string[];
}

export const caseStudies: Record<string, CaseStudy> = {
  'eval-platform': {
    slug: 'eval-platform',
    company: 'Instead',
    title: 'LLM evaluation platform',
    tagline:
      'Scoring a tax-preparation agent against returns with known-correct answers, on isolated copies of the real product, with every score tied to the exact build that produced it.',
    role: 'Designed and built end to end',
    timeline: 'Sep – Oct 2026',
    stack: ['Go', 'Python', 'Temporal', 'PostgreSQL', 'Docker', 'Anthropic & OpenAI models'],
    stats: [
      { value: '95%', label: 'field-level accuracy' },
      { value: '4', label: 'fileable return types' },
      { value: '4', label: 'isolated product stacks' },
      { value: '~17 min', label: 'per end-to-end agent run' },
    ],
    problem: {
      paragraphs: [
        "Instead's agent prepares federal and state tax returns from client documents for CPA firms, researches tax law with citations, and follows each firm's written workflows. Before this platform, quality checks were manual: engineers ran the agent on a few named test clients and read the results, and research quality lived in a spreadsheet with a hand-updated \"currently passing\" column.",
        'Nothing measured a change across many cases. A prompt change, model upgrade or code change could not be shown to make the agent better or worse, and failures surfaced only when someone happened to try the right case by hand.',
      ],
      list: {
        title: 'Why not just test on real client returns?',
        items: [
          'Privacy: real returns hold SSNs, bank details and income. They can’t be copied into a test system or sent to evaluation models.',
          'No answer key: a filed return can itself be wrong, so it isn’t ground truth.',
          'No control: real data can’t be made to cover a K-1 passive loss, a second Form 1116 or a nonresident return on demand.',
          'No reproducibility: synthetic cases are versioned and identical on every run, so a score change means the product changed.',
        ],
      },
    },
    built: {
      intro:
        'Every case starts from a reference return whose values come from the tax engine, so the right answer is known. The platform generates the documents a preparer would receive for that client, runs the real agent on an isolated copy of the product, and scores the result: deterministically wherever ground truth exists, with an LLM judge panel only where it doesn’t.',
      flows: [
        {
          label: 'One eval run',
          note: 'Every score is stored with its build, config digest, prompt hash and tax-engine fingerprint',
          stages: [
            {
              title: 'Reference return',
              lines: ['Known-correct values', 'from the tax engine'],
              accent: true,
            },
            {
              title: 'Document generator',
              lines: ['Bind values to templates', 'Render & verify PDFs', 'Realism judge ≥ 0.7'],
            },
            {
              title: 'Isolated product stack',
              lines: ['Real API + Temporal workers', 'Own Postgres, Mongo, Redis', 'Agent runs once (K=1)'],
            },
            {
              title: 'Score',
              lines: [],
              parts: [
                { title: 'Tax engine', lines: ['Line accuracy', 'Bottom line', 'Fileability'] },
                { title: 'Judge panel', lines: ['Workflow steps', '3 readings', 'Quoted evidence'] },
              ],
            },
            {
              title: 'Pinned result',
              lines: ['Score + provenance', 'Cost per step', 'Rescore any time'],
              accent: true,
            },
          ],
        },
      ],
    },
    steps: {
      title: 'How a run works',
      items: [
        {
          title: 'Generate documents',
          body: 'The generator builds the client’s source documents from the case’s correct return. Each one is rendered, verified and must pass the realism judge.',
        },
        {
          title: 'Plan, then go live',
          body: 'A run first prints its plan and budget. Only an explicit live flag starts it, and every action records who started it.',
        },
        {
          title: 'Lease a stack',
          body: 'The run leases a free slot on an isolated stack whose build, config, prompt and tax-engine bundle match the batch and which supports that return type.',
        },
        {
          title: 'Run the agent',
          body: 'The harness logs in as the slot user, creates the client, uploads the documents and sends the prompt. The agent runs on the stack’s own Temporal workers; the harness follows it over WebSocket and can cancel it.',
        },
        {
          title: 'Collect',
          body: 'The harness reads the computed return, the return PDFs and the run’s cost per step through the product’s own APIs.',
        },
        {
          title: 'Score and record',
          body: 'Python compares the agent’s return to the reference and stores the score with full provenance on the case page.',
        },
        {
          title: 'Reset',
          body: 'The stack is wiped at the end of the batch, every 24 hours or every 50 runs.',
        },
      ],
    },
    details: [
      {
        title: 'Inside the system',
        cards: [
          {
            title: 'Synthetic documents',
            points: [
              'Values from the reference return are bound to slots in document templates and rendered to PDF with headless Chromium.',
              'Each page is verified: every value is in its slot, displayed values match by hash, nothing overlaps (sub-pixel tolerances).',
              'Families have several visual styles, including each issuer’s own statement layout, so documents don’t all look alike.',
              'Covers W-2s, 1099-INT/DIV/B/NEC/R, 1098s, organizers, fact sheets, books and ledgers, financial statements and prior-year returns.',
              'Missing families can be authored automatically and are promoted only after passing every gate, or with reviewer approval.',
            ],
          },
          {
            title: 'Isolated, production-shaped stacks',
            points: [
              'One VM per stack running the real product, not a mock: the API image built from a pinned commit with its Temporal workers.',
              'Each stack has its own Postgres, MongoDB, Temporal and Redis in Docker Compose.',
              'Real authentication with neutral seeded users. Nothing contains the word “eval”, so the agent can’t tell it’s being tested.',
              'Config is an allowlist: production secrets are never copied, and model keys come from a separate account with its own rate and spend limits.',
              'Health checks every 30 seconds; two failures in a row drain the stack automatically.',
              'Capacity is measured per stack: the highest concurrency where memory stays ≤ 75% and latency stays within 1.25–1.5× of the single-run baseline.',
            ],
          },
          {
            title: 'Deterministic scoring',
            points: [
              'Grades every money field the tax engine computes. Money is correct within $1; everything else must match exactly after type normalization.',
              'Field names are normalized and repeated forms (several W-2s or Schedule Cs) are paired instance by instance.',
              'Lines where the reference itself is inconsistent are excluded, so the agent isn’t penalized for a bad answer key.',
              'Checks AGI, taxable income, total tax and the bottom line: refund or amount owed, plus the dollar impact of any difference.',
              'A fileability audit and rule checks trace one error to every line it affects downstream.',
            ],
          },
          {
            title: 'LLM judge panel',
            points: [
              'Used for workflow evals: each firm’s written workflow becomes a rubric of weighted items, like “tie 1099 income to the books” or “log every open point”.',
              'Deterministic probes decide every line they can first; the judge only sees what’s left.',
              'Three readings per item. Anything under 0.7 confidence, or a high-weight “partial”, gets up to two tie-break readings.',
              'Every verdict must quote verbatim evidence from the run.',
              'Large steps are judged in bounded batches; a failed batch marks only its own lines “cannot tell”, never “fail”.',
              'The judge’s model, prompt and output schema are part of its identity, so only comparable scores are compared.',
            ],
          },
          {
            title: 'Build pinning',
            points: [
              'Every stack is pinned to an API commit and image digest, a config digest (model, provider, feature-flag defaults, limits), a hash of the system prompt it actually serves, and a tax-engine bundle fingerprint.',
              'A batch refuses to start if its stacks disagree.',
              'If the answer key came from a different engine version than the stack’s, the run is flagged as a mismatch.',
            ],
          },
        ],
      },
    ],
    decisions: [
      {
        choice: 'Deterministic scoring first, LLM judges only where there’s no ground truth',
        over: 'Only LLM judges, or only exact match',
        why: 'A tax return has an exact correct answer, and LLM judges are non-deterministic, costly and weak at arithmetic. But exact match can’t grade “did it follow the firm’s process?”. Running deterministic probes first also cuts judge cost and variance.',
      },
      {
        choice: 'Built in-house',
        over: 'Braintrust, LangSmith, promptfoo',
        why: 'Those grade prompt → output pairs. Here one test is a ~17-minute, multi-tool agent run that writes into a real product database and tax engine. That needed real product stacks, a document generator, tax-engine scoring and provenance, and sensitive data couldn’t go to a third party.',
      },
      {
        choice: 'Synthetic documents from known-correct returns',
        over: 'Real client data',
        why: 'Real data can’t be used for privacy reasons, has no reliable answer key, and can’t be shaped to cover the cases that matter.',
      },
      {
        choice: 'Triggered deliberately, with a budget',
        over: 'Running on every CI commit',
        why: 'A run takes ~17 minutes and real model spend. Runs are started from the CLI or web UI with a named actor; workflow waves need an approved plan and a budget. A separate smoke mode checks the mechanics without giving a verdict.',
      },
    ],
    hardParts: {
      lead: {
        title: 'Reproducibility',
        body: 'A score is only useful if you know exactly what produced it. That meant pinning the build, config, prompt and tax-engine bundle on every stack, refusing mixed pools, and flagging runs whose answer key came from a different engine version.',
      },
      items: [
        {
          title: 'Wrong engine binary',
          body: 'The stored tax-engine executable was a macOS arm64 build, so every computation on the Linux stacks failed with “exec format error”. Rebuilt it for linux/amd64 from the same engine commit and added a check that refuses a binary built for the wrong platform.',
        },
        {
          title: 'Agent writes looked like human edits',
          body: 'That broke score provenance and human-assist detection. Added an evals runtime mode that tags every write by origin.',
        },
        {
          title: 'Judge output limits',
          body: 'Large workflow steps overflowed the judge’s output-token cap. Split them into bounded batches and merged the verdicts, with a failed batch only marking its own lines “cannot tell”.',
        },
        {
          title: 'Disk filling up',
          body: 'A background worker kept retrying a failed database login until the logs filled the disk. Turned that worker off on stacks and rotated every container log.',
        },
        {
          title: 'Migrations',
          body: 'The migration runner’s output format changed between releases, so the stack migrator learned to read both formats and safely tolerate “already exists” errors.',
        },
      ],
    },
    results: [
      '95% field-level accuracy: 95% of graded lines on the agent’s returns matched the correct value.',
      'Coverage: 1040, 1041, 1065 and 1120 fully fileable; 1040-NR and 1120-S partial; prior-year (TY24) computation supported.',
      '20 real TY25 reference clients in the test fixtures.',
      'Every score tied to an exact build, config, prompt and engine version, with cost per step recorded for every run.',
      'Document and tax-year changes go through a no-regression gate before release.',
      'Used by the engineering team from the CLI and web UI, with every action logged by who started it.',
    ],
    next: [
      'K>1 runs to measure variance on the cases that matter most.',
      'A small smoke subset that runs automatically before each release.',
      'Prior-year form views so TY24 cases can be fully prepared.',
      'Official, versioned engine bundles.',
      'Higher concurrency per stack, once measured.',
      'More workflow coverage.',
    ],
  },

  'tax-research-pipeline': {
    slug: 'tax-research-pipeline',
    company: 'Instead',
    title: 'Tax research pipeline',
    tagline:
      'Keeping a tax research agent’s library current across 138 government sources, and making sure the right guidance comes back for every question.',
    role: 'Designed and built end to end',
    timeline: 'Apr 2026 (search) · Aug – Dec 2026 (ingestion)',
    stack: ['Go', 'Temporal', 'MongoDB Atlas Vector Search', 'Atlas Search (BM25)', 'OpenAI embeddings', 'Firecrawl'],
    stats: [
      { value: '3M+', label: 'documents indexed' },
      { value: '138', label: 'government sources' },
      { value: '<800ms', label: 'p50 retrieval' },
      { value: 'Daily', label: 'refresh, per-source cadence' },
    ],
    problem: {
      paragraphs: [
        'The agent answers tax questions with citations, so its answers are only as good as its library and its search. Most sources were static: a fixed list of URLs in the code, with no discovery, so they never picked up new documents. Others were one-off scripts with their own paging logic, and runs left no queryable record because results lived only in Temporal’s workflow history, which expires.',
        'Search was vector-only, which ranked broad matches above exact ones like “§ 469”, a Rev. Proc. number or a form number. About 398,000 procedural Tax Court orders crowded out substantive guidance. And ingestion failed silently: one state’s court source ran for 81 minutes and stored nothing, another source sat frozen for weeks because it had no schedule, and one site’s 404 error page was stored three times as tax guidance.',
      ],
      story: {
        title: 'The failure that started it',
        body: 'A preparer asked whether a construction contractor could treat workers as 1099 subcontractors. The agent cited the Employment Tax for Indian Tribal Governments publication and the Attorneys and Childcare Provider audit technique guides, instead of the Construction Industry audit technique guide. It was logged as the motivating “sniff-test failure”, and it stayed failing because nothing could catch it except someone trying that question by hand.',
      },
    },
    built: {
      intro:
        'Two halves around one store. A nightly ingestion pipeline discovers, deduplicates, chunks and embeds documents from every source into MongoDB Atlas. A hybrid search pipeline expands each question, searches vectors and BM25 in parallel, fuses and boosts the results, and reranks them before the agent cites anything.',
      flows: [
        {
          label: 'Ingestion · nightly',
          note: 'Orchestrated by Temporal: daily schedule, retries, per-source isolation, run history kept 180 days',
          stages: [
            { title: '138 sources', lines: ['IRS, state rules', 'Courts, regulations'], accent: true },
            { title: 'Discover', lines: ['Index, sitemap, feed', 'New URLs only'] },
            { title: 'Scrape', lines: ['Firecrawl batch', 'Clean markdown'] },
            { title: 'Deduplicate', lines: ['SHA-256 content hash', 'Unique index'] },
            { title: 'Chunk & embed', lines: ['512 / 1,024 tokens', '1,024-dim vectors'] },
            { title: 'MongoDB Atlas', lines: ['Vector + BM25', 'One collection'], accent: true },
          ],
        },
        {
          label: 'Retrieval · per question',
          note: 'Runs under a 15-second timeout; a failed query variant or reranker degrades instead of failing',
          stages: [
            { title: 'Question', lines: ['From the agent'], accent: true },
            { title: 'Expand', lines: ['+2 legal-style', 'query variants'] },
            {
              title: 'Search in parallel',
              lines: [],
              parts: [
                { title: 'Vector', lines: ['Meaning'] },
                { title: 'BM25', lines: ['Exact terms'] },
              ],
            },
            { title: 'Fuse & boost', lines: ['Weighted RRF, k=60', 'Authority & industry'] },
            { title: 'LLM rerank', lines: ['Drop wrong industry', 'Keep named sections'] },
            { title: 'Cited sources', lines: ['To the agent'], accent: true },
          ],
        },
      ],
    },
    details: [
      {
        title: 'Ingestion',
        cards: [
          {
            title: 'Sources',
            points: [
              '56 state administrative rules and revenue guidance sources.',
              '46 state and federal case-law sources.',
              '16 IRS sources: publications, bulletins, the Internal Revenue Manual, FAQs, practice units, audit technique guides, written determinations, Chief Counsel notices and more.',
              '20 other federal and professional sources: the Internal Revenue Code, Treasury regulations, Tax Court opinions, tax treaties, GAO, CRS, OECD and others.',
            ],
          },
          {
            title: 'Discovery',
            points: [
              'Dynamic sources read an HTML index, a sitemap, a CSV or JSON feed, or a navigation tree, keep only URLs that are new since the last run, then batch-scrape them.',
              'On Adobe Experience Manager state sites the real listing isn’t in the HTML: a data attribute points to a CSV or JSON file, re-read on every run because its path changes.',
              'Revisit re-fetches stored documents on a schedule to detect changes.',
              'A dry-run mode shows what discovery would find without fetching or writing anything.',
            ],
          },
          {
            title: 'Deduplication',
            points: [
              'SHA-256 content hash with a unique index in MongoDB. A completed document with the same hash is skipped before any chunking or embedding.',
              'Every source emits a stable document identifier, so a new tax year of the same guide is a new document while existing ones stay untouched.',
              'On revisit, a changed hash updates the document and sends it back through chunking and embedding.',
            ],
          },
          {
            title: 'Chunking & embeddings',
            points: [
              'Token-based chunks: 512-token target, 1,024 maximum. Small enough for precise citations, large enough to hold a whole legal provision.',
              'Each chunk keeps its section heading and page range, and starts with the document identifier (e.g. “[Pub 544]”), so the agent can cite exactly where a passage came from.',
              'OpenAI text-embedding-3-large reduced to 1,024 dimensions: strong on dense legal text, with less storage and search cost across the corpus.',
            ],
          },
          {
            title: 'Failure handling',
            points: [
              'Each document moves through scraped → embedded → completed, or failed with the error saved.',
              'Resume continues from wherever a document stopped; retries are idempotent because old embeddings are deleted first.',
              'A minimum content length rejects empty pages and JavaScript PDF viewers; bad bytes from PDF extraction are sanitized.',
              'One failing source never stops the others.',
            ],
          },
          {
            title: 'Scraper dashboard',
            points: [
              'Per-source health, run history (discovered, processed, failed, timing) and failures, recorded for every nightly run.',
              'Flags suspect documents: repeated titles, and missing or zero dates.',
              'Turns failures that are invisible in one document into ones that are obvious in aggregate.',
            ],
          },
        ],
      },
      {
        title: 'Retrieval',
        cards: [
          {
            title: 'Query expansion & parallel search',
            points: [
              'An LLM writes two alternative queries in formal legal vocabulary (code sections, citation style); the original is kept.',
              'One vector search and one BM25 search per variant, all in parallel.',
              'Query variants are embedded in parallel, with an embedding cache with TTL and a timeout fallback keeping p50 under 800ms.',
            ],
          },
          {
            title: 'Weighted Reciprocal Rank Fusion',
            points: [
              'score = Σ weight / (k + rank), with k = 60.',
              'Vector and BM25 each get 50% of the total weight, split across their variants, so three vector queries can’t outvote an exact-text match.',
              'Bounded candidate pools, a minimum fused score, and a gap filter that drops results under 15% of the top score (specialized guidance exempt).',
            ],
          },
          {
            title: 'Authority & industry boosts',
            points: [
              'Internal Revenue Code ×2.0, Treasury regulations ×1.4, Tax Court opinions ×1.3, bulletins and publications ×1.2, other IRS guidance ×1.1, procedural orders ×0.3.',
              'Industry match ×3: when an audit technique guide or practice unit shares a topic word with the question (e.g. “construction”).',
              'Procedural Tax Court orders are excluded unless explicitly requested.',
            ],
          },
          {
            title: 'LLM rerank & safety nets',
            points: [
              'Keeps every source that genuinely answers the question, across formats: statute, regulation, publication, FAQ.',
              'Drops wrong-industry and wrong-audience guides; always keeps industry-matched ones.',
              'A code section named in the question is always kept.',
              'If the reranker fails, everything is returned.',
            ],
          },
          {
            title: 'Recency',
            points: [
              'New guidance enters through daily discovery, and revisit updates documents that changed.',
              'The tax-year filter matches the requested years plus undated documents.',
              'Query expansion keeps years and identifiers, so BM25 matches new notice numbers exactly.',
            ],
          },
        ],
      },
    ],
    decisions: [
      {
        choice: 'MongoDB Atlas Vector Search + Atlas Search',
        over: 'A dedicated vector database (Qdrant, Pinecone)',
        why: 'Mongo was already the content database. One system holds documents, chunks, metadata, BM25 and vectors, with nothing to keep in sync. Filter fields are copied onto every chunk, so search needs no joins.',
      },
      {
        choice: 'Temporal',
        over: 'Cron or a plain queue',
        why: 'Runs last hours and must survive deploys and restarts. Temporal gives a daily schedule with overlap protection, retries and timeouts per activity, isolation between sources, and workflow versioning.',
      },
      {
        choice: 'Hybrid search with weighted RRF',
        over: 'Vector-only search',
        why: 'Vector search misses exact tokens: section numbers, form numbers, notice and Rev. Proc. numbers, case names. BM25 matches them exactly, and the 50/50 weighting stops vector variants from drowning them out.',
      },
      {
        choice: 'Firecrawl for page reads, direct requests only for the index',
        over: 'Scraping everything directly',
        why: 'Government sites are JavaScript-heavy and block bursts of requests. Firecrawl renders pages, has a batch API and returns clean markdown; direct requests are kept for the single index or sitemap fetch.',
      },
    ],
    hardParts: {
      lead: {
        title: 'Every site is different, and mistakes fail silently',
        body: 'CMS listings hidden behind data files, JavaScript PDF viewers that return “Loading document…”, burst blocking, session cookies, and publication years that don’t match tax years. Worse, a mistake usually fails silently: a source that stores nothing, a source with no schedule, error pages stored as guidance. The dashboard turned each of those into a per-source health check.',
      },
      items: [
        {
          title: 'Primary law vs. narrow guidance',
          body: 'Specialized guides score lower on broad keywords but are often the best answer. Fixed with source-aware score floors, the industry boost and reranker rules.',
        },
        {
          title: 'A filter that dropped every vector hit',
          body: 'Atlas’s vector pre-filter rejects some operators and can’t express “missing or empty”. An early filter silently dropped every vector result until those conditions moved to a post-search filter.',
        },
        {
          title: 'Tenancy in hybrid search',
          body: 'On the separate user-document search, Atlas Search analyzes UUID and path fields, so BM25 couldn’t filter exactly by client. Exact tenancy filters were enforced on every search path and BM25 kept off there until exact-match fields exist. Tax-law research is global data and keeps hybrid search.',
        },
        {
          title: 'Changing workflows in flight',
          body: 'Adding a step to a running Temporal workflow without a version marker makes in-flight runs fail replay and can wedge the daily schedule. The run-recording step sits behind a version check, and uses a disconnected context with an idempotent upsert so cancelled and retried runs are still recorded once.',
        },
      ],
    },
    results: [
      'The construction question now passes: the agent cites the Construction Industry audit technique guide.',
      '138 sources refreshed daily, each at its own cadence, with every run recorded per source for 180 days.',
      'Hybrid retrieval holding sub-800ms p50.',
      'The dashboard surfaced problems nothing had caught: 107 sources registered without a schedule, 10,631 documents with no date, and duplicated error pages.',
      'A research eval set built from real preparer questions, scored on recall of must-cite sources, precision, and a sniff test that fails on any must-not-cite source.',
    ],
    next: [
      'Convert the remaining static sources to dynamic discovery.',
      'Schedule the 107 registered-but-unscheduled sources.',
      'A staleness check based on the new run history.',
      'An explicit recency signal in ranking.',
      'A dedicated reranker model to cut LLM rerank cost.',
      'Grow the research question set and run it through the eval platform on every change.',
    ],
  },
};

export const caseStudyOrder = ['eval-platform', 'tax-research-pipeline'];
