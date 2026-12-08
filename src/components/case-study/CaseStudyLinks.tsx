import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies, caseStudyOrder } from '@/data/caseStudies';

/** Cards linking to each case study; used on the homepage and the Instead page. */
const CaseStudyLinks = ({ heading = 'Case studies' }: { heading?: string }) => (
  <div>
    <h3 className="font-mono text-[11px] text-clay tracking-[1.5px] uppercase mb-4">{heading}</h3>
    <div className="grid md:grid-cols-2 gap-4">
      {caseStudyOrder.map((slug) => {
        const cs = caseStudies[slug];
        return (
          <Link
            key={slug}
            to={`/work/instead/${slug}`}
            className="group block rounded-xl border border-white/[0.06] bg-surface/50 hover:border-clay/30 hover:bg-surface p-5 transition-all duration-300"
          >
            <p className="flex items-center justify-between gap-3 font-heading text-[17px] font-semibold text-[hsl(var(--color-text))] group-hover:text-clay transition-colors mb-2">
              {cs.title}
              <ArrowUpRight className="w-4 h-4 shrink-0 text-[hsl(var(--color-text-muted))] group-hover:text-clay transition-colors" />
            </p>
            <p className="text-[13px] text-[hsl(var(--color-text-secondary))] leading-relaxed mb-3">{cs.tagline}</p>
            <p className="font-mono text-[11px] text-[hsl(var(--color-text-muted))]">
              {cs.stats
                .slice(0, 3)
                .map((s) => `${s.value} ${s.label}`)
                .join(' · ')}
            </p>
          </Link>
        );
      })}
    </div>
  </div>
);

export default CaseStudyLinks;
