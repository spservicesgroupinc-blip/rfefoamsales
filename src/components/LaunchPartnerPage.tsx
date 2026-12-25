import { useEffect, useState } from 'react';
import { ArrowUpRight, Calculator, ChevronDown, Pause, Phone, Play } from 'lucide-react';
import { useMediaQuery, useMotionPreferences } from '../motion/SiteMotion';
import { PartnerApplicationForm } from './PartnerApplicationForm';
import { formatPrice } from '../data/comparisons';
import { SHORE_POWER_STARTER_RIG as rig } from '../data/equipment';
import './LaunchPartnerPage.css';

const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

// Installed copies stay tied to this address, so update it here if the app moves.
const CALCULATOR_URL = 'https://rfemobile-building-calculator.vercel.app/';

const audiences = [
  {
    title: 'Farmers and property owners',
    photo: 'landing/barn-project.jpg',
    alt: 'A truck and spray foam trailer parked outside a pole barn',
    text: 'Bring your barn dimensions and any insulation estimates. We’ll look at the work you have planned and whether owning a rig makes sense.',
  },
  {
    title: 'Builders and contractors',
    photo: 'landing/framed-jobsite.webp',
    alt: 'A framed building ready for insulation',
    text: 'Already hiring out insulation? Bring a job you’ve sold. Let’s work through the equipment, crew time and training you’d need to do it yourself.',
  },
  {
    title: 'New business owners',
    photo: 'turnkey-trailer-daylight.jpg',
    alt: 'A spray foam trailer in the RFE workshop',
    text: 'Starting a spray foam business? Bring a project you expect to bid. We’ll work through material costs, labor and what to charge your customer.',
  },
];

function StarterPrice() {
  return (
    <div className="lp-price">
      <div className="lp-kicker">Starter rig partnership</div>
      <p className="lp-starter-price">{formatPrice(rig.upfrontPrice)} <span>upfront</span></p>
      <p><strong>Equipment and assembly for the base shore-power rig only.</strong> Partnership costs are additional. We’ll review them with you before you commit.</p>
    </div>
  );
}

function ApplyLink() {
  return <a className="button button--primary" href="/equipment?application=1#quote-form">
    Apply to purchase <ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

function ShopStory() {
  return (
    <>
      <p>Start with the work you plan to do. We’ll help you choose a spray foam rig around your projects, available power and equipment you already own, with the configuration and costs explained in writing.</p>
      <p>Our shop stays part of the picture as you put your equipment to work, with help on operation, maintenance and replacement parts.</p>
    </>
  );
}

const heroScenes = [
  { src: '/assets/turnkey-trailer-daylight.jpg', alt: 'RFE spray foam trailer in the workshop' },
  { src: '/assets/air-machine-daylight.jpg', alt: 'Blue RFE Air Machine on a wheeled frame' },
  { src: '/assets/landing/framed-jobsite.webp', alt: 'A framed building ready for insulation' },
];
const SCENE_MS = 5000;

function HeroPhotos() {
  const { reduced } = useMotionPreferences();
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [active, setActive] = useState(heroScenes[0].src);
  const [paused, setPaused] = useState(false);
  // Only fade to photos that have arrived, so a slow or missing file never leaves a gap.
  const ready = heroScenes.filter(({ src }) => loaded.has(src));
  const canPlay = !reduced && ready.length > 1;
  const next = ready[(ready.findIndex(({ src }) => src === active) + 1) % ready.length]?.src;

  useEffect(() => {
    if (!canPlay || paused || !next) return;
    const timer = window.setTimeout(() => setActive(next), SCENE_MS);
    return () => window.clearTimeout(timer);
  }, [canPlay, paused, next]);

  return (
    <figure className="lp-hero-photo" aria-label="RFE equipment and shop">
      <div className="lp-hero-film">
        {heroScenes.map(({ src, alt }, index) => (
          <img key={src} className="lp-hero-image" src={src} alt={alt}
            data-active={src === active} aria-hidden={src !== active}
            fetchPriority={index === 0 ? 'high' : 'low'}
            onLoad={() => setLoaded(previous => new Set(previous).add(src))} />
        ))}
      </div>
      {canPlay && (
        <button type="button" className="lp-hero-control" aria-label={paused ? 'Play photos' : 'Pause photos'}
          onClick={() => setPaused(!paused)}>
          {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
        </button>
      )}
    </figure>
  );
}

function ProjectIntro() {
  const compact = useMediaQuery('(max-width: 56rem)');
  return (
    <section className="lp-hero" id="shore-power-rig" aria-labelledby="lp-hero-title">
      <div className="page-shell lp-hero-inner">
        <HeroPhotos />
        <div className="lp-intro" data-scroll-item="right">
          <h1 id="lp-hero-title">
            <span>Spray foam equipment got too expensive and too hard to fix.</span>{' '}
            <span>So we started <b className="brand-end">RFE<i className="brand-dot">.</i></b></span>
          </h1>
          <p className="lp-promise">We’re a small, family-owned shop. We sell equipment you can work on yourself, teach you to run it and help you find the right parts.</p>
          <p className="lp-signoff">Ryan Russell, owner</p>
          <p>Complete rigs and proportioners start with an application. We review each one personally before approving a purchase, and training is required. If we sell it to you, we teach you to run it.</p>
          <div className="lp-hero-buttons">
            <ApplyLink />
            <a className="button button--outline" href={CALCULATOR_URL} target="_blank" rel="noopener">
              <Calculator size={18} aria-hidden="true" /> Free foam calculator
            </a>
          </div>
          {!compact && <ShopStory />}
        </div>
        <div className="lp-hero-offer" data-scroll-item="up">
          <StarterPrice />
          <div className="lp-actions">
            <a className="lp-more" href="/launch-partner">Starter partnership application <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        {compact && (
          <details className="lp-shop-story" data-scroll-item="up">
            <summary>Why buy from RFE? <ChevronDown size={20} aria-hidden="true" /></summary>
            <ShopStory />
          </details>
        )}
      </div>
    </section>
  );
}

function ProjectExamples() {
  return (
    <section className="lp-projects" aria-labelledby="projects-title">
      <div className="page-shell lp-block">
        <h2 id="projects-title" data-scroll-item="up">Bring us the work you’re planning.</h2>
        <div className="lp-audiences">
          {audiences.map(({ title, photo, alt, text }, index) => (
            <article key={title} data-scroll-item={index % 2 ? 'right' : 'left'}>
              <img src={'/assets/' + photo} alt={alt} loading="lazy" decoding="async" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="training-title">
      <div className="page-shell lp-block lp-training">
        <div data-scroll-item="left">
          <p className="lp-kicker">How we work with you</p>
          <h2 id="training-title">The right equipment. The knowledge to run it.</h2>
          <p className="lp-lead">Committed beginners and experienced operators are welcome to apply.</p>
        </div>
        <ol>
          <li data-scroll-item="right">
            <h3>Tell us about your work.</h3>
            <p>Share your projects, experience and equipment needs.</p>
          </li>
          <li data-scroll-item="right">
            <h3>We review your application personally.</h3>
            <p>We discuss your plans and determine whether an RFE setup is the right fit.</p>
          </li>
          <li data-scroll-item="right">
            <h3>Learn your equipment.</h3>
            <p>Training covers operation, maintenance and troubleshooting, with arrangements discussed individually.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function OwnerMessage() {
  return (
    <div className="lp-closing" id="why-rfe">
      <div className="page-shell">
        <div>
          <h2>We believe owning a spray foam business should be within reach again.</h2>
          <p>I started RFE because I believe the people who sell you equipment should take the time to understand your work, teach you how to use it and support you as you put it to work.</p>
          <p>Some of my employees went on to start their own businesses. I helped them do it.</p>
          <p className="lp-signoff">Ryan Russell, owner of RFE Foam Equipment</p>
          <a className="lp-more" href="/equipment#helping-owners">Read our story <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <ApplyLink />
      </div>
    </div>
  );
}

function injectSeoMetadata(partnership: boolean) {
  const title = partnership ? 'Apply for the Starter Rig Partnership | RFE' : document.title;
  const description = partnership
    ? 'Tell us about your first project. We’ll discuss the equipment, hands-on training and support that fit your work.'
    : document.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  document.title = title;

  let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', partnership ? `${SITE_URL}/launch-partner` : `${SITE_URL}/`);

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
      telephone: '+13174266473',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+13174266473',
        contactType: 'sales',
      },
    },
  ]);
  document.head.appendChild(script);
}

export function StarterRigPage() {
  useEffect(() => injectSeoMetadata(false), []);
  return (
    <div className="launch-partner">
      <ProjectIntro />
      <HowItWorks />
      <ProjectExamples />
      <OwnerMessage />
    </div>
  );
}

export function LaunchPartnerPage() {
  useEffect(() => injectSeoMetadata(true), []);
  return (
    <div className="launch-partner">
      <PartnerApplicationForm>
        <div className="lp-invitation">
          <p className="lp-kicker">Starter rig partnership application</p>
          <h1 id="lp-apply-title">Tell us about your projects.</h1>
          <p>Tell us what you want to spray and where you’d like help. We review each application individually. The interview covers your equipment, hands-on training and costs before you commit.</p>
          <StarterPrice />
          <details>
            <summary>What’s in the base rig?</summary>
            <p>It includes a {new Intl.ListFormat('en-US').format(rig.includes).toLowerCase()}. It uses jobsite power and excludes a generator. We’ll confirm power requirements and any changes in writing.</p>
          </details>
          <a className="lp-more" href="tel:3174266473"><Phone size={18} aria-hidden="true" /> 317-426-6473</a>
        </div>
      </PartnerApplicationForm>
    </div>
  );
}
