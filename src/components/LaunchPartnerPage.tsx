import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Phone, Plus } from 'lucide-react';
import { PartnerApplicationForm, type PackageId } from './PartnerApplicationForm';
import { PARTNERSHIP_AREA } from '../utils/rfeLogic';
import { formatPrice } from '../data/comparisons';
import { SHORE_POWER_STARTER_RIG } from '../data/equipment';
import './LaunchPartnerPage.css';

const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

const rig = SHORE_POWER_STARTER_RIG;
const rigPrice = formatPrice(rig.deliveredPrice);
const SEO_TITLE = `Turnkey Spray Foam Rig | ${rigPrice} Delivered | RFE Foam Equipment`;
const SEO_DESCRIPTION =
  `Start your own spray foam business with a turnkey shore power trailer rig for ${rigPrice} delivered. Includes machine, hose, transfer pumps, dryer and compressor. No generator.`;

function ShorePowerOffer() {
  return (
    <section id="shore-power-rig" aria-labelledby="lp-hero-title" tabIndex={-1}>
      <div className="lp-hero">
        <figure className="lp-hero-photo">
          <img
            className="lp-hero-image"
            src="/assets/partnership-handoff.jpg"
            alt="Two people shake hands beside a spray foam trailer"
            width={2336}
            height={1752}
            fetchPriority="high"
          />
          <figcaption>Illustration of a rig handoff</figcaption>
        </figure>
        <div className="page-shell lp-hero-inner">
          <div className="lp-intro">
            <p className="lp-kicker">Turnkey shore power starter rig</p>
            <h1 id="lp-hero-title">Bid your next spray foam job under your own name.</h1>
            <p className="lp-starter-price">{rigPrice} <span>delivered</span></p>
            <p className="lp-lead">Start your own spray foam business with a turnkey trailer rig that runs on jobsite power. No generator included.</p>
            <div className="lp-actions">
              <a className="button button--primary" href={'/equipment?equipment=' + rig.id + '#quote-form'}>
                Get a written quote <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="lp-more" href="#launch-partner">Explore the partnership <ArrowDown size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="page-shell lp-starter">
        <div>
          <h2>What’s in the rig</h2>
          <p>We’ll confirm the power requirements and delivery to your location in your written quote.</p>
        </div>
        <ul>
          {['Turnkey trailer rig', ...rig.includes].map(item => (
            <li key={item}><Check size={18} aria-hidden="true" />{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PartnershipTerms() {
  return (
    <dl className="page-shell lp-facts">
      <div>
        <dt>Core rig &amp; build</dt>
        <dd><strong>$24,950 upfront</strong> Covers equipment and assembly. Plan for $8,000–$12,000 in separate working capital.</dd>
      </div>
      <div>
        <dt>Partnership term</dt>
        <dd><strong>12–48 months</strong> Payments on the remaining balance depend on sales and time. Your term and training level set the total.</dd>
      </div>
      <div>
        <dt>Business ownership</dt>
        <dd><strong>Your own brand</strong> Run under your own LLC, keep your customers and pay no permanent royalties.</dd>
      </div>
    </dl>
  );
}

function WhyRFE() {
  return (
    <section className="page-shell lp-mission lp-block" aria-labelledby="lp-mission-title">
      <div>
        <p className="lp-kicker">Why we started RFE</p>
        <h2 id="lp-mission-title">We believe owning a spray foam business should be within reach again.</h2>
      </div>
      <div className="lp-mission-copy">
        <p>Over the past five years, we’ve watched spray foam equipment prices get out of hand. We believe big corporations have had too much say in what it costs to get started.</p>
        <p>We’ve owned spray foam businesses. We know what it’s like to price a rig and wonder what’ll be left for materials, insurance and that first payroll.</p>
        <p>That’s why we offer a starter rig that uses power at the jobsite. It’s also why we created a local partnership where you can sit down with experienced owners and work through a bid before you send it to a customer.</p>
      </div>
    </section>
  );
}

const steps = [
  ['Apply and talk through the numbers', 'Tell us what you’ve built or sprayed and where you plan to work. We review your application before discussing terms. Your term and training level determine your total. We’ll review the full price, payment schedule and support in writing before you commit.'],
  ['Build the rig and train in the shop', 'We install and wet-test the rig. Over several days in the shop you’ll practice startup, spraying, shutdown and rebuilding the R2 gun on the equipment you’ll use.'],
  ['Put your name on the business', 'We help you set up your local brand, business profile and quote format. If you want a custom identity, website and marketing setup, ask about the RH500 package.'],
  ['Price jobs and win your own work', 'Bring a job to the table. We’ll work through measurements, material costs, a minimum job price and how to explain the bid to your customer. You find the leads and make the sale.'],
];

const questions = [
  ['How much do I need beyond the upfront payment?', 'Plan for roughly $8,000–$12,000 in separate working capital for initial foam sets, protective equipment and commercial insurance. You’ll also need a suitable tow vehicle and a budget for local advertising and operating costs. The partnership balance is separate.'],
  ['How are the remaining payments set?', 'The length of the partnership and the level of training determine the total price. Sales and elapsed time shape the payment schedule. Review the full amount, how sales are measured, payment dates and what happens in a slow month with RFE before you sign.'],
  ['Who owns the business and the rig?', 'You run the business under your own LLC and name. The rig secures the remaining balance. Review title, insurance, early payoff and release terms in the written agreement. There are no permanent royalties.'],
  ['Who can apply?', 'Individuals and groups ' + PARTNERSHIP_AREA + ' who are willing to learn the business can apply. RFE reviews your application and confirms eligibility.'],
  ['Do I need spray foam experience?', 'Tell us about your background, whether you already spray or work in a trade like framing, roofing or remodeling. We’ll talk through the training you’d need and the work you plan to take on.'],
  ['Does RFE provide jobs or leads?', 'You’re responsible for finding customers. We help with local positioning, sales conversations, estimates and bids. We don’t guarantee jobs or income.'],
];

function DetailsList({ items, numbered = false }: { items: string[][]; numbered?: boolean }) {
  return <div className="lp-list">
    {items.map(([heading, body], i) => (
      <details key={heading} open={numbered && i === 0}>
        <summary>
          {numbered && <span aria-hidden="true">0{i + 1}</span>}
          {heading}<Plus aria-hidden="true" size={21} />
        </summary>
        <p>{body}</p>
      </details>
    ))}
  </div>;
}

function PartnershipOffer() {
  return (
    <section id="launch-partner" className="lp-partnership" aria-labelledby="lp-partner-title" tabIndex={-1}>
      <div className="page-shell lp-partner-intro">
        <div>
          <p className="lp-kicker">Business financing partnership · By application</p>
          <h2 id="lp-partner-title">The partnership we wish we’d had.</h2>
          <p className="lp-lead">Learn from our team of veteran spray foam business owners. With the Core partnership, you’ll train on your own generator-equipped rig and work through real estimates with us, from material costs to the price you quote.</p>
        </div>
        <div>
          <p className="lp-eligibility">We’re looking for one local partner. Apply on your own or as a group if you’re {PARTNERSHIP_AREA} and ready to learn the business.</p>
          <a className="button button--primary" href="#partner-application">Apply for the partnership <ArrowUpRight size={19} aria-hidden="true" /></a>
        </div>
      </div>
      <PartnershipTerms />
    </section>
  );
}

function PartnershipSteps() {
  return (
    <section id="how-it-works" className="page-shell lp-steps lp-block" aria-labelledby="lp-how-title">
      <div>
        <p className="lp-kicker">How it works</p>
        <h2 id="lp-how-title">From the shop to your first bid.</h2>
        <DetailsList items={steps} numbered />
      </div>
      <aside className="lp-founder">
        <figure className="lp-steps-rig">
          <img
            loading="lazy"
            src="/assets/turnkey-trailer-daylight.jpg"
            alt="Black and red RFE trailer in a brightly lit shop"
            width={2336}
            height={1752}
          />
          <figcaption>RFE turnkey trailer</figcaption>
        </figure>
        <div>
          <p className="lp-kicker">From the owner</p>
          <p>When I ran my insulation company, every bid came down to three questions. How much foam will it take? How long will my crew be there? What do I need to charge to make money on the job? Bring us your first estimate and we’ll walk through it together.</p>
          <p className="lp-signoff">Ryan Russell <span>Owner, RFE Foam Equipment</span></p>
        </div>
      </aside>
    </section>
  );
}

function PackageGuide({ choose }: { choose: (choice: PackageId) => void }) {
  const [core, setCore] = useState(true);
  const machine = core
    ? { src: '/assets/compare/rfe-r10-air-machine.jpg', alt: 'Blue RFE Air Machine on its wheeled frame' }
    : { src: '/assets/aistudio/rh500_9e7f2b98.jpg', alt: 'RFE RH500 hydraulic machine' };
  return (
    <section id="packages" className="lp-packages" aria-labelledby="lp-build-title">
      <div className="page-shell lp-block">
        <div className="lp-build-head">
          <div>
            <p className="lp-kicker">Partnership packages</p>
            <h2 id="lp-build-title">Compare rigs and business support.</h2>
          </div>
          <div className="lp-toggle" role="group" aria-label="View package details">
            <button type="button" aria-pressed={core} onClick={() => setCore(true)}>Core</button>
            <button type="button" aria-pressed={!core} onClick={() => setCore(false)}>Top-Tier RH500</button>
          </div>
        </div>
        <div className="lp-build">
          <img key={machine.src} src={machine.src} alt={machine.alt} loading="lazy" />
          <div className="lp-specs" aria-live="polite" aria-atomic="true">
            <h3>{core ? 'Core · RFE Air Machine' : 'Top-Tier · RH500 Hydraulic'}</h3>
            <dl>
              <div><dt>Rig</dt><dd>{core ? 'Wet-tested 7×16 V-nose trailer, RFE Air Machine, R2 gun, 200 ft heated hose and 18 kW EFI generator.' : 'A turnkey build around the RH500 hydraulic proportioner. Confirm the trailer and equipment list with the shop.'}</dd></div>
              <div><dt>Support</dt><dd>Hands-on training and sales coaching, plus {core ? 'local brand and quote setup.' : 'custom branding, a website and marketing setup.'}</dd></div>
              <div><dt>You supply</dt><dd>Tow vehicle, foam sets, protective gear, insurance and local ad spend.</dd></div>
              <div><dt>Terms</dt><dd>{core ? <><b>$24,950 upfront</b> plus a remaining balance over 12–48 months.</> : 'Discuss pricing and a written schedule with the shop.'}</dd></div>
            </dl>
            <a className="lp-more" href="#partner-application" onClick={() => choose(core ? 'core-turnkey' : 'top-tier-rh500')}>
              Apply for {core ? 'Core' : 'the RH500 package'} <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function injectSeoMetadata() {
  if (typeof document === 'undefined') return;
  document.title = SEO_TITLE;

  let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', SEO_DESCRIPTION);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', SEO_TITLE);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', SEO_DESCRIPTION);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', `${SITE_URL}/`);

  const existingJsonLd = document.getElementById('lp-json-ld');
  if (existingJsonLd) existingJsonLd.remove();
  const script = document.createElement('script');
  script.id = 'lp-json-ld';
  script.type = 'application/ld+json';
  script.text = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'RFE Foam Equipment',
      url: SITE_URL,
      telephone: '+12604149691',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+12604149691',
        contactType: 'sales',
      },
    },
  ]);
  document.head.appendChild(script);
}

export function LaunchPartnerPage() {
  const [choice, setChoice] = useState<PackageId | ''>('');
  useEffect(injectSeoMetadata, []);

  return (
    <div className="launch-partner">
      <ShorePowerOffer />
      <PartnershipOffer />
      <WhyRFE />
      <PartnershipSteps />
      <PackageGuide choose={setChoice} />
      <section className="page-shell lp-faq lp-block" id="partner-faq" aria-labelledby="lp-faq-title">
        <div>
          <p className="lp-kicker">FAQ</p>
          <h2 id="lp-faq-title">Before you apply.</h2>
          <a className="lp-more" href="tel:2604149691"><Phone size={17} /> 260-414-9691</a>
        </div>
        <DetailsList items={questions} />
      </section>
      <PartnerApplicationForm choice={choice} choose={setChoice} />
    </div>
  );
}
