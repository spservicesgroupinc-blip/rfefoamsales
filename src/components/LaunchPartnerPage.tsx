import { useEffect } from 'react';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import { useMediaQuery } from '../motion/SiteMotion';
import { PartnerApplicationForm } from './PartnerApplicationForm';
import { formatPrice } from '../data/comparisons';
import { SHORE_POWER_STARTER_RIG as rig } from '../data/equipment';
import './LaunchPartnerPage.css';

const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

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
      <p className="lp-starter-price">{formatPrice(rig.upfrontPrice)} <span>upfront</span></p>
      <p><strong>Equipment and assembly for the base shore-power rig only.</strong> Partnership costs are additional. We’ll review them with you before you commit.</p>
    </div>
  );
}

function ApplyLink() {
  return <a className="button button--primary" href="/launch-partner">
    Tell us about your projects <ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

function ShopStory() {
  return (
    <>
      <p>Buying a spray foam rig shouldn’t feel like a gamble, and paying a fortune for a corporate logo won’t teach you how to spray. It’s easy to overspend in the wrong places, which is why we cut out the corporate markup and help you spec exactly what you need to profit right now—skipping the fluff that can wait.</p>
      <p>We build straightforward, serviceable rigs you can actually understand. Most jobsite downtime happens because nobody showed the operator how the system really works—not because of the badge on the frame. That’s why we don’t just hand over the keys. Our shop is dedicated to making sure you know exactly how to operate and maintain what you buy.</p>
      <p>And when you’re out in the field and something acts up, you aren’t calling a random 1-800 number. You call the exact same shop that built your rig and trained you on it. We keep replacement parts right on our shelves and run a full in-house repair facility ready to fix or rebuild whatever wears out.</p>
    </>
  );
}

function ProjectIntro() {
  const compact = useMediaQuery('(max-width: 56rem)');
  return (
    <section className="lp-hero" id="shore-power-rig" aria-labelledby="lp-hero-title">
      <div className="page-shell lp-hero-inner">
        <figure className="lp-hero-photo">
          <img className="lp-hero-image" src="/assets/partnership-handoff.jpg?v=bd57378c"
            alt="Illustration of two people shaking hands beside a spray foam rig at the shop"
            width={2336} height={1752} fetchPriority="high" />
        </figure>
        <div className="lp-intro">
          <h1 id="lp-hero-title">
            <span>Straightforward Equipment.</span>{' '}
            <span>Hands-On Training.</span>{' '}
            <span>Full Shop Backing.</span>
          </h1>
          <p className="lp-promise"><em><span>We build your rig. We teach you to run it.</span>{' '}<span>We stock the parts. We answer when you call.</span></em></p>
          {!compact && <ShopStory />}
        </div>
        <div className="lp-hero-offer">
          <StarterPrice />
          <div className="lp-actions">
            <a className="button button--primary" href="tel:2604149691">
              <Phone size={18} aria-hidden="true" /> Talk to the shop
            </a>
            <a className="lp-more" href="/launch-partner">Starter rig application <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        {compact && (
          <details className="lp-shop-story">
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
        <h2 id="projects-title">What are you planning to spray?</h2>
        <div className="lp-audiences">
          {audiences.map(({ title, photo, alt, text }) => (
            <article key={title}>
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
        <div>
          <p className="lp-kicker">How we work with you</p>
          <h2 id="training-title">We’ve stood beside a rig that won’t spray.</h2>
          <p className="lp-lead">We’ve run spray foam businesses. We know what it costs to have a crew waiting and a customer counting on you. That’s why we spend time teaching you how your equipment works.</p>
        </div>
        <ol>
          <li>
            <h3>Before you spend a dollar</h3>
            <p>Tell us what you’re spraying, what power you have and what you already own. We’ll explain your options and put the cost in writing.</p>
          </li>
          <li>
            <h3>When you take the controls</h3>
            <p>We teach you to operate and maintain the equipment you buy. With a starter rig, you practice setup, spraying, shutdown and troubleshooting alongside our team.</p>
          </li>
          <li>
            <h3>When something goes wrong</h3>
            <p>Call our shop and tell us what the machine is doing. We’ll help you narrow down the problem, find the right part or arrange a repair.</p>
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
          <h2>What your money should buy.</h2>
          <p>Writing a big check to a corporation won’t teach you how to run a spray foam rig. I started RFE because I believe the people who sell you the equipment owe you the time to teach you and the support to keep you working.</p>
          <p className="lp-signoff">Ryan Russell, owner of RFE Foam Equipment</p>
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
          <a className="lp-more" href="tel:2604149691"><Phone size={18} aria-hidden="true" /> 260-414-9691</a>
        </div>
      </PartnerApplicationForm>
    </div>
  );
}
