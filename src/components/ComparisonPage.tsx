import { ArrowDown, ArrowLeft, ArrowUpRight, BadgeCheck, Expand, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import type { Comparison } from '../data/comparisons';
import { formatPrice, percentBelow } from '../data/comparisons';
import { EQUIPMENT_CATALOG } from '../data/equipment';
import { Header } from './Header';
import type { LightboxImage } from './ImageLightbox';
import './ComparisonPage.css';

interface ComparisonPageProps {
  comparison: Comparison;
  onNavigateHome: () => void;
  onRequestQuote: (option: string) => void;
  onInspectImage: (image: LightboxImage) => void;
}

export function ComparisonPage({ comparison, onNavigateHome, onRequestQuote, onInspectImage }: ComparisonPageProps) {
  const { rfe, competitor, additionalBenchmark } = comparison;
  const product = EQUIPMENT_CATALOG.find(item => item.id === comparison.equipmentId)!;
  const applies = product.category === 'proportioners';
  const rfeImage = rfe.image ?? product.image;
  const rfePrice = rfe.price == null ? 'Written quote' : formatPrice(rfe.price);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${comparison.title} | RFE Foam Equipment`;
    return () => {
      document.title = previousTitle;
    };
  }, [comparison.title]);

  return (
    <div className="compare-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header page="comparison" equipmentId={product.id} />
      <main id="main-content" tabIndex={-1}>
        <section className="compare-hero">
          <div className="page-shell">
            <div className="compare-hero-actions">
              <button className="button button--outline" type="button" onClick={onNavigateHome}>
                <ArrowLeft size={16} aria-hidden="true" /> All comparisons
              </button>
              <a className="button button--outline" href="#comparison-specs">
                Jump to specs <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="section-kicker">{comparison.category} comparison</p>
            <h1 className="compare-title" id="comparison-title" tabIndex={-1}>{comparison.title}</h1>
            <p className="compare-headline">{comparison.headline}</p>
            <div className="compare-savings" role="group" aria-label="Upfront equipment prices">
              <div>
                <span>RFE price</span>
                <strong>{rfePrice}</strong>
                {comparison.priceBasis && <span>{comparison.priceBasis}</span>}
              </div>
              <div>
                <span>{competitor.brand} listed price</span>
                <strong>{formatPrice(competitor.price)}</strong>
                {comparison.priceBasis && <span>{comparison.priceBasis}</span>}
              </div>
              {comparison.savings != null && <div className="compare-savings-callout">
                <span>Price difference</span>
                <strong>{formatPrice(comparison.savings)}</strong>
                <em>{comparison.savingsPercent}% less with RFE</em>
              </div>}
            </div>
            <p className="compare-source"><a href={competitor.sourceUrl} target="_blank" rel="noreferrer">Christian Fabrication listing</a> · Published web list prices captured Dec 7, 2026. Excludes tax, freight and options.</p>
            <p className="compare-summary">{comparison.summary}</p>
          </div>
        </section>

        <section className="compare-machines" aria-label="Equipment side by side">
          <div className="page-shell compare-machines-grid">
            <article className="compare-card compare-card--rfe">
              <p className="compare-card-tag">RFE Foam Equipment</p>
              {rfeImage && (
                <button
                  type="button"
                  className="compare-card-image compare-card-image-button"
                  aria-label={`View larger image of ${rfe.name}`}
                  aria-haspopup="dialog"
                  onClick={() => onInspectImage({
                    src: rfeImage,
                    alt: rfe.imageAlt ?? product.imageAlt,
                    title: rfe.name,
                    eyebrow: 'RFE Foam Equipment',
                  })}
                >
                  <img src={rfeImage} alt={rfe.imageAlt ?? product.imageAlt} loading="lazy" decoding="async" />
                  <span className="compare-card-zoom" aria-hidden="true"><Expand size={17} /></span>
                </button>
              )}
              <h2>{rfe.name}</h2>
              <p className="compare-card-model">Model {rfe.model}</p>
              <p className="compare-card-price">{rfePrice}{comparison.priceBasis && <span> {comparison.priceBasis}</span>}</p>
              <button
                className="button button--primary"
                type="button"
                onClick={() => onRequestQuote(product.quoteOption)}
              >
                {applies ? 'Apply to purchase' : 'Get a written quote'} <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </article>

            <article className="compare-card">
              <p className="compare-card-tag">{competitor.brand}</p>
              <button
                type="button"
                className="compare-card-image compare-card-image-button"
                aria-label={`View larger image of ${competitor.name}`}
                aria-haspopup="dialog"
                onClick={() => onInspectImage({
                  src: competitor.image,
                  alt: competitor.imageAlt,
                  title: competitor.name,
                  eyebrow: competitor.brand,
                })}
              >
                <img src={competitor.image} alt={competitor.imageAlt} loading="lazy" decoding="async" />
                <span className="compare-card-zoom" aria-hidden="true"><Expand size={17} /></span>
              </button>
              <h2>{competitor.name}</h2>
              <p className="compare-card-model">SKU {competitor.model}</p>
              <p className="compare-card-price">{formatPrice(competitor.price)}{comparison.priceBasis && <span> {comparison.priceBasis}</span>}</p>
              <a className="button button--outline" href={competitor.sourceUrl} target="_blank" rel="noreferrer">
                See listed price <ExternalLink size={15} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        <section className="compare-specs" aria-labelledby="comparison-specs">
          <div className="page-shell">
            <h2 className="compare-section-title" id="comparison-specs" tabIndex={-1}>Spec for spec</h2>
            <div className="compare-table-wrap">
              <table className="compare-table">
                <caption className="sr-only">
                  Specification comparison of {rfe.name} and {competitor.name}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Specification</th>
                    <th scope="col">{rfe.name}</th>
                    <th scope="col">{competitor.brand}</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.specs.map((spec) => (
                    <tr key={spec.label}>
                      <th scope="row">{spec.label}</th>
                      <td className={spec.rfeWins ? 'compare-win' : undefined}>{spec.rfe}</td>
                      <td>{spec.competitor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="compare-why">
          <div className="page-shell compare-why-grid">
            <div>
              <h2 className="compare-section-title">What you get with RFE</h2>
              <ul className="compare-points">
                {comparison.rfeAdvantages.map((point) => (
                  <li key={point}>
                    <BadgeCheck size={20} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className="compare-notes">
              <h2>About the {competitor.brand} listing</h2>
              <ul>
                {comparison.competitorNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="compare-disclaimer">
                The {competitor.brand} price and specifications come from the Christian Fabrication listing.
                Dealer pricing changes over time.
              </p>
              {additionalBenchmark && rfe.price != null && (
                <p className="compare-benchmark">
                  RFE is {percentBelow(rfe.price, additionalBenchmark.price)}% ({formatPrice(additionalBenchmark.price - rfe.price)}) below the{' '}
                  <a href={additionalBenchmark.sourceUrl} target="_blank" rel="noreferrer">{additionalBenchmark.name} listing</a>
                  {' '}at {additionalBenchmark.startsAt ? 'a starting price of ' : ''}{formatPrice(additionalBenchmark.price)}.
                </p>
              )}
            </aside>
          </div>
        </section>

        <section className="compare-cta">
          <div className="page-shell">
            <h2>{applies ? 'Apply for your setup.' : 'Get a written quote for your setup.'}</h2>
            <p>Tell us what’s on your rig and what your next job calls for. We’ll help you work out what you need to buy.</p>
            <button className="button button--primary" type="button" onClick={() => onRequestQuote(product.quoteOption)}>
              {applies ? 'Apply to purchase' : 'Get a written quote'} <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
