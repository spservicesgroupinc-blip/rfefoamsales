import { ArrowUpRight, Expand } from 'lucide-react';
import { COMPARISONS, formatPrice } from '../data/comparisons';
import './CompareSection.css';

interface CompareSectionProps {
  onOpenComparison: (slug: string) => void;
}

export function CompareSection({ onOpenComparison }: CompareSectionProps) {
  return (
    <section className="compare-section section-space" id="compare" aria-labelledby="compare-heading" tabIndex={-1}>
      <div className="page-shell">
        <h2 className="section-title" id="compare-heading">Compare prices with the big brands.</h2>
        <p className="section-intro">Compare upfront equipment prices.</p>

        <div className="compare-grid">
          {COMPARISONS.map((item) => (
            <article className="compare-tile" key={item.slug}>
              <h3>
                <button
                  type="button"
                  className="compare-tile-title"
                  onClick={() => onOpenComparison(item.slug)}
                >
                  {item.title}
                </button>
              </h3>
              <div className="compare-tile-costs">
                <div className="compare-tile-products">
                  <figure>
                    <button
                      type="button"
                      className="compare-tile-media"
                      aria-label={`Open the ${item.title} comparison`}
                      onClick={() => onOpenComparison(item.slug)}
                    >
                      {item.rfe.image ? (
                        <img src={item.rfe.image} alt={item.rfe.imageAlt ?? ''} loading="lazy" decoding="async" />
                      ) : (
                        <span className="compare-tile-model">{item.rfe.model}</span>
                      )}
                      <span className="compare-tile-zoom" aria-hidden="true"><Expand size={15} /></span>
                    </button>
                    <figcaption>
                      <span>RFE price</span>
                      <strong>{formatPrice(item.rfe.price)}</strong>
                      {item.priceBasis && <span>{item.priceBasis}</span>}
                    </figcaption>
                  </figure>
                  <figure>
                    <button
                      type="button"
                      className="compare-tile-media"
                      aria-label={`Open the ${item.title} comparison`}
                      onClick={() => onOpenComparison(item.slug)}
                    >
                      <img src={item.competitor.image} alt={item.competitor.imageAlt} loading="lazy" decoding="async" />
                      <span className="compare-tile-zoom" aria-hidden="true"><Expand size={15} /></span>
                    </button>
                    <figcaption>
                      <span>{item.competitor.brand} listed price</span>
                      <strong>{formatPrice(item.competitor.price)}</strong>
                      {item.priceBasis && <span>{item.priceBasis}</span>}
                    </figcaption>
                  </figure>
                </div>
                <p className="compare-tile-difference">
                  <span>Price difference</span>
                  <strong>{formatPrice(item.savings)} less with RFE</strong>
                </p>
              </div>
              <button
                className="button button--dark"
                id={`compare-link-${item.slug}`}
                type="button"
                aria-label={`Compare specs for ${item.title}`}
                onClick={() => onOpenComparison(item.slug)}
              >
                Compare specs <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
