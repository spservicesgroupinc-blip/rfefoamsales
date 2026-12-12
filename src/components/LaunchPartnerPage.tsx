import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Phone, Plus } from 'lucide-react';
import { PartnerCallForm, type PackageId } from './PartnerCallForm';
import './LaunchPartnerPage.css';

const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

const SEO_TITLE = 'Spray Foam Business Launch Partnership | RFE Foam Equipment';
const SEO_DESCRIPTION =
  'Start a spray foam business under your own name. Explore the RFE turnkey rig, shop training and sales coaching. Core is $24,950 upfront with a remaining balance over 12–48 months.';

const rigPhotos = [
  { src: '/assets/turnkey-trailer-hero.jpg', alt: 'RFE dual-axle trailer with a black and red wrap in the shop', label: '7×16 turnkey rig' },
  { src: '/assets/landing/r10-workshop.webp', alt: 'Blue RFE Air Machine on its wheeled frame', label: 'RFE Air Machine' },
  { src: '/assets/landing/proforce-workshop.webp', alt: 'RFE air-purge spray gun on the workbench', label: 'R2 air-purge gun' },
];

function RigGallery() {
  const [index, setIndex] = useState(0);
  const photo = rigPhotos[index];
  const move = (by: number) => setIndex(i => (i + by + rigPhotos.length) % rigPhotos.length);

  return (
    <figure className="lp-gallery" aria-label="Core rig gallery">
      <img key={photo.src} src={photo.src} alt={photo.alt} fetchPriority="high" width="1920" height="1440" />
      <figcaption>
        <span className="lp-photo-name" aria-live="polite" aria-atomic="true">
          <span>0{index + 1} / 0{rigPhotos.length}</span> {photo.label}
        </span>
        <button type="button" aria-label="Previous rig photo" onClick={() => move(-1)}><ChevronLeft /></button>
        <button type="button" aria-label="Next rig photo" onClick={() => move(1)}><ChevronRight /></button>
      </figcaption>
    </figure>
  );
}

function Overview() {
  return (
    <section id="launch-partner" aria-labelledby="lp-hero-title" tabIndex={-1}>
      <div className="lp-hero">
        <RigGallery />
        <div className="page-shell lp-hero-inner">
          <div className="lp-intro">
            <p className="lp-kicker">Turnkey rig partnership</p>
            <h1 id="lp-hero-title">Build your own<br />spray foam<br /><em>business.</em></h1>
            <p className="lp-lead">Get a turnkey rig and hands-on training. Learn to bid your first jobs with help from a former spray foam business owner.</p>
            <div className="lp-actions">
              <a className="button button--primary" href="#partner-application">Request a partnership call <ArrowUpRight size={19} /></a>
              <a className="lp-more" href="#how-it-works">How it works <ArrowDown size={17} /></a>
            </div>
          </div>
        </div>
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

const steps = [
  ['Talk through the numbers', 'Tell us what you’ve built or sprayed and where you plan to work. Your term and training level determine your total. We’ll review the full price, payment schedule and support in writing before you commit.'],
  ['Build the rig and train in the shop', 'We install and wet-test the rig. Over several days in the shop you’ll practice startup, spraying, shutdown and rebuilding the R2 gun on the equipment you’ll use.'],
  ['Put your name on the business', 'We help you set up your local brand, business profile and quote format. If you want a custom identity, website and marketing setup, ask about the RH500 package.'],
  ['Price jobs and win your own work', 'Bring a job to the table. We’ll work through measurements, material costs, a minimum job price and how to explain the bid to your customer. You find the leads and make the sale.'],
];

const questions = [
  ['How much do I need beyond the upfront payment?', 'Plan for roughly $8,000–$12,000 in separate working capital for initial foam sets, protective equipment and commercial insurance. You’ll also need a suitable tow vehicle and a budget for local advertising and operating costs. The partnership balance is separate.'],
  ['How are the remaining payments set?', 'The length of the partnership and the level of training determine the total price. Sales and elapsed time shape the payment schedule. Review the full amount, how sales are measured, payment dates and what happens in a slow month with RFE before you sign.'],
  ['Who owns the business and the rig?', 'You run the business under your own LLC and name. The rig secures the remaining balance. Review title, insurance, early payoff and release terms in the written agreement. There are no permanent royalties.'],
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

function PartnershipSteps() {
  return (
    <section className="page-shell lp-steps lp-block" aria-labelledby="lp-how-title">
      <div>
        <p className="lp-kicker">How it works</p>
        <h2 id="lp-how-title">From the shop <br />to your first bid.</h2>
        <DetailsList items={steps} numbered />
      </div>
      <aside className="lp-founder">
        <img loading="lazy" src="/assets/landing/framed-jobsite.webp" alt="" />
        <div>
          <p className="lp-kicker">From the owner</p>
          <p>I’ve spent nearly 20 years in spray foam, including running my own insulation company. I’m looking for one operator to work with. My goal is to help you walk a job, price it and run it on your own.</p>
          <p className="lp-signoff">Ryan Russell <span>Owner, RFE Foam Equipment</span></p>
        </div>
      </aside>
    </section>
  );
}

function PackageGuide({ choose }: { choose: (choice: PackageId) => void }) {
  const [core, setCore] = useState(true);
  const machine = core ? rigPhotos[1] : { src: '/assets/aistudio/rh500_9e7f2b98.jpg', alt: 'RFE RH500 hydraulic machine' };
  return (
    <section id="packages" className="lp-packages" aria-labelledby="lp-build-title">
      <div className="page-shell lp-block">
        <div className="lp-build-head">
          <div>
            <p className="lp-kicker">Partnership packages</p>
            <h2 id="lp-build-title">Choose your setup.</h2>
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
              Discuss {core ? 'Core' : 'the RH500'} on a call <ArrowUpRight size={19} />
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
      <Overview />
      <div id="how-it-works">
        <PartnershipTerms />
        <PartnershipSteps />
      </div>
      <PackageGuide choose={setChoice} />
      <section className="page-shell lp-faq lp-block" id="partner-faq" aria-labelledby="lp-faq-title">
        <div>
          <p className="lp-kicker">FAQ</p>
          <h2 id="lp-faq-title">Before you start.</h2>
          <a className="lp-more" href="tel:2604149691"><Phone size={17} /> 260-414-9691</a>
        </div>
        <DetailsList items={questions} />
      </section>
      <PartnerCallForm choice={choice} choose={setChoice} />
    </div>
  );
}
