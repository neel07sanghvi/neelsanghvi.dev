import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FlowDiagram from '@/components/case-study/FlowDiagram';
import { caseStudies, caseStudyOrder } from '@/data/caseStudies';
import { cardFlows } from '@/data/flows';

const CaseStudies = () => (
  <section id="case-studies" className="py-20 md:py-28">
    <div className="max-w-6xl mx-auto px-6 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10"
      >
        <div className="flex items-baseline gap-4 mb-3">
          <span className="section-number">01</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[hsl(var(--color-text))]">Case studies</h2>
        </div>
        <p className="text-[15px] md:text-base text-[hsl(var(--color-text-secondary))]">
          Two systems I designed and built end to end at Instead.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5">
        {caseStudyOrder.map((slug, i) => {
          const cs = caseStudies[slug];
          const flow = cardFlows[slug];
          return (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/work/instead/${slug}`}
                className="group flex flex-col h-full rounded-xl border border-white/[0.09] bg-surface overflow-hidden hover:border-clay/40 transition-colors duration-300"
              >
                <div className="px-3 py-6 sm:p-6 bg-[hsl(var(--color-bg))] border-b border-white/[0.09]">
                  <FlowDiagram layout={flow.layout} label={flow.label} />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="font-heading text-[22px] font-semibold tracking-tight text-[hsl(var(--color-text))] group-hover:text-clay transition-colors mb-2">
                    {cs.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[hsl(var(--color-text-secondary))] mb-4">{cs.pitch}</p>
                  <span className="mt-auto text-[15px] font-medium text-clay">
                    Read the 30-second version{' '}
                    <span aria-hidden="true" className="inline-block group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default CaseStudies;
