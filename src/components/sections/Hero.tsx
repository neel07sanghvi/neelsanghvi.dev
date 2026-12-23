import { motion } from 'framer-motion';
import PipelineDemo from '@/components/sections/PipelineDemo';
import { RESUME_LINK } from '@/lib/constants';

// Headline results from current work — shown above the fold
const proofPoints = [
  { value: '3M+', label: 'documents indexed' },
  { value: '138', label: 'government sources' },
  { value: '<800ms', label: 'typical search time' },
  { value: '95%', label: 'field-level accuracy' },
];

const Hero = () => {
  return (
    <section className="relative pb-4">
      <div className="max-w-6xl mx-auto px-6 md:px-10 w-full pt-28 md:pt-32">
        <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-12 items-center">
          {/* Left — text content */}
          <div>
            {/* Status line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex items-center gap-2 text-[14px] text-[hsl(var(--color-text-secondary))] mb-6"
            >
              <span className="w-[6px] h-[6px] rounded-full bg-online inline-block" />
              Currently at Instead
            </motion.div>

            {/* Name */}
            <h1 className="text-[clamp(3rem,6.4vw,4.75rem)] font-heading font-bold text-[hsl(var(--color-text))] leading-[0.95] tracking-tight mb-6">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  Neel
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.15em]">
                <motion.span
                  className="block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.17, ease: [0.16, 1, 0.3, 1] }}
                >
                  Sanghvi
                </motion.span>
              </span>
            </h1>

            {/* Title — serif/sans mix */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl mb-6"
            >
              <span className="font-serif italic text-clay">AI Systems</span>
              <span className="font-heading font-medium text-[hsl(var(--color-text))]">{' '}Engineer</span>
            </motion.div>

            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="accent-line origin-left mb-6"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-base md:text-[17px] text-[hsl(var(--color-text-secondary))] leading-relaxed max-w-md mb-8"
            >
              I build the systems that make AI reliable in production: evals, retrieval
              and agents.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex gap-3"
            >
              <a
                href="#case-studies"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-clay text-[hsl(var(--color-bg))] text-[15px] font-medium hover:bg-clay-hover transition-all duration-300"
              >
                See case studies
              </a>
              <a
                href={RESUME_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/[0.12] text-[hsl(var(--color-text))] text-[15px] font-medium hover:border-white/[0.25] hover:bg-white/[0.03] transition-all duration-300"
              >
                Resume
              </a>
            </motion.div>
          </div>

          {/* Right — scripted replay of the retrieval pipeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <PipelineDemo />
          </motion.div>
        </div>

        {/* Proof points */}
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 md:mt-16 py-6 border-y border-white/[0.09]"
        >
          {proofPoints.map((point) => (
            <div key={point.label} className="flex flex-col-reverse">
              <dt className="text-[14px] text-[hsl(var(--color-text-secondary))] mt-1">{point.label}</dt>
              <dd className="text-[26px] md:text-3xl font-heading font-bold text-[hsl(var(--color-text))] tracking-tight">
                {point.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
