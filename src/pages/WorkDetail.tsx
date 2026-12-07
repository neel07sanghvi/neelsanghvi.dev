import { useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/hooks/use-page-meta';
import CaseStudyLinks from '@/components/case-study/CaseStudyLinks';

interface WorkEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  tech: string[];
  summary: string;
  highlights: string[];
}

const workData: Record<string, WorkEntry> = {
  instead: {
    company: 'Instead',
    role: 'Software Engineer',
    period: 'March 2026 — Present',
    location: 'Bengaluru, India',
    tech: ['Golang', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Temporal'],
    summary:
      'Building the AI infrastructure behind a tax automation platform — from LLM evaluation systems and multi-agent orchestration to large-scale document ingestion and hybrid retrieval pipelines.',
    highlights: [
      'Established an LLM evaluation platform that runs the tax agent on isolated, production-shaped stacks against synthetic client documents generated from known-correct returns, scoring field-level transcription accuracy (95%) and the bottom-line result with a deterministic tax engine, plus an LLM-as-judge panel for firm-workflow checklists; build-pinned runs catch regressions before release.',
      'Built a Temporal-orchestrated ingestion pipeline that discovers, deduplicates, chunks, and embeds 3M+ documents from 138 government tax sources (IRS, state agencies, courts) via Firecrawl into MongoDB, keeping the agent\'s research data current and highly retrievable.',
      'Redesigned the RAG retrieval pipeline with hybrid BM25 + vector search and Reciprocal Rank Fusion re-ranking, fixing gaps in surfacing recent tax guidance; added an embedding cache with TTL and timeout fallback to hold sub-800ms p50 latency.',
      'Implemented platform controls: a plan-tier quota system (trial, pro, enterprise) using live MongoDB counts and period-windowed counters, with over-limit uploads retained in S3 for retry, plus read-only account impersonation for support via 10-minute scoped JWTs, Go middleware and a PostgreSQL audit trail.',
      'Architected a multi-agent tax planning system in Golang that automates citation-backed analysis of tax returns, cutting manual research time by 75% and reaching 98% accuracy on cited outputs.',
      'Migrated OCR from page-by-page vision-LLM processing to Reducto through a custom Go client with retries, Temporal batch pipelines, and unconditional fallback to Textract/LLM so no previously indexable document fails; added per-parse cost tracking and a runtime kill switch that needs no redeploy.',
      'Designed a persistent memory system on vector storage and PostgreSQL that retains user context (entities, preferences, prior sessions), improving personalization and continuity across conversations.',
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
      'Spearheaded migration of product search infrastructure from Algolia to Typesense, re-architecting index configurations and query pipelines to reduce search latency across high-traffic catalog pages.',
      'Shipped Product Listing, Product Detail, and session-based authentication flows for web and extended full feature parity to mobile via React Native.',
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
      'Delivered an LLM-based ticket triage system using Amazon Bedrock (Claude Sonnet), AWS Lambda, and S3 to automate classification of 300+ monthly support tickets; achieved 99% accuracy via a self-improving feedback loop, saving 600 minutes/month of manual engineering effort.',
      'Configured AWS SES for transactional email automation and CloudWatch dashboards for data quality observability, reducing ticket input errors and enabling proactive alerting.',
      'Engineered a WebSocket Pub/Sub system for real-time collaborative editing with conflict resolution, preventing data loss across concurrent multi-user sessions.',
      'Created a real-time field-sales tracking service using Google Maps API with live location streaming, backed by an analytics dashboard (React ChartJS) surfacing performance metrics and engagement data for stakeholders.',
    ],
  },
};

const WorkDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const work = slug ? workData[slug] : null;

  usePageMeta(
    work ? `${work.company} — ${work.role} | Neel Sanghvi` : 'Not found | Neel Sanghvi',
    work?.summary
  );

  // Force scroll to top BEFORE paint — useLayoutEffect runs synchronously
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // Also try to reset any smooth scroll library state
    document.documentElement.style.scrollBehavior = 'auto';
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    // Restore after a tick
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = '';
    });
  }, [slug]);

  const handleBackHome = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/');
  };

  const handleBackToExperience = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/#experience');
  };

  if (!work) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[hsl(var(--color-text-muted))] mb-4">Work entry not found</p>
          <Link to="/" className="text-clay hover:text-clay-hover underline underline-offset-4">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="noise-overlay" />

      <div className="max-w-3xl mx-auto px-6 md:px-10 py-12">
        {/* Back link — goes to TOP of homepage */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <a
            href="/"
            onClick={handleBackHome}
            className="inline-flex items-center gap-2 text-[13px] text-[hsl(var(--color-text-secondary))] hover:text-clay transition-colors duration-300 mb-16 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to home
          </a>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))] tracking-tight mb-3">
            {work.company}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4">
            <span className="text-lg font-serif italic text-clay">{work.role}</span>
            <span className="font-mono text-[12px] text-[hsl(var(--color-text-muted))]">
              {work.period}
            </span>
          </div>
          <p className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wider mb-6">
            {work.location}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-8">
            {work.tech.map((t) => (
              <span key={t} className="tech-pill">
                {t}
              </span>
            ))}
          </div>
          <div className="accent-line" />
        </motion.div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[16px] text-[hsl(var(--color-text-secondary))] leading-relaxed mb-12"
        >
          {work.summary}
        </motion.p>

        {slug === 'instead' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14"
          >
            <CaseStudyLinks heading="Deep dives" />
          </motion.div>
        )}

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-6">
            Key contributions
          </h2>
          <div className="space-y-6">
            {work.highlights.map((highlight, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex gap-4"
              >
                <span className="font-mono text-[12px] text-clay/80 pt-1 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                  {highlight}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer nav — two distinct actions */}
        <div className="hairline mt-16 mb-8" />
        <div className="flex justify-between">
          <a
            href="/#experience"
            onClick={handleBackToExperience}
            className="text-[13px] text-taupe hover:text-clay underline underline-offset-4 decoration-white/[0.1] transition-colors"
          >
            ← All experience
          </a>
          <a
            href="/"
            onClick={handleBackHome}
            className="text-[13px] text-taupe hover:text-clay underline underline-offset-4 decoration-white/[0.1] transition-colors"
          >
            Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default WorkDetail;
