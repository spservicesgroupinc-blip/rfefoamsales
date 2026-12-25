import { useState } from 'react';
import { ArrowUpRight, Expand, Plus } from 'lucide-react';
import { formatPrice } from '../data/comparisons';
import { EQUIPMENT_CATALOG, STARTER_HYDRAULIC_BUNDLE, type EquipmentCategory, type EquipmentItem } from '../data/equipment';
import { AnimatedMetric } from '../motion/AnimatedMetric';
import { MagneticButton, SelectionIndicator, TiltCard } from '../motion/PointerEffects';
import { filterEquipment } from '../utils/rfeLogic';
import { ResilientImage } from './ResilientImage';
import './EquipmentShowcase.css';

interface EquipmentShowcaseProps {
  onSelectForQuote: (item: EquipmentItem) => void;
  onRequestBundleQuote: (option: string) => void;
  onInspectSpecs: (item: EquipmentItem) => void;
  onInspectImage: (item: EquipmentItem) => void;
}

const FILTER_OPTIONS: { id: EquipmentCategory; label: string }[] = [
  { id: 'all', label: 'All equipment' },
  { id: 'proportioners', label: 'Proportioners' },
  { id: 'guns', label: 'Spray guns' },
  { id: 'pumps', label: 'Transfer pumps' },
  { id: 'hoses', label: 'Hoses' },
];

export function EquipmentShowcase({ onSelectForQuote, onRequestBundleQuote, onInspectSpecs, onInspectImage }: EquipmentShowcaseProps) {
  const [category, setCategory] = useState<EquipmentCategory>('all');
  const equipment = filterEquipment(EQUIPMENT_CATALOG, category);
  const bundle = STARTER_HYDRAULIC_BUNDLE;

  return (
    <section id="equipment" aria-labelledby="equipment-title" className="equipment-section section-space">
      <div className="page-shell">
        <div className="equipment-heading">
          <div>
            <p className="section-kicker">Equipment lineup</p>
            <h2 id="equipment-title" className="section-title">Match your rig to the work you bid.</h2>
          </div>
          <p className="section-intro">
            Start with your typical job. Compare machine output, pressure and hose capacity. Machines start with an application. Guns, pumps and hoses start with a written quote.
          </p>
        </div>

        <div className="equipment-filters" role="group" aria-label="Filter equipment">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={category === filter.id}
              aria-controls="equipment-products"
              onClick={() => setCategory(filter.id)}
            >
              {filter.label}
              {category === filter.id && <SelectionIndicator id="equipment-filter" className="equipment-filter-indicator" />}
            </button>
          ))}
        </div>

        <div
          id="equipment-products"
          className="equipment-grid"
          data-testid="equipment-grid"
          data-filtered={category !== 'all'}
        >
          {equipment.map((item) => (
            <TiltCard key={item.id} className="equipment-card" featured={item.featured}>
              <div className="equipment-visual" data-category={item.category}>
                <span className="equipment-model">{item.modelCode}</span>
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.name}
                  className="equipment-visual__image"
                  loading="lazy"
                />
                <button
                  type="button"
                  className="equipment-visual__open"
                  aria-label={`View larger image of ${item.name}`}
                  aria-haspopup="dialog"
                  onClick={() => onInspectImage(item)}
                >
                  <span className="equipment-zoom" aria-hidden="true"><Expand size={16} /></span>
                </button>
              </div>
              <div className="equipment-card__body">
                <p className="equipment-category">{item.categoryLabel}</p>
                <h3>{item.name}</h3>
                {item.directPrice !== undefined
                  ? <p className="equipment-direct-price">{formatPrice(item.directPrice)} <span>direct</span></p>
                  : <p className="equipment-quote-price">Priced by written quote</p>}
                <p className="equipment-summary">{item.summary}</p>
                <dl className="equipment-specs">
                  {item.specs.slice(0, 2).map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{item.featured ? <AnimatedMetric value={value} /> : value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="equipment-card__actions">
                  <MagneticButton
                    type="button"
                    className="button button--primary equipment-card__quote"
                    aria-label={item.category === 'proportioners' ? `Apply to purchase ${item.name}` : `Get a quote for ${item.name}`}
                    onClick={() => onSelectForQuote(item)}
                  >
                    {item.category === 'proportioners' ? 'Apply to purchase' : 'Get a quote'} <ArrowUpRight size={16} aria-hidden="true" />
                  </MagneticButton>
                  <button
                    type="button"
                    className="equipment-spec-link"
                    aria-label={`View specs for ${item.name}`}
                    aria-haspopup="dialog"
                    onClick={() => onInspectSpecs(item)}
                  >
                    View specs <Plus size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
        {(category === 'all' || category === 'proportioners') && (
          <article className="equipment-bundle" aria-labelledby="starter-bundle-title">
            <div>
              <h3 id="starter-bundle-title">{bundle.name}</h3>
              <p>RH500, one air-purge gun and {bundle.hoseLength} ft of heated hose. Installation quoted separately.</p>
            </div>
            <button className="button button--primary" type="button" onClick={() => onRequestBundleQuote(bundle.name)}>
              Apply for this setup <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </article>
        )}
      </div>
    </section>
  );
}
