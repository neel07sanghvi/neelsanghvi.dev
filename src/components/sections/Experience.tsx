import { motion } from 'framer-motion';
import TextReveal from '@/components/ui/TextReveal';
import TimelinePath from '@/components/ui/TimelinePath';
import TimelineNode from '@/components/ui/TimelineNode';
import ExperienceCard from '@/components/ui/ExperienceCard';

const experiences = [
  {
    company: "Instead",
    role: "Software Engineer",
    period: "03/2026 – Present",
    location: "Bengaluru, India",
    tech: ["Golang", "Python", "PostgreSQL", "MongoDB", "AWS", "Temporal"],
    highlights: [
      "Built an LLM evaluation platform that runs the tax agent on isolated, production-shaped stacks against synthetic client documents, scoring field-level transcription accuracy (95%) and bottom-line results with a deterministic tax engine plus an LLM-as-judge panel",
      "Architected a Temporal-orchestrated ingestion pipeline that discovers, deduplicates, chunks, and embeds 3M+ documents from 138 government tax sources via Firecrawl into MongoDB",
      "Redesigned the RAG retrieval pipeline with hybrid BM25 + vector search and Reciprocal Rank Fusion re-ranking, with an embedding cache holding sub-800ms p50 latency",
      "Implemented a plan-tier quota system (trial, pro, enterprise) using live MongoDB counts and period-windowed counters, with over-limit uploads retained in S3 for retry",
      "Architected a multi-agent tax planning system in Golang that automates citation-backed analysis of tax returns, cutting manual research time by 75% and reaching 98% accuracy",
      "Migrated OCR from page-by-page vision-LLM processing to Reducto with retries, Temporal batch pipelines, and unconditional fallback to Textract/LLM; added per-parse cost tracking and a runtime kill switch",
      "Designed a persistent memory system on vector storage and PostgreSQL that retains user context across conversations, improving personalization and continuity"
    ]
  },
  {
    company: "6thStreet",
    role: "Software Engineer",
    period: "10/2025 – 02/2026",
    location: "Bengaluru, India",
    tech: ["Typesense", "Algolia", "Node.js", "React", "React Native"],
    highlights: [
      "Spearheaded migration of product search infrastructure from Algolia to Typesense, re-architecting index configurations and query pipelines to reduce search latency across high-traffic catalog pages",
      "Shipped Product Listing, Product Detail, and session-based authentication flows for web and extended full feature parity to mobile via React Native"
    ]
  },
  {
    company: "Neomenta",
    role: "Full Stack Engineer",
    period: "02/2023 – 03/2025",
    location: "Ahmedabad, India",
    tech: ["Node.js", "AWS", "TypeScript", "LLMs", "React", "React Native"],
    highlights: [
      "Delivered an LLM-based ticket triage system using Amazon Bedrock (Claude Sonnet), AWS Lambda, and S3 to automate classification of 300+ monthly support tickets; achieved 99% accuracy via a self-improving feedback loop, saving 600 minutes/month",
      "Configured AWS SES for transactional email automation and CloudWatch dashboards for data quality observability, reducing ticket input errors and enabling proactive alerting",
      "Engineered a WebSocket Pub/Sub system for real-time collaborative editing with conflict resolution, preventing data loss across concurrent multi-user sessions",
      "Created a real-time field-sales tracking service using Google Maps API with live location streaming, backed by an analytics dashboard surfacing performance metrics for stakeholders"
    ]
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative min-h-screen py-24 md:py-32 overflow-hidden bg-section-experience"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-about/50 via-transparent to-transparent" />

      {/* Ambient glow */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, hsl(var(--experience-accent)) 0%, transparent 70%)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.15, 0.1]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative z-10 mx-auto px-6 max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <TextReveal>
            <motion.span
              className="inline-block px-4 py-1.5 text-sm font-mono text-experience-accent border border-experience-accent/30 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              The Journey
            </motion.span>
          </TextReveal>

          <TextReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground">
              Experience
            </h2>
          </TextReveal>

          <TextReveal delay={0.2}>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From full-stack products to distributed AI systems
            </p>
          </TextReveal>
        </div>

        {/* Timeline */}
        <TimelinePath>
          {experiences.map((exp, index) => (
            <TimelineNode key={index} index={index}>
              <ExperienceCard {...exp} />
            </TimelineNode>
          ))}
        </TimelinePath>

        {/* Path continuation hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <div className="flex flex-col items-center gap-2 text-muted-foreground/50">
            <span className="text-sm font-mono">The journey continues...</span>
            <motion.div
              className="w-0.5 h-8 bg-gradient-to-b from-experience-accent/50 to-transparent"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
