import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { caseStudies, caseStudyOrder } from '@/data/caseStudies';
import PipelineDiagram from '@/components/case-study/PipelineDiagram';
import { diagrams } from '@/data/diagrams';
import { usePageMeta } from '@/hooks/use-page-meta';
import { caseStudyMeta } from '@/data/routeMeta';
import NotFound from './NotFound';

const Reveal = ({
  children,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  /** Render as a list item when used directly inside <ul>/<ol> */
  as?: 'div' | 'li';
}) => {
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </Tag>
  );
};

const Section = ({ number, title, children }: { number: string; title: string; children: ReactNode }) => (
  <section className="mt-20 md:mt-24">
    <Reveal>
      <div className="flex items-baseline gap-4 mb-8">
        <span className="section-number">{number}</span>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-[hsl(var(--color-text))] tracking-tight">
          {title}
        </h2>
      </div>
    </Reveal>
    {children}
  </section>
);

const bodyText = 'text-[15px] text-[hsl(var(--color-text-secondary))] leading-relaxed';
const labelText = 'font-mono text-[11px] text-clay tracking-[1.5px] uppercase';

const CaseStudy = () => {
  const { study } = useParams<{ study: string }>();
  const cs = study ? caseStudies[study] : undefined;

  const meta = study ? caseStudyMeta(study) : null;
  usePageMeta(meta?.title ?? 'Page not found | Neel Sanghvi', meta?.description, meta?.image, meta?.imageAlt);

  if (!cs) return <NotFound />;

  const otherSlug = caseStudyOrder.find((s) => s !== cs.slug);
  const other = otherSlug ? caseStudies[otherSlug] : undefined;
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <div className="min-h-screen">
      <div className="noise-overlay" />

      <article className="max-w-5xl mx-auto px-6 md:px-10 py-12">
        {/* Top nav */}
        <nav className="flex items-center justify-between mb-16 text-[13px]">
          <Link
            to="/work/instead"
            className="group inline-flex items-center gap-2 text-[hsl(var(--color-text-secondary))] hover:text-clay transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            {cs.company}
          </Link>
          <Link to="/" className="text-[hsl(var(--color-text-secondary))] hover:text-clay transition-colors">
            Home
          </Link>
        </nav>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className={`${labelText} mb-4`}>Case study · {cs.company}</p>
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-[hsl(var(--color-text))] tracking-tight leading-[1.05] mb-6">
            {cs.title}
          </h1>
          <p className="text-[17px] md:text-lg text-[hsl(var(--color-text-secondary))] leading-relaxed mb-10">
            {cs.tagline}
          </p>

          <dl className="grid sm:grid-cols-3 gap-6 pb-8 border-b border-white/[0.06]">
            <div>
              <dt className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wide mb-1">Role</dt>
              <dd className="text-[14px] text-[hsl(var(--color-text))]">{cs.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wide mb-1">Timeline</dt>
              <dd className="text-[14px] text-[hsl(var(--color-text))]">{cs.timeline}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wide mb-1">Stack</dt>
              <dd className="text-[14px] text-[hsl(var(--color-text))]">{cs.stack.join(', ')}</dd>
            </div>
          </dl>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
            {cs.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-wide mt-1">
                  {s.label}
                </dt>
                <dd className="text-2xl md:text-3xl font-heading font-bold text-[hsl(var(--color-text))] tracking-tight">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.header>

        {/* Problem */}
        <Section number={num()} title="The problem">
          <div className="max-w-3xl space-y-5">
            {cs.problem.paragraphs.map((p) => (
              <Reveal key={p.slice(0, 24)}>
                <p className={bodyText}>{p}</p>
              </Reveal>
            ))}
            {cs.problem.story && (
              <Reveal>
                <blockquote className="border-l-2 border-clay/60 pl-5 py-1 mt-8">
                  <p className={`${labelText} mb-2`}>{cs.problem.story.title}</p>
                  <p className="text-[15px] text-[hsl(var(--color-text))] leading-relaxed">{cs.problem.story.body}</p>
                </blockquote>
              </Reveal>
            )}
            {cs.problem.list && (
              <Reveal>
                <div className="rounded-xl border border-white/[0.06] bg-surface/50 p-6 mt-8">
                  <p className={`${labelText} mb-4`}>{cs.problem.list.title}</p>
                  <ul className="space-y-3">
                    {cs.problem.list.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                        <span aria-hidden="true" className="text-clay/80 shrink-0">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </Section>

        {/* What I built */}
        <Section number={num()} title="What I built">
          <Reveal className="max-w-3xl mb-10">
            <p className={bodyText}>{cs.built.intro}</p>
          </Reveal>
          <div className="space-y-6">
            {cs.built.diagrams.map((id) => (
              <Reveal key={id}>
                <PipelineDiagram diagram={diagrams[id]} />
              </Reveal>
            ))}
          </div>

          {cs.steps && (
            <div className="max-w-3xl mt-14">
              <Reveal>
                <h3 className={`${labelText} mb-6`}>{cs.steps.title}</h3>
              </Reveal>
              <ol className="space-y-5">
                {cs.steps.items.map((step, i) => (
                  <Reveal as="li" key={step.title} className="flex gap-4">
                      <span className="font-mono text-[12px] text-clay/80 pt-0.5 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                        <span className="text-[hsl(var(--color-text))] font-medium">{step.title}.</span> {step.body}
                      </p>
                  </Reveal>
                ))}
              </ol>
            </div>
          )}
        </Section>

        {/* Detail groups */}
        {cs.details.map((group) => (
          <Section key={group.title} number={num()} title={group.title}>
            <div className="grid md:grid-cols-2 gap-5">
              {group.cards.map((card) => (
                <Reveal key={card.title} className="rounded-xl border border-white/[0.06] bg-surface/50 p-6 md:[&:last-child:nth-child(odd)]:col-span-2">
                  <h3 className="font-heading text-[17px] font-semibold text-[hsl(var(--color-text))] mb-4">
                    {card.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {card.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                        <span aria-hidden="true" className="text-clay/70 shrink-0">·</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </Section>
        ))}

        {/* Decisions */}
        <Section number={num()} title="Key decisions">
          <div className="border-t border-white/[0.06]">
            {cs.decisions.map((d) => (
              <Reveal key={d.choice}>
                <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-3 md:gap-10 py-7 border-b border-white/[0.06]">
                  <div>
                    <p className="font-heading text-[17px] font-semibold text-[hsl(var(--color-text))] leading-snug mb-2">
                      {d.choice}
                    </p>
                    <p className="font-mono text-[11px] text-[hsl(var(--color-text-muted))]">
                      over: {d.over}
                    </p>
                  </div>
                  <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">{d.why}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Hard parts */}
        <Section number={num()} title="Hard parts">
          <Reveal className="rounded-xl border border-clay/25 bg-surface/60 p-6 md:p-8 mb-5">
            <p className={`${labelText} mb-3`}>The hardest problem</p>
            <h3 className="font-heading text-xl md:text-2xl font-semibold text-[hsl(var(--color-text))] mb-3">
              {cs.hardParts.lead.title}
            </h3>
            <p className={`${bodyText} max-w-3xl`}>{cs.hardParts.lead.body}</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5">
            {cs.hardParts.items.map((item) => (
              <Reveal key={item.title} className="rounded-xl border border-white/[0.06] bg-surface/50 p-6 md:[&:last-child:nth-child(odd)]:col-span-2">
                <h3 className="font-heading text-[16px] font-semibold text-[hsl(var(--color-text))] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Results */}
        <Section number={num()} title="Results">
          <ul className="max-w-3xl space-y-4">
            {cs.results.map((r) => (
              <Reveal as="li" key={r} className="flex gap-3 text-[15px] text-[hsl(var(--color-text))] leading-relaxed">
                  <span aria-hidden="true" className="text-clay shrink-0">✓</span>
                  {r}
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* Next */}
        <Section number={num()} title="What's next">
          <ul className="max-w-3xl space-y-3">
            {cs.next.map((item) => (
              <Reveal as="li" key={item} className="flex gap-3 text-[14px] text-[hsl(var(--color-text-secondary))] leading-relaxed">
                  <span aria-hidden="true" className="text-[hsl(var(--color-text-muted))] shrink-0">→</span>
                  {item}
              </Reveal>
            ))}
          </ul>
        </Section>

        {/* Footer nav */}
        <div className="hairline mt-24 mb-10" />
        {other && (
          <Link
            to={`/work/instead/${other.slug}`}
            className="group block rounded-xl border border-white/[0.06] bg-surface/50 hover:border-clay/30 p-6 md:p-8 transition-colors mb-10"
          >
            <p className="font-mono text-[11px] text-[hsl(var(--color-text-muted))] tracking-[1.5px] uppercase mb-2">
              Next case study
            </p>
            <p className="flex items-center gap-3 font-heading text-2xl md:text-3xl font-bold text-[hsl(var(--color-text))] group-hover:text-clay transition-colors">
              {other.title}
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </p>
            <p className="text-[14px] text-[hsl(var(--color-text-secondary))] mt-2 max-w-2xl">{other.tagline}</p>
          </Link>
        )}
        <div className="flex justify-between text-[13px]">
          <Link
            to="/work/instead"
            className="text-taupe hover:text-clay underline underline-offset-4 decoration-white/[0.1] transition-colors"
          >
            ← {cs.company}
          </Link>
          <Link
            to="/#experience"
            className="text-taupe hover:text-clay underline underline-offset-4 decoration-white/[0.1] transition-colors"
          >
            All experience
          </Link>
        </div>
      </article>
    </div>
  );
};

export default CaseStudy;
