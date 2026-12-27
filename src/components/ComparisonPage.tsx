import { ArrowLeft, ArrowUpRight, BadgeCheck, Phone } from 'lucide-react';
import { useEffect } from 'react';
import type { Comparison, ComparisonSpec } from '../data/comparisons';
import { formatPrice } from '../data/comparisons';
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

function SpecTable({ specs, caption, competitor }: { specs: ComparisonSpec[]; caption: string; competitor: string }) {
  return (
    <div className="compare-table-wrap">
      <table className="compare-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Specification</span></th>
            <th scope="col">RFE</th>
            <th scope="col">{competitor}</th>
          </tr>
        </thead>
        <tbody>
          {specs.map(spec => (
            <tr key={spec.label}>
              <th scope="row">{spec.label}</th>
              <td className={spec.rfeWins ? 'compare-win' : undefined}>{spec.rfe}</td>
              <td>{spec.competitor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ComparisonPage({ comparison, onNavigateHome, onRequestQuote, onInspectImage }: ComparisonPageProps) {
  const { rfe, competitor } = comparison;
  const product = EQUIPMENT_CATALOG.find(item => item.id === comparison.equipmentId)!;
  const applies = product.category === 'proportioners';
  const keySpecs = comparison.specs.filter(spec => comparison.keySpecs.includes(spec.label));
  const otherSpecs = comparison.specs.filter(spec => !keySpecs.includes(spec) && !spec.label.startsWith('Price'));
  const sides = [
    { name: 'RFE', title: rfe.name, image: rfe.image ?? product.image, alt: rfe.imageAlt ?? product.imageAlt,
      price: rfe.price == null ? 'Written quote' : formatPrice(rfe.price) },
    { name: competitor.brand, title: competitor.name, image: competitor.image, alt: competitor.imageAlt,
      price: formatPrice(competitor.price) },
  ];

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
            <button className="compare-back" type="button" onClick={onNavigateHome}>
              <ArrowLeft size={16} aria-hidden="true" /> All comparisons
            </button>
            <h1 className="compare-title" id="comparison-title" tabIndex={-1}>{comparison.title}</h1>
            <div className="compare-sides">
              {sides.map(side => (
                <figure key={side.name} className="compare-side">
                  <button type="button" aria-label={`View larger image of ${side.title}`} aria-haspopup="dialog"
                    onClick={() => onInspectImage({ src: side.image, alt: side.alt, title: side.title, eyebrow: side.name })}>
                    <img src={side.image} alt={side.alt} decoding="async" />
                  </button>
                  <figcaption>
                    <span>{side.name}</span>
                    <strong>{side.price}</strong>
                    {comparison.priceBasis && <span>{comparison.priceBasis}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
            {comparison.savings != null && (
              <p className="compare-savings"><strong>{formatPrice(comparison.savings)} less</strong> with RFE</p>
            )}
            <p className="compare-source">
              {comparison.priceNote} <a href={competitor.sourceUrl} target="_blank" rel="noreferrer">{competitor.brand} list price at Christian Fabrication</a> on Dec 7, 2026, before tax, freight and options.
            </p>
            <button className="button button--primary" type="button" onClick={() => onRequestQuote(product.quoteOption)}>
              {applies ? 'Apply to purchase' : 'Get a written quote'} <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section className="compare-body" aria-label="Key differences">
          <div className="page-shell">
            <ul className="compare-points">
              {comparison.rfeAdvantages.map(point => (
                <li key={point}><BadgeCheck size={20} aria-hidden="true" /> {point}</li>
              ))}
            </ul>
            <SpecTable specs={keySpecs} competitor={competitor.brand} caption={`Key specifications of ${rfe.name} and ${competitor.name}`} />
            <details className="compare-details">
              <summary>See full details</summary>
              {otherSpecs.length > 0 && <SpecTable specs={otherSpecs} competitor={competitor.brand} caption={`More specifications of ${rfe.name} and ${competitor.name}`} />}
              <h2>About the {competitor.brand} listing</h2>
              <ul>
                <li>{competitor.name}, SKU {competitor.model}</li>
                {comparison.competitorNotes.map(note => <li key={note}>{note}</li>)}
                <li>Price and specifications from Christian Fabrication. Dealer pricing changes over time.</li>
              </ul>
            </details>
            <a className="button button--outline" href="tel:3174266473"><Phone size={17} aria-hidden="true" /> Questions? Call the shop</a>
          </div>
        </section>
      </main>
    </div>
  );
}
