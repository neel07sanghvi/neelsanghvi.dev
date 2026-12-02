import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'AI GitHub Analyzer',
    description:
      'Processes 100+ GitHub repos in parallel via Server-Sent Events, delivering personalised code analysis and feedback in under 8 seconds. Reached 100+ users in the first week.',
    tech: ['Next.js', 'TypeScript', 'Vercel AI SDK', 'Groq', 'Tailwind CSS'],
    githubUrl: 'https://github.com/neel07sanghvi/Roast-My-Github',
    liveUrl: 'https://roast-my-github-pi.vercel.app/',
  },
  {
    title: 'AI Chat PDF',
    description:
      'RAG application that processes documents into vector embeddings using LangChain and Qdrant, enabling contextually relevant query responses over large document collections.',
    tech: ['Next.js', 'LangChain', 'OpenAI', 'BullMQ', 'Qdrant', 'Docker'],
    githubUrl: 'https://github.com/neel07sanghvi/AI_Chat_PDF',
  },
  {
    title: 'Time Tracker',
    description:
      'Employee time tracking platform with admin dashboard, web app, and Electron desktop client built in a Turborepo monorepo with JWT auth and real-time cross-platform sync.',
    tech: ['Turborepo', 'Next.js', 'TypeScript', 'Supabase', 'Electron', 'PostgreSQL'],
    githubUrl: 'https://github.com/neel07sanghvi/Time-Tracker',
  },
  {
    title: 'Sa Re Ga Ma',
    description:
      'Discord music bot with full playback control and an automated recommendation system powered by YouTube\'s algorithm. Achieved 10x user growth through enhanced UX.',
    tech: ['Node.js', 'Puppeteer', 'Discord.js'],
    githubUrl: 'https://github.com/neel07sanghvi/Sa-Re-Ga-Ma',
  },
];

const ProjectTile = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative p-6 md:p-7 rounded-xl border border-white/[0.06] bg-surface/50 hover:border-clay/20 hover:bg-surface transition-all duration-400"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-[hsl(var(--color-text))] group-hover:text-clay transition-colors duration-300">
          {project.title}
        </h3>
        <div className="flex gap-2 shrink-0 ml-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-[hsl(var(--color-text-muted))] hover:text-clay transition-colors duration-300"
            aria-label="Source code"
          >
            <Github className="w-[18px] h-[18px]" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-[hsl(var(--color-text-muted))] hover:text-clay transition-colors duration-300"
              aria-label="Live demo"
            >
              <ExternalLink className="w-[18px] h-[18px]" />
            </a>
          )}
        </div>
      </div>

      <p className="text-[13px] text-[hsl(var(--color-text-secondary))] leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="tech-pill">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="flex items-baseline gap-4 mb-3">
            <span className="section-number">04</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">
              Selected work
            </h2>
          </div>
          <p className="text-[14px] font-serif italic text-taupe ml-9">
            Systems I've shipped
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectTile key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <span className="font-mono text-[12px] text-[hsl(var(--color-text-muted))]">
            {projects.length} projects showcased · More on{' '}
            <a
              href="https://github.com/neel07sanghvi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-clay hover:text-clay-hover underline underline-offset-4 decoration-clay/30 transition-colors"
            >
              GitHub
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
