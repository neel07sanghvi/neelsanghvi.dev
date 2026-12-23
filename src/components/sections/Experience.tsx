import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const experiences = [
  {
    company: 'Instead',
    role: 'Software Engineer',
    period: '2026 — Present',
    slug: '/work/instead',
    description:
      'LLM eval platform · Temporal-orchestrated ingestion of 3M+ docs · hybrid BM25 + vector retrieval · multi-agent tax planning · persistent memory system',
    tech: ['Golang', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Temporal'],
  },
  {
    company: '6thStreet',
    role: 'Software Engineer',
    period: '2025 — 2026',
    slug: '/work/6thstreet',
    description:
      'Search infra migration Algolia → Typesense · Product listing and detail flows · React Native feature parity',
    tech: ['Typesense', 'Node.js', 'React', 'React Native'],
  },
  {
    company: 'Neomenta',
    role: 'Full Stack Engineer',
    period: '2023 — 2025',
    slug: '/work/neomenta',
    description:
      'LLM ticket triage with 99% accuracy · WebSocket Pub/Sub real-time collaboration · field-sales tracking with live location streaming',
    tech: ['Node.js', 'AWS', 'TypeScript', 'LLMs', 'React'],
  },
];

const ExperienceRow = ({
  exp,
  index,
}: {
  exp: (typeof experiences)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        to={exp.slug}
        className="group block py-7 border-b border-white/[0.06] last:border-b-0 hover:bg-surface transition-colors duration-300 -mx-4 px-4 rounded-lg"
      >
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1 mb-2">
          <div className="flex-1">
            <h3 className="text-[22px] md:text-[26px] font-heading font-semibold text-[hsl(var(--color-text))] tracking-tight group-hover:text-clay transition-colors duration-300">
              {exp.company}
            </h3>
            <p className="mt-1 text-[16px] font-serif italic text-taupe">
              {exp.role}
            </p>
          </div>
          <span className="font-mono text-[13px] text-[hsl(var(--color-text-secondary))] tracking-wider md:pt-1.5 shrink-0">
            {exp.period}
          </span>
        </div>

        <p className="text-[15px] md:text-base text-[hsl(var(--color-text-secondary))] leading-relaxed mb-4">
          {exp.description}
        </p>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {exp.tech.map((t) => (
              <span key={t} className="tech-pill !text-[13px]">
                {t}
              </span>
            ))}
          </div>
          <span className="shrink-0 text-[15px] font-medium text-clay">
            View {exp.company} work{' '}
            <span aria-hidden="true" className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
};

const Experience = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-baseline gap-4 mb-12"
        >
          <span className="section-number">02</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">
            Experience
          </h2>
        </motion.div>

        <div className="border-t border-white/[0.06]">
          {experiences.map((exp, i) => (
            <ExperienceRow key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
