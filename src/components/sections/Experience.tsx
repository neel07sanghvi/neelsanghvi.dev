import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import CaseStudyLinks from '@/components/case-study/CaseStudyLinks';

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
        className="group block py-7 border-b border-white/[0.06] last:border-b-0 hover:bg-white/[0.015] transition-colors duration-300 -mx-4 px-4 rounded-lg"
      >
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1 mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl md:text-[22px] font-heading font-semibold text-[hsl(var(--color-text))] tracking-tight group-hover:text-clay transition-colors duration-300">
                {exp.company}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[hsl(var(--color-text-muted))] opacity-0 group-hover:opacity-100 group-hover:text-clay transition-all duration-300 -translate-y-0.5 group-hover:translate-y-0 translate-x-0 group-hover:translate-x-0.5" />
            </div>
            <p className="text-[14px] font-serif italic text-taupe">
              {exp.role}
            </p>
          </div>
          <span className="font-mono text-[11px] text-[hsl(var(--color-text-secondary))] tracking-wider md:pt-1.5 shrink-0">
            {exp.period}
          </span>
        </div>

        <p className="text-[13px] text-[hsl(var(--color-text-muted))] leading-relaxed mb-3">
          {exp.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {exp.tech.map((t) => (
            <span key={t} className="tech-pill">
              {t}
            </span>
          ))}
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <CaseStudyLinks heading="Case studies · Instead" />
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
