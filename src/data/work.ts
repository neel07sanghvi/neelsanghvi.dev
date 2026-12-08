// Content for the /work/:slug pages.
// In highlight text, **double asterisks** mark key terms rendered in bold.

export interface Highlight {
  text: string;
  /** Case study slug under /work/instead/ that covers this in depth */
  caseStudy?: string;
}

export interface WorkEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  tech: string[];
  summary: string;
  highlights: Highlight[];
}

export const workData: Record<string, WorkEntry> = {
  instead: {
    company: 'Instead',
    role: 'Software Engineer',
    period: 'March 2026 — Present',
    location: 'Bengaluru, India',
    tech: ['Golang', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Temporal'],
    summary:
      'Building the AI infrastructure behind a tax automation platform — from LLM evaluation systems and multi-agent orchestration to large-scale document ingestion and hybrid retrieval pipelines.',
    highlights: [
      {
        text: 'Built an **LLM evaluation platform** that runs the tax agent on isolated product stacks against synthetic documents from known-correct returns, scoring **95% field-level accuracy** with a deterministic tax engine plus an **LLM-as-judge** panel.',
        caseStudy: 'eval-platform',
      },
      {
        text: 'Built a **Temporal-orchestrated ingestion pipeline** that keeps **3M+ documents** from **138 government tax sources** current and retrievable.',
        caseStudy: 'tax-research-pipeline',
      },
      {
        text: 'Redesigned **RAG retrieval** with **hybrid BM25 + vector search** and **Reciprocal Rank Fusion**, holding **sub-800ms p50 latency**.',
        caseStudy: 'tax-research-pipeline',
      },
      {
        text: 'Implemented platform controls: a **plan-tier quota system** (trial, pro, enterprise) using live MongoDB counts and period-windowed counters, with over-limit uploads retained in **S3** for retry, plus **read-only account impersonation** for support via 10-minute scoped **JWTs**, Go middleware and a **PostgreSQL audit trail**.',
      },
      {
        text: 'Architected a **multi-agent tax planning system in Golang** that automates citation-backed analysis of tax returns, cutting manual research time by **75%** and reaching **98% accuracy** on cited outputs.',
      },
      {
        text: 'Migrated OCR from page-by-page vision-LLM processing to **Reducto** through a custom Go client with retries, **Temporal batch pipelines**, and unconditional fallback to Textract/LLM so no previously indexable document fails; added **per-parse cost tracking** and a **runtime kill switch** that needs no redeploy.',
      },
      {
        text: 'Designed a **persistent memory system** on vector storage and PostgreSQL that retains user context (entities, preferences, prior sessions), improving personalization and continuity across conversations.',
      },
    ],
  },
  '6thstreet': {
    company: '6thStreet',
    role: 'Software Engineer',
    period: 'October 2025 — February 2026',
    location: 'Bengaluru, India',
    tech: ['Typesense', 'Algolia', 'Node.js', 'React', 'React Native'],
    summary:
      'Led the migration of product search infrastructure from Algolia to Typesense and shipped core e-commerce flows across web and mobile.',
    highlights: [
      {
        text: 'Spearheaded migration of **product search infrastructure** from **Algolia to Typesense**, re-architecting index configurations and query pipelines to reduce search latency across high-traffic catalog pages.',
      },
      {
        text: 'Shipped **Product Listing**, **Product Detail**, and **session-based authentication** flows for web and extended full feature parity to mobile via **React Native**.',
      },
    ],
  },
  neomenta: {
    company: 'Neomenta',
    role: 'Full Stack Engineer',
    period: 'February 2023 — March 2025',
    location: 'Ahmedabad, India',
    tech: ['Node.js', 'AWS', 'TypeScript', 'LLMs', 'React', 'React Native'],
    summary:
      'Built full-stack products spanning LLM-based automation, real-time collaboration systems, and enterprise tracking dashboards.',
    highlights: [
      {
        text: 'Delivered an **LLM-based ticket triage system** using **Amazon Bedrock (Claude Sonnet)**, AWS Lambda, and S3 to automate classification of 300+ monthly support tickets; achieved **99% accuracy** via a self-improving feedback loop, saving **600 minutes/month** of manual engineering effort.',
      },
      {
        text: 'Configured **AWS SES** for transactional email automation and **CloudWatch** dashboards for data quality observability, reducing ticket input errors and enabling proactive alerting.',
      },
      {
        text: 'Engineered a **WebSocket Pub/Sub** system for real-time collaborative editing with **conflict resolution**, preventing data loss across concurrent multi-user sessions.',
      },
      {
        text: 'Created a **real-time field-sales tracking** service using **Google Maps API** with live location streaming, backed by an analytics dashboard (React ChartJS) surfacing performance metrics and engagement data for stakeholders.',
      },
    ],
  },
};
