import { useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { usePageMeta } from '@/hooks/use-page-meta';
import CaseStudyLinks from '@/components/case-study/CaseStudyLinks';
import { workData } from '@/data/work';
import { caseStudies } from '@/data/caseStudies';
import { workMeta } from '@/data/routeMeta';

/** Renders **bold** markers in highlight text */
const RichText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={i} className="font-medium text-[hsl(var(--color-text))]">
          {part.slice(2, -2)}
        </strong>
      ) : (
        part
      )
    )}
  </>
);

const WorkDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const work = slug ? workData[slug] : null;

  const meta = slug ? workMeta(slug) : null;
  usePageMeta(meta?.title ?? 'Page not found | Neel Sanghvi', meta?.description, meta?.image, meta?.imageAlt);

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
                key={highlight.text}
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
                <div>
                  <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                    <RichText text={highlight.text} />
                  </p>
                  {highlight.caseStudy && caseStudies[highlight.caseStudy] && (
                    <Link
                      to={`/work/instead/${highlight.caseStudy}`}
                      className="group inline-flex items-center gap-1.5 mt-2 font-mono text-[11px] text-clay hover:text-clay-hover transition-colors"
                    >
                      Case study: {caseStudies[highlight.caseStudy].title}
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  )}
                </div>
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
