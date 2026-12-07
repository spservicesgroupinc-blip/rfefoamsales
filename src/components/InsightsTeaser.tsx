import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView } from 'motion/react';
import { CARTRIDGE_ARTICLE_PATH, CARTRIDGE_ARTICLE_TITLE, DEFAULT_CARTRIDGES, DEFAULT_WEAR_PARTS } from '../data/gunCost';
import { RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { calculateGunCosts, formatDollars } from '../utils/gunCost';
import './Insights.css';

const defaultCosts = calculateGunCosts('pc', DEFAULT_CARTRIDGES, 1, DEFAULT_WEAR_PARTS);
const rfePrice = formatDollars(RFE_SPRAY_GUN_PRICE);

export function InsightsTeaser({ homepage = false }: { homepage?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return (
    <section ref={ref} className="insights-teaser" data-revealed={inView} aria-labelledby="insights-teaser-title">
      <div className="page-shell insights-teaser-inner">
        <p className="section-kicker">{homepage ? 'From RFE Insights' : 'Equipment costs'}</p>
        <div>
          <h2 id="insights-teaser-title">{homepage ? `What it costs to run a ${rfePrice} spray gun` : CARTRIDGE_ARTICLE_TITLE}</h2>
          <p>An RFE gun starts at {rfePrice} and comes to {formatDollars(defaultCosts.rfe.threeYears)} over three years in our model. At 12 paid cartridge replacements a year, the Fusion PC reaches {formatDollars(defaultCosts.graco.threeYears)}. Run the numbers for your own rigs.</p>
        </div>
        <a className="insights-link" href={CARTRIDGE_ARTICLE_PATH}>Read the breakdown <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
