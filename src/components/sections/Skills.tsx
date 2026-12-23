import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const marqueeSkills = [
  'Golang', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS',
  'Temporal', 'Docker', 'LLMs', 'RAG', 'Vector Search', 'Node.js',
  'React', 'Redis', 'Qdrant', 'BM25', 'LangChain',
];

// Matches the resume's skills list. Skills marked `prod` are used in production at Instead.
const skillGroups: { label: string; skills: { name: string; prod?: boolean }[] }[] = [
  {
    label: 'Languages',
    skills: [
      { name: 'Golang', prod: true },
      { name: 'Python', prod: true },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'C++' },
    ],
  },
  {
    label: 'AI & Search',
    skills: [
      { name: 'LLMs', prod: true },
      { name: 'LLM Evals', prod: true },
      { name: 'Multi-Agent Systems', prod: true },
      { name: 'RAG', prod: true },
      { name: 'Vector Search', prod: true },
      { name: 'BM25', prod: true },
      { name: 'OCR', prod: true },
      { name: 'Reducto', prod: true },
      { name: 'Firecrawl', prod: true },
      { name: 'OpenAI Embeddings', prod: true },
      { name: 'LangChain' },
      { name: 'Typesense' },
      { name: 'Algolia' },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'PostgreSQL', prod: true },
      { name: 'MongoDB Atlas', prod: true },
      { name: 'Redis' },
      { name: 'Qdrant' },
      { name: 'Supabase' },
      { name: 'Firebase' },
      { name: 'Prisma ORM' },
    ],
  },
  {
    label: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', prod: true },
      { name: 'Temporal', prod: true },
      { name: 'Docker', prod: true },
      { name: 'CI/CD (GitHub Actions)' },
      { name: 'Vercel' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Nest.js' },
      { name: 'Express' },
      { name: 'REST APIs' },
      { name: 'WebSocket' },
      { name: 'JWT Auth', prod: true },
    ],
  },
];

const SkillRow = ({ group, index }: { group: (typeof skillGroups)[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="grid md:grid-cols-[180px_1fr] gap-3 md:gap-8 py-6 border-b border-white/[0.06]"
    >
      <h3 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase md:pt-1.5">{group.label}</h3>
      <ul className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            className={`font-mono text-[13px] px-3 py-1 rounded-full border ${
              skill.prod
                ? 'border-clay/40 text-[hsl(var(--color-text))] bg-clay/[0.06]'
                : 'border-white/[0.1] text-[hsl(var(--color-text-secondary))]'
            }`}
          >
            {skill.prod && <span className="sr-only">In production at Instead: </span>}
            {skill.name}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Skills = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/[0.06] py-4 mb-16">
          <div className="marquee-track">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="font-mono text-[15px] text-[hsl(var(--color-text-secondary))] tracking-wider whitespace-nowrap mx-4"
              >
                {skill}
                <span className="text-clay/40 ml-4">·</span>
              </span>
            ))}
          </div>
        </div>

        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <div className="flex items-baseline gap-4 mb-4">
            <span className="section-number">03</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">
              Skills
            </h2>
          </div>
          <p className="font-mono text-[12px] leading-relaxed text-[hsl(var(--color-text-muted))]">
            <span aria-hidden="true" className="inline-block w-2.5 h-2.5 rounded-full border border-clay/60 bg-clay/20 mr-2 align-[-1px]" />
            In production at Instead, see the{' '}
            <Link to="/work/instead" className="text-clay hover:text-clay-hover underline underline-offset-4 decoration-clay/30">
              case studies
            </Link>
          </p>
        </motion.div>

        <div className="border-t border-white/[0.06]">
          {skillGroups.map((group, i) => (
            <SkillRow key={group.label} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
