import { ArrowRight } from 'lucide-react';
import { CARTRIDGE_ARTICLE_PATH } from '../data/gunCost';
import { formatPrice } from '../data/comparisons';
import { RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import './Insights.css';

export function InsightsTeaser() {
  return (
    <section className="insights-teaser" aria-labelledby="insights-teaser-title">
      <div className="page-shell insights-contact">
        <div>
          <span className="insights-label">From RFE Insights</span>
          <h2 id="insights-teaser-title">Ask what the gun costs. Then ask what it costs to keep.</h2>
          <p>On the RFE gun, you replace the seal that wore out. There’s no sealed cartridge to buy. Compare cartridge prices with the {formatPrice(RFE_SPRAY_GUN_PRICE)} RFE air-purge gun. Use your own parts and labor costs to see where the numbers land.</p>
        </div>
        <a className="insights-link" href={CARTRIDGE_ARTICLE_PATH}>Read the comparison <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
