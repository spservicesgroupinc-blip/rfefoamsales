import { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CARTRIDGE_ARTICLE_PATH, CARTRIDGE_ARTICLE_TITLE, CARTRIDGE_GUNS, INSIGHTS_PATH, PROBLER_P2 } from '../data/gunCost';
import { EQUIPMENT_CATALOG, RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { formatPrice } from '../data/comparisons';
import { GunCostCalculator } from './GunCostCalculator';
import './Insights.css';

const gun = EQUIPMENT_CATALOG.find(item => item.id === 'air-purge-gun')!;
const quote = `/equipment?equipment=${gun.id}#quote-form`;
const pcPack = CARTRIDGE_GUNS.pc.fivePack;
const fxPack = CARTRIDGE_GUNS.fx.fivePack;
const price = formatPrice(RFE_SPRAY_GUN_PRICE);

const FTC_NOTICE = 'https://www.govinfo.gov/content/pkg/FR-2013-04-24/pdf/2013-09673.pdf';

function GunStory() {
  return (
    <>
      <section className="insights-split gun-comparison" aria-labelledby="gun-simple">
        <div>
          <h2 id="gun-simple">Built the simple way.</h2>
          <p>A seal wears out. You change the seal. Then you get back to work.</p>
        </div>
        <ul className="gun-simple-list">
          <li><strong>Side blocks</strong> bolt on and come off.</li>
          <li><strong>Screens</strong> come out from the back.</li>
          <li><strong>Seals</strong> get replaced one at a time.</li>
        </ul>
      </section>
      <section className="insights-split gun-comparison" aria-labelledby="gun-history">
        <div>
          <h2 id="gun-history">What happened to the simple gun?</h2>
          <p>A company called GlasCraft made one called the Probler. Then the biggest name in the business bought GlasCraft.</p>
        </div>
        <div>
          <ol className="gun-timeline">
            <li><strong>2005</strong><span>Graco buys Gusmer, a major rival.</span></li>
            <li><strong>2008</strong><span>Graco buys GlasCraft. The FTC put its share of the North American market above 90%.</span></li>
            <li><strong>2013</strong><span>The FTC alleges higher prices and fewer choices. Graco settles.</span></li>
          </ol>
          <p className="insights-note">Source: <a href={FTC_NOTICE}>FTC notice, April 24, 2013</a>. Market means fast-set spray equipment.</p>
        </div>
      </section>
      <section className="insights-split gun-comparison" aria-labelledby="gun-price-title">
        <div>
          <h2 id="gun-price-title">So we brought the simple gun back.</h2>
          <p>Same idea: bolt-on side blocks and parts you can replace. Sold by a small, family-owned shop.</p>
        </div>
        <div className="gun-receipt">
          <dl>
            <div><dt>Graco Probler P2</dt><dd>{formatPrice(PROBLER_P2.price)}</dd></div>
            <div className="gun-highlight"><dt>RFE gun, rebuild parts included</dt><dd>{price}</dd></div>
          </dl>
          <p className="insights-note">
            Graco price from <a href={PROBLER_P2.source}>Foampak</a>, Dec 26, 2026, before tax and freight. These are different guns. What comes in the box varies.
          </p>
        </div>
      </section>
    </>
  );
}

function CartridgeComparison() {
  return (
    <>
      <section className="insights-split gun-comparison" id="gun-cost-breakdown" aria-labelledby="gun-cost-lead">
        <div>
          <h2 id="gun-cost-lead">One box of cartridges can cost about as much as a new RFE gun.</h2>
          <p>Cartridge swaps are quick, so count your crew’s time, too.</p>
        </div>
        <div className="gun-receipt">
          <h3>What the money buys</h3>
          <dl>
            <div><dt>Fusion PC · 5 cartridges</dt><dd>{formatPrice(pcPack.price)}</dd></div>
            <div className="gun-highlight"><dt>RFE · 1 complete gun</dt><dd>{price}</dd></div>
            <div><dt>Fusion FX · 5 cartridges</dt><dd>{formatPrice(fxPack.price)}</dd></div>
          </dl>
          <p className="insights-note" id="gun-price-sources">
            Web list prices from <a href={pcPack.source}>Foampak</a> and <a href={fxPack.source}>Spray Foam Systems</a>, Dec 13, 2026, before tax and freight. These are different products and wear at different rates.
          </p>
        </div>
      </section>
      <details className="gun-explainer">
        <summary>Which guns use cartridges? What else can be serviced?</summary>
        <p>The <a href="https://www.graco.com/us/en/contractor/product/19y300-fusion-pc.html">Fusion PC</a> combines several fluid-section parts in one cartridge. The <a href="https://www.graco.com/content/dam/graco/tech_documents/manuals/3A9/3A9329/3A9329EN.pdf#page=32">Fusion FX manual</a> describes inspection, cleaning and testing before replacement. Both models have separately serviceable parts. The original <a href="https://www.graco.com/content/dam/graco/tech_documents/manuals/309/309550/309550EN.pdf#page=25">Fusion AP</a> uses individual side seals. Check your model and any retrofits before comparing receipts.</p>
        <p>RFE’s split side blocks, rear-access screens and replaceable orifice inserts let you stock individual components. For a parts list or help matching wear items, <a href="tel:3174266473">call the shop</a>.</p>
        <p>RFE is not affiliated with Graco or GlasCraft. Graco, GlasCraft, Probler and Fusion are their owners’ trademarks. We don’t claim parts swap between brands.</p>
      </details>
    </>
  );
}

export default function InsightsPage({ article }: { article: boolean }) {
  const title = article ? CARTRIDGE_ARTICLE_TITLE : 'Built to be repaired. Priced to be owned.';
  const [calculating, setCalculating] = useState(window.location.hash === '#calculator');
  useEffect(() => {
    document.title = `${title} | RFE Insights`;
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    const description = `Compare the ${price} RFE air-purge spray foam gun with cartridge costs. Use your own receipts to compare keeping your current gun or buying a new one.`;
    document.querySelectorAll('meta[name="description"], meta[property="og:description"]').forEach(tag => tag.setAttribute('content', description));
  }, [title]);

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (article && id && window.scrollY === 0) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [article]);

  return (
    <article className="insights">
      <div className="page-shell">
        <header className="insights-hero">
          <div>
            {article ? <a className="insights-label" href={INSIGHTS_PATH}>RFE Insights / The gun story</a> : <span className="insights-label">RFE Insights</span>}
            <h1>{title}</h1>
            <p>A foam gun doesn’t have to look fancy. It has to spray, come apart and go back together.</p>
            <div className="gun-price"><strong>{price}</strong> Rebuild parts included</div>
            <div className="insights-actions">
              <a className="button button--primary" href={article ? '#calculator' : CARTRIDGE_ARTICLE_PATH + '#calculator'} onClick={() => setCalculating(true)}>Compare my costs <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="insights-link" href={quote}>Get a gun quote <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <img src={gun.image} alt={gun.imageAlt} width={360} height={458} fetchPriority="high" />
        </header>
        {article ? (
          <>
            <GunStory />
            <CartridgeComparison />
            <details id="calculator" className="gun-calculator-toggle" open={calculating}
              onToggle={event => setCalculating(event.currentTarget.open)}>
              <summary>Compare your own costs</summary>
              <GunCostCalculator />
            </details>
            <div className="insights-contact">
              <h2>Questions about the RFE gun?</h2>
              <div className="insights-actions">
                <a className="button button--primary" href={quote}>Get a gun quote <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="insights-link" href="tel:3174266473">Call the shop · 317-426-6473</a>
              </div>
            </div>
          </>
        ) : (
          <div className="insights-contact">
            <h2>{CARTRIDGE_ARTICLE_TITLE}</h2>
            <a className="insights-link" href={CARTRIDGE_ARTICLE_PATH}>Read the gun story <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        )}
      </div>
    </article>
  );
}
