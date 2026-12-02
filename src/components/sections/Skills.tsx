import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const marqueeSkills = [
  'Golang', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'AWS',
  'Temporal', 'Docker', 'LLMs', 'RAG', 'Vector Search', 'Node.js',
  'React', 'Redis', 'Qdrant', 'BM25', 'LangChain',
];

const skillGroups = [
  {
    label: 'Languages',
    skills: ['Golang', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'],
  },
  {
    label: 'AI & Search',
    skills: [
      'LLMs', 'LLM Evals', 'Multi-Agent Systems', 'RAG', 'Vector Search',
      'BM25', 'LangChain', 'Firecrawl', 'OCR',
    ],
  },
  {
    label: 'Infrastructure',
    skills: ['AWS', 'Temporal', 'Docker', 'CI/CD', 'PostgreSQL', 'MongoDB', 'Redis', 'Qdrant', 'Vercel'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Nest.js', 'Express', 'REST APIs', 'WebSocket', 'JWT Auth'],
  },
];

const SkillGroup = ({ group, index }: { group: (typeof skillGroups)[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <h3 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-2">
        {group.label}
      </h3>
      <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-loose">
        {group.skills.join(' · ')}
      </p>
    </motion.div>
  );
};

const Skills = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Marquee */}
        <div className="overflow-hidden border-y border-white/[0.06] py-4 mb-16">
          <div className="marquee-track">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="font-mono text-[13px] text-[hsl(var(--color-text-muted))] tracking-wider whitespace-nowrap mx-4"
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
          className="flex items-baseline gap-4 mb-10"
        >
          <span className="section-number">03</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">
            Skills
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.label} group={group} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
