import { useEffect, useLayoutEffect } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CARTRIDGE_ARTICLE_PATH, CARTRIDGE_ARTICLE_TITLE, CARTRIDGE_GUNS, INSIGHTS_PATH } from '../data/gunCost';
import { EQUIPMENT_CATALOG, RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { formatPrice } from '../data/comparisons';
import { GunCostCalculator } from './GunCostCalculator';
import './Insights.css';

const gun = EQUIPMENT_CATALOG.find(item => item.id === 'air-purge-gun')!;
const quote = `/equipment?equipment=${gun.id}#quote-form`;
const pcPack = CARTRIDGE_GUNS.pc.fivePack;
const fxPack = CARTRIDGE_GUNS.fx.fivePack;
const price = formatPrice(RFE_SPRAY_GUN_PRICE);

function packComparison(packPrice: number) {
  const difference = packPrice - RFE_SPRAY_GUN_PRICE;
  return difference === 0 ? 'the same as' : `${formatPrice(Math.abs(difference))} ${difference < 0 ? 'less' : 'more'} than`;
}

function CartridgeComparison() {
  return (
    <>
      <section className="insights-split gun-comparison" id="gun-cost-breakdown" aria-labelledby="gun-cost-lead">
        <div>
          <span className="insights-label">The repair decision</span>
          <h2 id="gun-cost-lead">One box of cartridges can cost about as much as a new RFE gun.</h2>
          <p>The Fusion PC five-pack costs {packComparison(pcPack.price)} the RFE gun. The Fusion FX five-pack costs {packComparison(fxPack.price)} the gun. That tells you what a box costs. Your receipts tell you how often you need one.</p>
          <p>A quick cartridge swap can save crew time. If your crew prefers to replace individual parts, the RFE design gives you that choice. Count both the parts you buy and the time you lose.</p>
        </div>
        <div className="gun-receipt">
          <h3>What the money buys</h3>
          <dl>
            <div><dt>Fusion PC · 5 cartridges</dt><dd>{formatPrice(pcPack.price)}</dd></div>
            <div className="gun-highlight"><dt>RFE · 1 complete gun</dt><dd>{price}</dd></div>
            <div><dt>Fusion FX · 5 cartridges</dt><dd>{formatPrice(fxPack.price)}</dd></div>
          </dl>
          <p className="insights-note" id="gun-price-sources">
            Published web list prices captured Dec 13, 2026. Excludes tax, freight and options. Dealer discounts may apply. See <a href={pcPack.source}>Foampak · {pcPack.sku}</a> and <a href={fxPack.source}>Spray Foam Systems · {fxPack.sku}</a>. RFE direct price shown for the gun. These are different products, with no assumed replacement interval.
          </p>
        </div>
      </section>
      <details className="gun-explainer">
        <summary>Which guns use cartridges? What else can be serviced?</summary>
        <p>The <a href="https://www.graco.com/us/en/contractor/product/19y300-fusion-pc.html">Fusion PC</a> combines several fluid-section parts in one cartridge. The <a href="https://www.graco.com/content/dam/graco/tech_documents/manuals/3A9/3A9329/3A9329EN.pdf#page=32">Fusion FX manual</a> describes inspection, cleaning and testing before replacement. Both models have separately serviceable parts. The original <a href="https://www.graco.com/content/dam/graco/tech_documents/manuals/309/309550/309550EN.pdf#page=25">Fusion AP</a> uses individual side seals. Check your model and any retrofits before comparing receipts.</p>
        <p>RFE’s split side blocks, rear-access screens and replaceable orifice inserts let you stock individual components. For a parts list or help matching wear items, <a href="tel:3174266473">call the shop</a>.</p>
      </details>
    </>
  );
}

export default function InsightsPage({ article }: { article: boolean }) {
  const title = article ? CARTRIDGE_ARTICLE_TITLE : 'Built to be repaired. Priced to be owned.';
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
            {article ? <a className="insights-label" href={INSIGHTS_PATH}>RFE Insights / Spray foam gun ownership</a> : <span className="insights-label">RFE Insights</span>}
            <h1>{title}</h1>
            <p>On the RFE air-purge gun, you can replace individual wear seals and O-rings. The classic split side-block design keeps the parts accessible, with no sealed fluid cartridge to buy.</p>
            <div className="gun-price"><strong>{price}</strong> RFE Air-Purge Spray Gun</div>
            <div className="insights-actions">
              <a className="button button--primary" href={article ? '#calculator' : CARTRIDGE_ARTICLE_PATH + '#calculator'}>Compare my costs <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="insights-link" href={quote}>Get a gun quote <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <img src={gun.image} alt={gun.imageAlt} width={360} height={458} fetchPriority="high" />
        </header>
        {article ? (
          <>
            <CartridgeComparison />
            <GunCostCalculator />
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
            <a className="insights-link" href={CARTRIDGE_ARTICLE_PATH}>Read the comparison <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        )}
      </div>
    </article>
  );
}
