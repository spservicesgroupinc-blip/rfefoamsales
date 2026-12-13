import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useInView } from 'motion/react';
import { CARTRIDGE_ARTICLE_TITLE, CARTRIDGE_GUNS, INSIGHTS_PATH } from '../data/gunCost';
import { EQUIPMENT_CATALOG, RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { formatCents, formatDollars } from '../utils/gunCost';
import { GunCostCalculator } from './GunCostCalculator';
import { InsightsTeaser } from './InsightsTeaser';

const articleDeck = 'Compare cartridge costs and individual wear parts over three years';
const rfeGun = EQUIPMENT_CATALOG.find((item) => item.id === 'air-purge-gun')!;
const dealerGunPrices = 'https://www.idi-insulation.com/all-categories/spray-foam-parts-and-equipment/spray-foam-guns/guns.html';
const pcParts = 'https://www.foampak.net/spray-application-products/25p589.html';
const fxParts = 'https://sprayfoamsys.com/product-category/spray-guns/spray-guns-graco-equipment/';
const fxManual = 'https://www.idi-insulation.com/media/pdfresources/Graco_FXGun_Manual.pdf';
const rfePrice = formatDollars(RFE_SPRAY_GUN_PRICE);
const pcSingleCartridge = CARTRIDGE_GUNS.pc.packs[0];
const fxFivePack = CARTRIDGE_GUNS.fx.packs[2];
const fusionFx = CARTRIDGE_GUNS.fx.price;

function GunCostTable() {
  return (
    <section className="insights-block" aria-labelledby="gun-cost-breakdown">
      <h2 id="gun-cost-breakdown">The real cost breakdown</h2>
      <p>The original Fusion AP has <a href="https://www.graco.com/content/dam/graco/tech_documents/manuals/309/309550/309550EN.pdf#page=38">replaceable side seals and O-rings</a>. The sealed fluid cartridges in this comparison are for the Fusion PC and Fusion FX.</p>
      <table className="insights-table gun-prices">
        <caption className="sr-only">Spray foam gun purchase prices and replacement parts</caption>
        <thead><tr><th scope="col">Spray gun</th><th scope="col">Upfront</th><th scope="col">Wear parts and consumables</th></tr></thead>
        <tbody>
          <tr>
            <th scope="row">Graco Fusion AP <small>246102</small></th>
            <td>~$3,680</td>
            <td>Individual wear parts in its original air-purge configuration.</td>
          </tr>
          {(['pc', 'fx'] as const).map((id) => {
            const model = CARTRIDGE_GUNS[id];
            return (
              <tr key={id}>
                <th scope="row">{model.name} <small>{model.sku}</small></th>
                <td>~{formatDollars(model.price)}</td>
                <td>
                  <p>Sealed {id === 'pc' ? 'ProConnect' : 'FX fluid'} cartridges</p>
                  <ul className="gun-packs">
                    {model.packs.map(({ sku, quantity, price }) => (
                      <li key={sku}>{quantity === 1 ? 'Single' : `${quantity}-pack`} <span>({sku})</span> {formatCents(price)}{quantity === 5 && ` · ${formatCents(price / quantity)}/ea`}</li>
                    ))}
                  </ul>
                  {id === 'pc'
                    ? <p>Mix chambers run about <a href="https://www.spraypolyparts.com/brands/GRACO.html?page=66">$295</a>.</p>
                    : <p><a href="https://www.foampak.net/spray-application-products/256385.html">ClearShot liquid</a> is $294 per 25-pack in ClearShot mode. <a href="https://www.spraypolyparts.com/graco-fusion-fx-shutdown-grease-cartridge-2006355/">Shutdown grease</a> is $21.50 per cartridge.</p>}
                </td>
              </tr>
            );
          })}
          <tr>
            <th scope="row">RFE Spray Foam Gun <small>{rfeGun.modelCode}</small></th>
            <td>{formatCents(RFE_SPRAY_GUN_PRICE)}</td>
            <td>Zero sealed throwaway cartridges. Replace individual wear seals and O-rings. Budget about $400 per gun per year as a conservative, <a href="#calculator">editable estimate</a> based on spray volume.</td>
          </tr>
        </tbody>
      </table>
      <p className="insights-note" id="gun-price-sources">Published web list prices captured Dec 7, 2026. Excludes tax, freight and options. See <a href={dealerGunPrices}>IDI gun listings</a>, <a href={pcParts}>Foampak PC cartridge prices</a>, and <a href={fxParts}>Spray Foam Systems FX cartridge prices</a>.</p>
    </section>
  );
}

export default function InsightsPage({ article }: { article: boolean }) {
  const callouts = useRef<HTMLDivElement>(null);
  const calloutsVisible = useInView(callouts, { once: true, amount: 0.15 });
  useEffect(() => {
    const previous = document.title;
    document.title = article ? `${CARTRIDGE_ARTICLE_TITLE} | RFE Insights` : 'Insights | RFE Foam Equipment';
    return () => { document.title = previous; };
  }, [article]);

  useLayoutEffect(() => {
    if (article && window.location.hash === '#calculator' && window.scrollY === 0) {
      document.getElementById('calculator')?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [article]);

  if (!article) return (
    <div className="insights">
      <div className="page-shell insights-measure insights-heading">
        <p className="section-kicker">RFE Insights</p>
        <h1>What it costs to run your rig</h1>
        <p className="insights-deck">A worn seal or a replacement cartridge comes out of your job budget. Use your own numbers to compare equipment costs before you buy.</p>
      </div>
      <InsightsTeaser />
    </div>
  );

  return (
    <article className="insights">
      <header className="page-shell insights-measure insights-heading">
        <a className="insights-link" href={INSIGHTS_PATH}>All insights</a>
        <h1>{CARTRIDGE_ARTICLE_TITLE}</h1>
        <p className="insights-deck">{articleDeck}.</p>
        <a className="insights-link" href="#calculator">Jump to the cost calculator <ArrowRight size={18} aria-hidden="true" /></a>
      </header>
      <div className="page-shell insights-measure">
        <section className="insights-block" aria-labelledby="gun-cost-lead">
          <h2 id="gun-cost-lead">What are you replacing when a seal wears out?</h2>
          <p>A cartridge swap gets a crew back to spraying fast. The trade-off comes when a worn internal seal means buying the entire factory-assembled fluid cartridge again. <a href="https://www.youtube.com/watch?v=eh7izgKo7dw">Graco says the Fusion PC’s ProConnect cartridge cannot be rebuilt</a>. The <a href={fxManual}>Fusion FX manual</a> shows cleaning and testing the assembly, then replacing it when it fails the restriction test. Both guns still have separately serviceable parts outside the cartridge internals.</p>
          <p>The {rfePrice} RFE air-purge spray foam gun opens for field service, so crews can replace individual wear seals and O-rings and put the same gun back to work.</p>
        </section>
        <GunCostTable />
        <div className="insights-callouts" ref={callouts} data-revealed={calloutsVisible}>
          <section aria-labelledby="five-cartridges">
            <h2 id="five-cartridges">Five cartridges cost more than a new RFE gun</h2>
            <p>Five Fusion PC cartridges bought individually cost {formatCents(5 * pcSingleCartridge.price)}. A five-pack of Fusion FX cartridges costs {formatDollars(fxFivePack.price)}. An RFE gun costs {rfePrice}.</p>
          </section>
          <section aria-labelledby="four-rfe-guns">
            <h2 id="four-rfe-guns">Four RFE guns for less than one Fusion FX</h2>
            <p>Four RFE guns cost {formatDollars(4 * RFE_SPRAY_GUN_PRICE)}, leaving {formatDollars(fusionFx - 4 * RFE_SPRAY_GUN_PRICE)} from the price of one {formatDollars(fusionFx)} Fusion FX. That gives a two-rig crew one spare per rig.</p>
          </section>
        </div>
        <GunCostCalculator />
        <section className="insights-block insights-close" aria-labelledby="field-service">
          <div>
            <h2 id="field-service">Why easy-to-work-on wins in the field</h2>
            <p>Keep the wear parts your crew can replace on the truck. With accessible side seals and replaceable O-rings, a worn part doesn’t have to mean waiting on a $235–$275 sealed assembly. When you need help matching a part or sorting out a repair, you can talk to the technicians at our family-owned shop.</p>
            <div className="insights-actions">
              <a className="button button--primary" href={`/equipment?equipment=${rfeGun.id}#quote-form`}>Get a quote for the {rfePrice} RFE gun</a>
              <a className="insights-link" href="/equipment#quote-form">Talk to the Shop <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <img src={rfeGun.image} alt={rfeGun.imageAlt} loading="lazy" decoding="async" />
        </section>
      </div>
    </article>
  );
}
