import { useEffect, useState } from 'react';
import { ArrowUpRight, Calculator, Pause, Phone, Play } from 'lucide-react';
import { useMotionPreferences } from '../motion/SiteMotion';
import { CalculatorPromo } from './CalculatorPromo';
import { PartnerApplicationForm } from './PartnerApplicationForm';
import { CALCULATOR_URL } from '../data/calculator';
import { SHORE_POWER_STARTER_RIG as rig } from '../data/equipment';
import './LaunchPartnerPage.css';

const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

const audiences = [
  {
    title: 'Farmers and property owners',
    photo: 'landing/barn-project.jpg',
    alt: 'A truck and spray foam trailer parked outside a pole barn',
    text: 'Bring your barn dimensions. We’ll see if owning a rig makes sense.',
  },
  {
    title: 'Builders and contractors',
    photo: 'landing/framed-jobsite.webp',
    alt: 'A framed building ready for insulation',
    text: 'Hiring out insulation? Let’s see what it takes to do it yourself.',
  },
  {
    title: 'New business owners',
    photo: 'turnkey-trailer-daylight.jpg',
    alt: 'A spray foam trailer in the RFE workshop',
    text: 'Bring a job you want to bid. We’ll talk through the equipment it takes.',
  },
];

function StarterPrice() {
  return (
    <div className="lp-price">
      <div className="lp-kicker">Partnership program</div>
      <p className="lp-starter-price">Get started for under $20K</p>
      <p><strong>Covers the upfront equipment and assembly for a base shore-power rig.</strong> Partnership costs are additional. We go over them before you commit.</p>
    </div>
  );
}

function ApplyLink() {
  return <a className="button button--primary" href="/equipment?application=1#quote-form">
    Apply to purchase <ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

const heroScenes: { src: string; alt: string; fit?: 'contain' }[] = [
  { src: '/assets/turnkey-trailer-daylight.jpg', alt: 'RFE spray foam trailer in the workshop' },
  { src: '/assets/russell/jobsite-rig.jpg', alt: 'Russell Spray Foam Insulation truck and trailer at a commercial jobsite' },
  { src: '/assets/russell/spraying-barn-wall.jpg', alt: 'Spraying foam on a tall barn wall from a lift' },
  { src: '/assets/air-machine-daylight.jpg', alt: 'Blue RFE Air Machine on a wheeled frame' },
  { src: '/assets/russell/russell-logo.jpg', alt: 'Russell Spray Foam Insulation logo', fit: 'contain' },
  { src: '/assets/russell/finished-barn-walls.jpg', alt: 'Barn walls finished with spray foam' },
  { src: '/assets/landing/framed-jobsite.webp', alt: 'A framed building ready for insulation' },
  { src: '/assets/russell/spraying-from-lift.jpg', alt: 'A crew member spraying foam between barn posts' },
];
const SCENE_MS = 5000;

function HeroPhotos() {
  const { reduced } = useMotionPreferences();
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set());
  const [active, setActive] = useState(heroScenes[0].src);
  const [paused, setPaused] = useState(false);
  const scenes = heroScenes.filter(({ src }) => !failed.has(src));
  const next = scenes[(scenes.findIndex(({ src }) => src === active) + 1) % scenes.length]?.src;
  const canPlay = !reduced && scenes.length > 1;
  const nextReady = Boolean(next && loaded.has(next));

  useEffect(() => {
    if (!canPlay || paused || !next || !nextReady) return;
    const timer = window.setTimeout(() => setActive(next), SCENE_MS);
    return () => window.clearTimeout(timer);
  }, [canPlay, paused, next, nextReady]);

  // Fetch one photo ahead instead of all of them, which matters on phone data.
  const mounted = scenes.filter(({ src }) => src === active || loaded.has(src) || (canPlay && src === next));

  return (
    <figure className="lp-hero-photo" aria-label="RFE equipment and shop">
      <div className="lp-hero-film">
        {mounted.map(({ src, alt, fit }) => (
          <img key={src} className="lp-hero-image" src={src} alt={alt}
            data-active={src === active} data-fit={fit} aria-hidden={src !== active}
            fetchPriority={src === heroScenes[0].src ? 'high' : 'low'}
            onLoad={() => setLoaded(previous => new Set(previous).add(src))}
            onError={() => setFailed(previous => new Set(previous).add(src))} />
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
  return (
    <section className="lp-hero" id="shore-power-rig" aria-labelledby="lp-hero-title">
      <div className="page-shell lp-hero-inner">
        <HeroPhotos />
        <div className="lp-intro" data-scroll-item="right">
          <h1 id="lp-hero-title">
            <span>Spray foam equipment got too expensive.</span>{' '}
            <span>So we started <b className="brand-end">RFE<i className="brand-dot">.</i></b></span>
          </h1>
          <p className="lp-promise">A family-owned shop with straightforward pricing and no corporate markup.</p>
          <div className="lp-hero-buttons">
            <ApplyLink />
            <a className="button button--outline" href={CALCULATOR_URL} target="_blank" rel="noopener">
              <Calculator size={18} aria-hidden="true" /> Free foam calculator
            </a>
          </div>
          <p className="lp-hero-note">Rigs and proportioners require approval and training.</p>
        </div>
        <div className="lp-hero-offer" data-scroll-item="up">
          <StarterPrice />
          <div className="lp-actions">
            <a className="lp-more" href="/launch-partner">Apply for the partnership <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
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
          <p className="lp-lead">Committed beginners and pros can apply.</p>
        </div>
        <ol>
          <li data-scroll-item="right">
            <h3>Tell us about your work.</h3>
            <p>Share your projects and equipment needs.</p>
          </li>
          <li data-scroll-item="right">
            <h3>We review your application personally.</h3>
            <p>We make sure an RFE setup fits your plans.</p>
          </li>
          <li data-scroll-item="right">
            <h3>Learn your equipment.</h3>
            <p>We train you to run it, maintain it and troubleshoot it.</p>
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
          <p>I’m passionate about business and helping people. I built RFE to help you start a company of your own, with your name on it.</p>
          <p className="lp-signoff">Ryan Russell, owner of RFE Foam Equipment</p>
          <a className="lp-more" href="/our-story">Read our story <ArrowUpRight size={17} aria-hidden="true" /></a>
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
      <CalculatorPromo after=".lp-hero-buttons" />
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
          <p>Tell us what you want to spray. We review every application personally.</p>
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
