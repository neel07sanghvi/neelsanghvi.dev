import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

interface FeaturedProject {
  title: string;
  description: string;
  /** Simplified data flow, shown when there is no screenshot */
  flow: string[];
  /** Optional screenshot in /public, e.g. '/projects/github-analyzer.png' (16:10 works best) */
  image?: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

const featuredProjects: FeaturedProject[] = [
  {
    title: 'AI GitHub Analyzer',
    description:
      'Analyses 100+ GitHub repos in parallel and streams personalised code insights over Server-Sent Events in under 8 seconds, with abort signals and bounded async concurrency. Reached 100+ users in its first week.',
    flow: ['GitHub API', 'Parallel fetch', 'Groq · Llama 3.3', 'SSE stream'],
    tech: ['Next.js', 'TypeScript', 'Vercel AI SDK', 'Groq', 'Tailwind CSS'],
    githubUrl: 'https://github.com/neel07sanghvi/Roast-My-Github',
    liveUrl: 'https://roast-my-github-pi.vercel.app/',
  },
  {
    title: 'AI Chat PDF',
    description:
      'RAG application that queues uploaded documents, embeds them into Qdrant and answers questions with context retrieved from large document collections.',
    flow: ['PDF', 'BullMQ', 'Embeddings', 'Qdrant', 'LangChain'],
    tech: ['Next.js', 'LangChain', 'OpenAI', 'BullMQ', 'Qdrant', 'Docker'],
    githubUrl: 'https://github.com/neel07sanghvi/AI_Chat_PDF',
  },
];

const otherProjects = [
  {
    title: 'Time Tracker',
    description: 'Turborepo monorepo: admin dashboard, web app and Electron client with cross-platform sync.',
    tech: 'Next.js · Electron · Supabase',
    githubUrl: 'https://github.com/neel07sanghvi/Time-Tracker',
  },
  {
    title: 'Sa Re Ga Ma',
    description: 'Discord music bot with playback control and YouTube-powered recommendations.',
    tech: 'Node.js · Discord.js · Puppeteer',
    githubUrl: 'https://github.com/neel07sanghvi/Sa-Re-Ga-Ma',
  },
];

const FlowStrip = ({ steps }: { steps: string[] }) => (
  <div
    aria-hidden="true"
    className="flex flex-wrap items-center content-center gap-y-2.5 min-h-[120px] md:min-h-[136px] px-4 py-6 rounded-lg border border-white/[0.05] bg-[hsl(var(--color-bg))]/60"
  >
    {steps.map((step, i) => (
      // Arrow sits before each step, so a wrapped line starts with "→ step"
      <div key={step} className="flex items-center">
        {i > 0 && (
          <span className="mx-1.5 text-[hsl(var(--color-text-muted))] text-[11px]">→</span>
        )}
        <span
          className={`font-mono text-[11px] px-2.5 py-1 rounded-md border whitespace-nowrap ${
            i === 0 || i === steps.length - 1
              ? 'border-clay/40 text-clay'
              : 'border-white/[0.1] text-[hsl(var(--color-taupe))]'
          }`}
        >
          {step}
        </span>
      </div>
    ))}
  </div>
);

const FeaturedTile = ({ project, index }: { project: FeaturedProject; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col p-6 md:p-7 rounded-xl border border-white/[0.06] bg-surface/50 hover:border-clay/20 hover:bg-surface transition-all duration-400"
    >
      {/* Visual: screenshot if provided, otherwise the data flow */}
      <div className="mb-6">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover object-top rounded-lg border border-white/[0.06]"
          />
        ) : (
          <FlowStrip steps={project.flow} />
        )}
      </div>

      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-[hsl(var(--color-text))] group-hover:text-clay transition-colors duration-300">
          {project.title}
        </h3>
        <div className="flex gap-1 shrink-0 ml-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-[hsl(var(--color-text-muted))] hover:text-clay transition-colors duration-300"
            aria-label={`${project.title} source code`}
          >
            <Github className="w-[18px] h-[18px]" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-[hsl(var(--color-text-muted))] hover:text-clay transition-colors duration-300"
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink className="w-[18px] h-[18px]" />
            </a>
          )}
        </div>
      </div>

      <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="tech-pill">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section id="projects" className="py-20 md:py-28">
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
              Projects
            </h2>
          </div>
          <p className="text-[14px] font-serif italic text-taupe ml-9">
            Built outside work
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {featuredProjects.map((project, i) => (
            <FeaturedTile key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Smaller projects — compact list */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12"
        >
          <h3 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-2">
            Also built
          </h3>
          <ul className="border-t border-white/[0.06]">
            {otherProjects.map((project) => (
              <li key={project.title} className="border-b border-white/[0.06]">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 py-4"
                >
                  <span className="text-[15px] font-heading font-medium text-[hsl(var(--color-text))] group-hover:text-clay transition-colors md:w-40 shrink-0 inline-flex items-center gap-1">
                    {project.title}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                  <span className="text-[13px] text-[hsl(var(--color-text-secondary))] flex-1">
                    {project.description}
                  </span>
                  <span className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] shrink-0">
                    {project.tech}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-[12px] text-[hsl(var(--color-text-muted))] text-center mt-10">
            More on{' '}
            <a
              href="https://github.com/neel07sanghvi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-clay hover:text-clay-hover underline underline-offset-4 decoration-clay/30 transition-colors"
            >
              GitHub
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
