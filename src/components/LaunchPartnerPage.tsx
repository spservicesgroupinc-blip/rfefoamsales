import { useEffect } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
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
      <p><strong>Base shore-power equipment and rig assembly only.</strong> Partnership costs are additional. We’ll review them with you before you commit.</p>
    </div>
  );
}

function ApplyLink() {
  return <a className="button button--primary" href="/launch-partner">
    Tell us about your projects <ArrowUpRight size={18} aria-hidden="true" />
  </a>;
}

function ProjectIntro() {
  return (
    <section className="lp-hero" id="shore-power-rig" aria-labelledby="lp-hero-title">
      <figure className="lp-hero-photo">
        <img className="lp-hero-image" src="/assets/partnership-handoff.jpg?v=bd57378c"
          alt="Illustration of two people shaking hands beside a spray foam rig at the shop"
          width={2336} height={1752} fetchPriority="high" />
      </figure>
      <div className="page-shell lp-hero-inner">
        <div className="lp-intro">
          <p className="lp-kicker">Spray foam starter rig partnership</p>
          <h1 id="lp-hero-title">Your first customer might be you.</h1>
          <p className="lp-lead">Insulating your own buildings or starting a spray foam business? We build your rig and teach you how to run it, maintain it and work through problems.</p>
          <StarterPrice />
          <ApplyLink />
        </div>
      </div>
    </section>
  );
}

function ProjectExamples() {
  return (
    <section className="lp-projects" aria-labelledby="projects-title">
      <div className="page-shell lp-block">
        <h2 id="projects-title">Start with the work you have.</h2>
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
          <p className="lp-kicker">How it works</p>
          <h2 id="training-title">Learn from experienced spray foam operators.</h2>
          <p className="lp-lead">We’ve owned spray foam businesses. We know what it’s like to have a crew waiting while you figure out why the rig stopped spraying. That’s why we train every partner to troubleshoot their own equipment.</p>
        </div>
        <ol>
          <li><h3>Talk through your first project</h3><p>Apply with a job or building in mind. We review each location individually and use the interview to discuss power, equipment, training and costs.</p></li>
          <li><h3>Train on your equipment</h3><p>Practice setup, operation and shutdown with our team. Get hands-on experience with routine maintenance and troubleshooting.</p></li>
          <li><h3>Estimate the job</h3><p>Learn to estimate foam and crew time. If you’re taking on customers, we’ll help you price a bid and plan how to get your business started.</p></li>
        </ol>
      </div>
      <div className="lp-closing" id="why-rfe">
        <div className="page-shell">
          <div>
            <h2>Let’s talk about your first job.</h2>
            <p>I started RFE because I believe owning a spray foam business should be within reach again. Bring me your plans and let’s see what you need.</p>
            <p className="lp-signoff">Ryan Russell, owner of RFE Foam Equipment</p>
          </div>
          <ApplyLink />
        </div>
      </div>
    </section>
  );
}

function injectSeoMetadata(partnership: boolean) {
  const title = partnership ? 'Apply for the Starter Rig Partnership | RFE' : document.title;
  const description = partnership
    ? 'Tell RFE about your buildings or upcoming jobs. We review each project and location individually for our starter rig partnership.'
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
  return <div className="launch-partner"><ProjectIntro /><ProjectExamples /><HowItWorks /></div>;
}

export function LaunchPartnerPage() {
  useEffect(() => injectSeoMetadata(true), []);
  return (
    <div className="launch-partner">
      <PartnerApplicationForm>
        <div className="lp-invitation">
          <p className="lp-kicker">Starter rig partnership application</p>
          <h1 id="lp-apply-title">Tell us about your projects.</h1>
          <p>We review each project and location individually. If it looks like a fit, we’ll invite you to an interview to discuss training and written terms.</p>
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
