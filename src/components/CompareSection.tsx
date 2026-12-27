import { ArrowUpRight } from 'lucide-react';
import { COMPARISONS } from '../data/comparisons';
import './CompareSection.css';

interface CompareSectionProps {
  onOpenComparison: (slug: string) => void;
}

export function CompareSection({ onOpenComparison }: CompareSectionProps) {
  return (
    <section className="compare-section section-space" id="compare" aria-labelledby="compare-heading" tabIndex={-1}>
      <div className="page-shell">
        <div className="compare-intro">
          <p className="section-kicker">Side by side</p>
          <h2 className="section-title" id="compare-heading">What’s the price difference?</h2>
          <p className="section-intro">Compare RFE with Graco and Carlisle. See what each price includes and which parts cost extra.</p>
        </div>
        <div className="compare-grid">
          {COMPARISONS.map(item => (
            <a key={item.slug} className="compare-link" id={'compare-link-' + item.slug}
              href={'/compare/' + item.slug}
              onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
                event.preventDefault();
                onOpenComparison(item.slug);
              }}>
              <img src={item.rfe.image ?? '/assets/landing/heated-hose-diagram.svg'} loading="lazy" alt="" />
              <span>{item.title}</span>
              <ArrowUpRight aria-hidden="true" size={21} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
