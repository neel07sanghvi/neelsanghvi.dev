import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: '3+', label: 'Years building production systems' },
  { value: '500+', label: 'LeetCode problems solved' },
  { value: '9.11', label: 'CGPA — B.Tech, GTU' },
];

const focusAreas = [
  {
    label: 'LLM Evaluation',
    detail: 'Building deterministic eval pipelines that catch regressions before release',
    icon: '⎔',
  },
  {
    label: 'Retrieval Systems',
    detail: 'Hybrid BM25 + vector search with RRF re-ranking, sub-800ms p50',
    icon: '◇',
  },
  {
    label: 'Multi-Agent Orchestration',
    detail: 'Temporal-orchestrated systems processing 3M+ documents from 138 sources',
    icon: '△',
  },
  {
    label: 'Production Infrastructure',
    detail: 'Plan-tier quotas, scoped JWTs, audit trails, runtime kill switches',
    icon: '□',
  },
];

const achievements = [
  {
    title: '1st Place — ACM ICPC (University)',
    subtitle: 'Advanced to Regional Finals',
    url: null,
  },
  {
    title: 'Published: Why C++ for Competitive Programming',
    subtitle: 'GeeksforGeeks',
    url: 'https://www.geeksforgeeks.org/cpp/why-cpp-is-best-for-competitive-programming/',
  },
];

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

// True on devices with a real hover pointer (mouse/trackpad); false on touch screens
const useCanHover = () => {
  const query = '(hover: hover) and (pointer: fine)';
  const [canHover, setCanHover] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setCanHover(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return canHover;
};

const About = () => {
  const [hoveredArea, setHoveredArea] = useState<number | null>(null);
  // Touch devices can't hover, so show every detail there instead of hiding it
  const canHover = useCanHover();

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Section header */}
        <FadeIn>
          <div className="flex items-baseline gap-4 mb-12">
            <span className="section-number">01</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">
              About
            </h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
          {/* Bio */}
          <div className="space-y-5">
            <FadeIn delay={0.1}>
              <p className="text-[15px] md:text-base text-[hsl(var(--color-text-secondary))] leading-relaxed">
                I'm a{' '}
                <span className="text-[hsl(var(--color-text))] font-medium">Software Engineer</span>{' '}
                with 3+ years of experience building production AI infrastructure.
                I work across the stack — from multi-agent pipelines and RAG retrieval
                systems to distributed ingestion infrastructure and cloud-native backends.
              </p>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="text-[15px] md:text-base text-[hsl(var(--color-text-secondary))] leading-relaxed">
                Currently at{' '}
                <span className="text-clay font-medium">Instead</span>, building
                LLM evaluation platforms, Temporal-orchestrated data pipelines
                processing 3M+ documents, and hybrid search systems holding sub-800ms
                p50 latency.
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-[15px] md:text-base text-[hsl(var(--color-text-secondary))] leading-relaxed">
                B.Tech in Information Technology from Gujarat Technological University{' '}
                <span className="text-clay">(CGPA: 9.11)</span>. Secured 1st place
                in ACM ICPC at university level and advanced to Regional Finals.
              </p>
            </FadeIn>

            {/* Stats */}
            <FadeIn delay={0.25}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.06]">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-xl md:text-2xl font-heading font-bold text-[hsl(var(--color-text))] mb-0.5">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-mono text-[hsl(var(--color-text-muted))] leading-tight tracking-wide">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right side — What I Build (interactive) + Achievements */}
          <div className="space-y-8">
            {/* Focus Areas — interactive hover cards */}
            <FadeIn delay={0.15}>
              <h3 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-4">
                What I build
              </h3>
              <div className="space-y-2">
                {focusAreas.map((area, i) => (
                  <motion.div
                    key={area.label}
                    tabIndex={canHover ? 0 : undefined}
                    onMouseEnter={() => setHoveredArea(i)}
                    onMouseLeave={() => setHoveredArea(null)}
                    onFocus={() => setHoveredArea(i)}
                    onBlur={() => setHoveredArea(null)}
                    className="group relative p-4 outline-none focus-visible:border-clay/40 rounded-lg border border-white/[0.04] hover:border-clay/20 hover:bg-surface/80 transition-all duration-300 cursor-default"
                  >
                    <div className="flex items-start gap-3">
                      <span aria-hidden="true" className="text-clay/60 text-sm mt-0.5 font-mono group-hover:text-clay transition-colors">
                        {area.icon}
                      </span>
                      <div>
                        <p className="text-[14px] text-[hsl(var(--color-text))] font-medium group-hover:text-clay transition-colors">
                          {area.label}
                        </p>
                        <motion.p
                          initial={false}
                          animate={{
                            height: !canHover || hoveredArea === i ? 'auto' : 0,
                            opacity: !canHover || hoveredArea === i ? 1 : 0,
                          }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="text-[12px] text-[hsl(var(--color-text-muted))] leading-relaxed overflow-hidden"
                        >
                          <span className="block pt-1">{area.detail}</span>
                        </motion.p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>

            {/* Achievements */}
            <FadeIn delay={0.25}>
              <h3 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-3">
                Achievements
              </h3>
              <div className="space-y-2">
                {achievements.map((item) => {
                  const content = (
                    <>
                      <p className={`text-[13px] text-[hsl(var(--color-text))] font-medium ${item.url ? 'group-hover:text-clay transition-colors' : ''}`}>
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[hsl(var(--color-text-muted))] mt-0.5">
                        {item.subtitle}
                      </p>
                    </>
                  );
                  return item.url ? (
                    <a
                      key={item.title}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block p-3 rounded-lg border border-white/[0.04] hover:border-white/[0.1] hover:bg-surface/50 transition-all duration-300"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={item.title}
                      className="block p-3 rounded-lg border border-white/[0.04]"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
