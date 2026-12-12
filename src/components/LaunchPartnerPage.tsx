import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import {
  buildLaunchPartnerPayload,
  getAppsScriptUrl,
  submitInfoRequest,
} from '../utils/appsScriptClient';
import type { LaunchPartnerFormInput } from '../utils/rfeLogic';
import { generateReferenceCode, hasValidationErrors, validateLaunchPartnerForm } from '../utils/rfeLogic';
import { useSectionVisible } from './useSectionVisible';
import './LaunchPartnerPage.css';

const SALES_PHONE = '260-414-9691';
const SALES_PHONE_TEL = '2604149691';
const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

const SEO_TITLE = 'Turnkey Rig Partnership — $24,950 Upfront | RFE Foam Equipment';
const SEO_DESCRIPTION =
  'Family-owned Turnkey Rig Partnership from RFE Foam Equipment. Launch your own spray foam company with a wet-tested 7×16 trailer rig, hands-on shop training, and 12–48 month coaching for $24,950 upfront with flexible partnership terms.';

function scrollToApplication() {
  const target = document.getElementById('partner-application');
  if (target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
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

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', `${SITE_URL}/launch-partner`);

  const existingJsonLd = document.getElementById('lp-json-ld');
  if (existingJsonLd) existingJsonLd.remove();
  const script = document.createElement('script');
  script.id = 'lp-json-ld';
  script.type = 'application/ld+json';
  script.text = JSON.stringify([
    {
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
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Launch Partner', item: `${SITE_URL}/launch-partner` },
      ],
    },
  ]);
  document.head.appendChild(script);
}

export function LaunchPartnerPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const hideBar = useSectionVisible('#partner-application, .site-footer');
  const connected = Boolean(getAppsScriptUrl());
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<{
    payload: LaunchPartnerFormInput;
    result: { status: string; reference: string; message?: string } | null;
  } | null>(null);

  useEffect(() => {
    if (receipt) {
      document.getElementById('lp-application-summary-title')?.focus();
    }
  }, [receipt]);

  useEffect(() => {
    injectSeoMetadata();
  }, []);

  async function deliver(payload: LaunchPartnerFormInput, reference = generateReferenceCode('RFE-LP')) {
    setBusy(true);
    try {
      const result = await submitInfoRequest(
        buildLaunchPartnerPayload(payload, reference),
        { timeoutMs: 15000 }
      );
      setReceipt({
        payload,
        result: {
          status: result.status,
          reference: result.reference,
          message: result.status === 'error' ? result.message : undefined,
        },
      });
    } finally {
      setBusy(false);
    }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !formRef.current) return;

    const form = formRef.current;
    const fields = new FormData(form);
    const value = (name: string) => String(fields.get(name) ?? '').trim();

    const input: LaunchPartnerFormInput = {
      name: value('lp-name'),
      email: value('lp-email'),
      phone: value('lp-phone'),
      cityState: value('lp-citystate'),
      capitalReadiness: value('lp-capital'),
      turnkeyPackageInterest: value('lp-package'),
      experience: value('lp-experience'),
    };

    const errors = validateLaunchPartnerForm(input);
    if (hasValidationErrors(errors)) {
      const fieldsByKey = { name: 'lp-name', email: 'lp-email', phone: 'lp-phone', cityState: 'lp-citystate',
        capitalReadiness: 'lp-capital', turnkeyPackageInterest: 'lp-package' };
      const key = Object.keys(errors)[0] as keyof typeof fieldsByKey;
      const field = form.querySelector<HTMLInputElement>('[name="' + fieldsByKey[key] + '"]');
      field?.setCustomValidity(errors[key] ?? '');
      field?.reportValidity();
      field?.setCustomValidity('');
      return;
    }

    void deliver(input);
  }

  const isSent = receipt?.result?.status === 'sent';
  const isError = receipt?.result?.status === 'error';
  const result = receipt?.result ?? null;
  const summaryHeading = isSent
    ? 'Application received'
    : isError
      ? 'Delivery unconfirmed'
      : 'Draft only · Not sent';

  const summaryNote = isSent
    ? `Your application has been logged with the RFE team. Reference ${result?.reference ?? 'pending'}.`
    : isError
      ? result?.message ?? 'Could not send your application automatically. You can retry or call us directly.'
      : 'Copy your details before leaving this page. Call the shop to complete your application.';

  const copyText = [
    'RFE Foam Equipment — Launch Partner application',
    `Reference: ${result?.reference ?? 'pending'}`,
    `Name: ${receipt?.payload.name ?? ''}`,
    `Phone: ${receipt?.payload.phone ?? ''}`,
    `Email: ${receipt?.payload.email ?? ''}`,
    `City & State: ${receipt?.payload.cityState ?? ''}`,
    `Capital Readiness: ${receipt?.payload.capitalReadiness ?? ''}`,
    `Turnkey Package: ${receipt?.payload.turnkeyPackageInterest ?? ''}`,
    `Experience: ${receipt?.payload.experience ?? 'None provided'}`,
  ].join('\n');

  return (
    <section
      id="launch-partner"
      className="launch-partner lp-wrap"
      aria-labelledby="lp-hero-title"
      tabIndex={-1}
    >

      {/* Persistent scroll-through trailer backdrop — fixed full-bleed layer (iOS-safe:
           no background-attachment: fixed, which zooms/breaks on iOS Safari). */}
      <div className="lp-bg" aria-hidden="true">
        <img
          src="/assets/turnkey-trailer-hero.jpg"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="lp-bg-img"
        />
      </div>
      {/* Section 1: Above-the-fold mobile hero */}
      <section className="lp-hero">
        <div className="page-shell">
          <div className="lp-eyebrow">
            <span className="lp-pill">
              <span className="lp-pill-text lp-pill-text--mobile">TURNKEY RIG + TRAINING &bull; FAMILY-OWNED</span>
              <span className="lp-pill-text lp-pill-text--desktop">FAMILY-OWNED SHOP &bull; FULL TURNKEY RIG + TRAINING</span>
            </span>
          </div>
          <h1 id="lp-hero-title" className="lp-h1">
            Turnkey Rig Partnership
          </h1>
          <p className="lp-subhead lp-subhead--mobile">
            Launch your own spray foam company for $24,950 upfront. Complete 7×16 rig, hands-on training &amp; 12–48 month coaching.
          </p>
          <p className="lp-subhead lp-subhead--desktop">
            Start your own spray foam company for $24,950 upfront. We're a family-owned equipment shop
            that actually cares about people and wants to help you succeed. You get a complete wet-tested 7×16 trailer
            rig under your own company name, hands-on machine &amp; gun training in our shop, and 12–48 months of honest
            bidding and business coaching.
          </p>
          <div className="lp-cta-stack">
            <button
              className="lp-button lp-button--primary"
              type="button"
              onClick={scrollToApplication}
            >
              Request a Partnership Call
            </button>
            <a
              className="lp-button lp-button--secondary lp-button--desktop-only"
              href={`tel:${SALES_PHONE_TEL}`}
            >
              Call Our Shop Directly: {SALES_PHONE}
            </a>
          </div>
          <div className="lp-metric-strip">
            <div className="lp-metric-card">
              <span className="lp-metric-big">$24,950</span>
              <span className="lp-metric-label">Upfront Entry</span>
            </div>
            <div className="lp-metric-card">
              <span className="lp-metric-big">12–48 Mos</span>
              <span className="lp-metric-label">Flexible Term</span>
            </div>
            <div className="lp-metric-card">
              <span className="lp-metric-big">100%</span>
              <span className="lp-metric-label">Turnkey Rig &amp; Brand</span>
            </div>
          </div>
          <a className="lp-scroll-cue" href="#lp-comparison-title">
            <span>See how it compares</span>
            <ChevronDown size={16} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Sections 2-7: deeper readability overlay keeps the trailer subtly visible while reading */}
      <div className="lp-below">
        <div className="page-shell">
          <hr className="lp-divider" />

          {/* Section 2: The Real Math — Market Cost Comparison */}
          <section className="lp-comparison" aria-labelledby="lp-comparison-title">
            <div className="lp-eyebrow">
              <span className="lp-pill">
                <span className="lp-pill-text">Market Cost Comparison &bull; Published Dec 2026 Starting Prices</span>
              </span>
            </div>
            <h2 id="lp-comparison-title" className="lp-h2">
              Compare the purchase price with the upfront entry.
            </h2>
            <div className="lp-card-grid">
              <article className="lp-card lp-card--muted">
                <h3 className="lp-card-title">SprayEZ rig purchase prices</h3>
                <div className="lp-card-big">$59,995 – $69,760+</div>
                <p className="lp-card-note">Published starting prices</p>
                <p className="lp-card-fine">
                  SprayEZ rig listings captured Dec 6, 2026. Prices exclude tax, freight and options. These are purchase prices. The RFE figure is the upfront payment only.
                </p>
                <ul className="lp-card-list">
                  <li>Graco GH-2 Insulated Rig starts at $59,995</li>
                  <li>SprayEZ 4500 (45 lb/min, 7×18 insulated) starts at $64,995</li>
                  <li>SprayEZ PMC PH-2 (7×18 insulated) starts at $67,053</li>
                  <li>Graco R2 E-30 Insulated Rig starts at $69,760</li>
                </ul>
              </article>
              <article className="lp-card lp-card--highlight">
                <h3 className="lp-card-title">RFE Turnkey Rig Partnership</h3>
                <div className="lp-card-big">$24,950</div>
                <p className="lp-card-note">upfront · Full 7×16 turnkey rig included — no hunting for a trailer</p>
                <p className="lp-card-fine lp-card-fine--highlight">12–48 Month Flexible Partnership Term</p>
                <ul className="lp-card-list lp-card-list--highlight">
                  <li>Complete turnkey 7×16 dual-axle trailer rig, custom-built and wet-tested in our shop</li>
                  <li>Multi-day hands-on machine, spraying, and full R2 gun-rebuild training</li>
                  <li>12–48 months of direct bidding, estimating, sales &amp; starter local launch coaching</li>
                  <li>Flexible 12–48 month payoff terms structured around your ramp-up — clear terms with no mystery fees</li>
                  <li><strong>Not a franchise:</strong> your LLC, your company name on the rig, zero permanent royalties.</li>
                </ul>
              </article>
            </div>
          </section>

          <hr className="lp-divider" />

          {/* Section 3: What's Included */}
          <section className="lp-included" aria-labelledby="lp-included-title">
            <div className="lp-eyebrow">
              <span className="lp-pill">
                <span className="lp-pill-text">What the Turnkey Rig Partnership Includes</span>
              </span>
            </div>
            <h2 id="lp-included-title" className="lp-h2">What’s Included</h2>
            <div className="lp-card-grid lp-grid-4">
              <article className="lp-card">
                <h3 className="lp-card-title">Complete Turnkey 7×16 Trailer Rig (Wet-Tested)</h3>
                <p className="lp-card-body">
                  Full enclosed <strong>7×16 V-Nose trailer</strong> with upgraded <strong>dual 5,200 lb axles</strong>
                  (10,400 lb capacity) and an <strong>18 kW EFI generator</strong>, built around the field-serviceable
                  <strong>RFE Air Machine</strong> (up to 25 lb/min), <strong>RFE R2 Air-Purge Spray Gun</strong>
                  ($985 retail), and <strong>200 ft heated hose</strong> ($3,900 retail) — installed, plumbed, and
                  wet-tested under thermal load in our shop.
                </p>
                <p className="lp-card-body lp-card-body--small">
                  Want higher production? Ask about stepping up to the <strong>RFE RH500 Hydraulic Proportioner</strong>
                  (up to 45 lb/min, 3,000 PSI) plus full custom brand, website &amp; marketing buildout — our
                  Top-Tier Turnkey Launch Package — on your fit call.
                </p>
              </article>
              <article className="lp-card">
                <h3 className="lp-card-title">Hands-On Shop Training</h3>
                <p className="lp-card-body">
                  Multi-day shop-floor training before you hook up and drive home: startup and shutdown, ratio and
                  temperature control, spraying technique, full R2 gun teardowns and rebuilds, and hose maintenance.
                </p>
              </article>
              <article className="lp-card">
                <h3 className="lp-card-title">12–48 Month Business, Bidding &amp; Launch Coaching</h3>
                <p className="lp-card-body">
                  Practical mentorship backed by years in the foam business: measuring and bidding jobs accurately,
                  setting minimum callout pricing, sourcing chemical sets, starter local brand/Google Business Profile
                  &amp; quote setup, and quoting customers with confidence.
                </p>
              </article>
              <article className="lp-card">
                <h3 className="lp-card-title">Flexible Payoff &amp; Clean Exit</h3>
                <p className="lp-card-body">
                  $24,950 upfront with your exact build spec, flexible 12–48 month payoff schedule tailored to your ramp-up.
                  When the final dollar clears, the partnership ends and the complete turnkey rig is yours free and clear.
                </p>
              </article>
            </div>
          </section>

          <hr className="lp-divider" />

          {/* Section 4: How It Works */}
          <section className="lp-how-it-works" aria-labelledby="lp-how-title">
            <div className="lp-eyebrow">
              <span className="lp-pill">
                <span className="lp-pill-text">How the Turnkey Rig Partnership Works</span>
              </span>
            </div>
            <h2 id="lp-how-title" className="lp-h2">How It Works</h2>
            <ol className="lp-timeline">
              <li className="lp-step">
                <span className="lp-step-number">1</span>
                <div className="lp-step-content">
                  <h3 className="lp-step-title">Honest 10-Minute Fit Call</h3>
                  <p>Submit the quick form below or call {SALES_PHONE}. You talk directly with our family-owned shop — no pushy sales scripts or call centers.</p>
                </div>
              </li>
              <li className="lp-step">
                <span className="lp-step-number">2</span>
                <div className="lp-step-content">
                  <h3 className="lp-step-title">Shop Walkthrough &amp; Written Agreement</h3>
                  <p>Inspect the hardware and 7×16 rig build in person, confirm your turnkey tier (Core 12–48 Month Turnkey or Top-Tier RH500 Full Business Launch), and review the written Equipment &amp; Coaching Agreement.</p>
                </div>
              </li>
              <li className="lp-step">
                <span className="lp-step-number">3</span>
                <div className="lp-step-content">
                  <h3 className="lp-step-title">Turnkey Build, Wet-Test &amp; Shop Training</h3>
                  <p>We build and wet-test your complete trailer rig in our shop, then train you hands-on on the proportioner, spraying, and R2 gun rebuilds before pickup.</p>
                </div>
              </li>
              <li className="lp-step">
                <span className="lp-step-number">4</span>
                <div className="lp-step-content">
                  <h3 className="lp-step-title">Spray &amp; Own Free and Clear in 12–48 Months</h3>
                  <p>Operate under your own company name with scheduled coaching check-ins until the balance clears.</p>
                </div>
              </li>
            </ol>
          </section>

          <hr className="lp-divider" />

          {/* Section 5: Straight Talk */}
          <section className="lp-straight-talk" aria-labelledby="lp-straight-title">
            <div className="lp-eyebrow">
              <span className="lp-pill">
                <span className="lp-pill-text">Straight Talk About the Turnkey Rig Partnership</span>
              </span>
            </div>
            <h2 id="lp-straight-title" className="lp-h2">Who This Partnership Is Built For</h2>
            <div className="lp-card-grid lp-grid-2">
              <article className="lp-card lp-card--fit">
                <h3 className="lp-card-title">Built For Hardworking People Who:</h3>
                <ul className="lp-card-list">
                  <li>Already sprays foam (lead sprayer/helper) or runs an adjacent trade (roofing, pole barns, framing, remodeling) and wants their own spray foam business</li>
                  <li>Has <strong>$24,950 upfront</strong> plus <strong>$8,000–$12,000</strong> in separate working capital for first foam sets, PPE, and commercial insurance</li>
                  <li>Owns a capable tow vehicle (3/4-ton or 1-ton truck rated to tow a loaded 7×16 dual-axle rig)</li>
                  <li>Wants to work hard, master the equipment inside and out, and build their own brand</li>
                </ul>
              </article>
              <article className="lp-card lp-card--not-fit">
                <h3 className="lp-card-title">Not a Fit If:</h3>
                <ul className="lp-card-list">
                  <li>You are looking for passive income, a hands-off investment, or pre-booked jobs / handed-to-you leads</li>
                  <li>Putting down $24,950 leaves $0 for chemical sets, insurance, and fuel</li>
                </ul>
              </article>
            </div>
          </section>

          <hr className="lp-divider" />

          {/* Section 6: FAQ (native details/summary accordion, SSR-visible) */}
          <section className="lp-faq" aria-labelledby="lp-faq-title">
            <div className="lp-eyebrow">
              <span className="lp-pill">
                <span className="lp-pill-text">Frequently Asked Questions</span>
              </span>
            </div>
            <h2 id="lp-faq-title" className="lp-h2">Straight Talk — FAQ</h2>
            <div className="lp-faq-list">
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">Why does RFE offer a Turnkey Rig Partnership?</summary>
                <p className="lp-faq-answer">
                  We’re a family-owned business that has spent years in the spray foam trade, and we know firsthand how
                  tough it is for good, hardworking people to cover startup costs and figure everything out on
                  their own. We built this partnership to give committed operators a fair, honest path into their own
                  business — with real shop training and hands-on support from people who actually want to see you win.
                </p>
              </details>
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">Is this a franchise?</summary>
                <p className="lp-faq-answer">
                  No. You run under your own LLC and company name with zero permanent royalties. It is a temporary
                  turnkey equipment-and-coaching partnership with a flexible 12–48 month payoff term.
                </p>
              </details>
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">Do I need to supply my own trailer?</summary>
                <p className="lp-faq-answer">
                  No. The $24,950 upfront partnership includes the full turnkey 7×16 dual-axle trailer rig
                  built and wet-tested in our shop. You only need a capable tow vehicle.
                </p>
              </details>
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">What is NOT included in the $24,950 upfront entry?</summary>
                <p className="lp-faq-answer">
                  Partner supplies their own tow vehicle, foam chemical sets, PPE, commercial insurance, and local ad
                  spend. RFE machines are direct, serviceable workhorses without cellular gateways, auto pressure
                  balancing, or Reactor Connect telemetry.
                </p>
              </details>
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">Can I step up to the RH500 Hydraulic Proportioner or full branding &amp; marketing buildout?</summary>
                <p className="lp-faq-answer">
                  Yes. Our Core 12–48 Month Turnkey Launch Partner build ($24,950 upfront) uses the RFE Air Machine, and we
                  also offer a Top-Tier Turnkey Launch package built around the RFE RH500 Hydraulic Proportioner
                  (45 lb/min) with full custom brand, website, and marketing buildout. We review both options on your
                  fit call.
                </p>
              </details>
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">How is the rig secured during the 12–48 month payoff?</summary>
                <p className="lp-faq-answer">
                  Every build is documented under a written Equipment Sale &amp; Security Agreement with a UCC-1 filing
                  and required commercial equipment insurance naming RFE as loss payee until final payoff.
                </p>
              </details>
              <details className="lp-faq-item">
                <summary className="lp-faq-summary">Can I talk directly before applying?</summary>
                <p className="lp-faq-answer">
                  Yes. Call <a href={`tel:${SALES_PHONE_TEL}`} className="lp-link">{SALES_PHONE}</a>.
                </p>
              </details>
            </div>
          </section>

          <hr className="lp-divider" />

          {/* Section 7: Application Form */}
          <section id="partner-application" className="lp-apply" aria-labelledby="lp-apply-title" tabIndex={-1}>
            <div className="lp-eyebrow">
              <span className="lp-pill">
                <span className="lp-pill-text">60-Second Mobile Application</span>
              </span>
            </div>
            <h2 id="lp-apply-title" className="lp-h2">Apply for the Turnkey Rig Partnership</h2>
            <p className="lp-subhead">{connected ? 'Request a call with our family-owned shop.' : 'Create a draft here, then call the shop to complete your application.'}</p>

            {receipt && (
              <div className="lp-confirmation" data-status={result?.status ?? 'local'}>
                <div className="lp-confirmation-heading">
                  <span
                    className={`lp-confirmation-icon ${isSent ? 'lp-icon--ok' : 'lp-icon--warn'}`}
                    aria-hidden="true"
                  >
                    {isSent ? '✓' : '⚠'}
                  </span>
                  <div>
                    <h4 id="lp-application-summary-title" tabIndex={-1}>
                      {summaryHeading}
                    </h4>
                    <p>Reference {result?.reference ?? 'pending'}</p>
                  </div>
                </div>
                <p className="lp-confirmation-note">{summaryNote}</p>
                <dl className="lp-confirmation-details">
                  <div>
                    <dt>Name</dt>
                    <dd>{receipt.payload.name}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{receipt.payload.phone}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{receipt.payload.email}</dd>
                  </div>
                  <div>
                    <dt>City &amp; State</dt>
                    <dd>{receipt.payload.cityState}</dd>
                  </div>
                </dl>
                {!isSent && (
                  <textarea aria-label="Application details to copy" readOnly value={copyText}
                    onFocus={event => event.currentTarget.select()} rows={6} />
                )}
                <div className="lp-confirmation-actions">
                  {isError && (
                    <button type="button" className="lp-button lp-button--outline" disabled={busy}
                      onClick={() => void deliver(receipt.payload, result?.reference)}>
                      {busy ? 'Retrying…' : 'Retry sending'}
                    </button>
                  )}
                  {!isSent && (
                    <button type="button" className="lp-button lp-button--outline" disabled={busy}
                      onClick={() => { setReceipt(null); requestAnimationFrame(() => document.getElementById('lp-name')?.focus()); }}>
                      Edit details
                    </button>
                  )}
                  <a href={`tel:${SALES_PHONE_TEL}`} className="lp-button lp-button--primary">
                    Call {SALES_PHONE}
                  </a>
                </div>
              </div>
            )}
            <form ref={formRef} hidden={Boolean(receipt)} onSubmit={submit} className="lp-form">
                <div className="lp-field">
                  <label htmlFor="lp-name">Full Name <span className="lp-required">*</span></label>
                  <input
                    id="lp-name"
                    name="lp-name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    defaultValue=""
                  />
                </div>
                <div className="lp-field">
                  <label htmlFor="lp-email">Email Address <span className="lp-required">*</span></label>
                  <input
                    id="lp-email"
                    name="lp-email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={200}
                    defaultValue=""
                  />
                </div>
                <div className="lp-field">
                  <label htmlFor="lp-phone">Mobile Phone <span className="lp-required">*</span></label>
                  <input
                    id="lp-phone"
                    name="lp-phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    maxLength={40}
                    defaultValue=""
                  />
                </div>
                <div className="lp-field">
                  <label htmlFor="lp-citystate">City &amp; State <span className="lp-required">*</span></label>
                  <input
                    id="lp-citystate"
                    name="lp-citystate"
                    type="text"
                    autoComplete="address-level1"
                    required
                    maxLength={100}
                    defaultValue=""
                  />
                </div>
                <div className="lp-field lp-field--radiogroup">
                  <label className="lp-field-label">Capital Readiness <span className="lp-required">*</span></label>
                  <div role="radiogroup" aria-label="Capital Readiness" className="lp-radio-tiles">
                    <label className="lp-radio-tile">
                      <input
                        type="radio"
                        name="lp-capital"
                        value="have-24950"
                        required
                      />
                      Have $24,950 + working capital
                    </label>
                    <label className="lp-radio-tile">
                      <input
                        type="radio"
                        name="lp-capital"
                        value="ready-30days"
                        required
                      />
                      Ready within 30 days
                    </label>
                    <label className="lp-radio-tile">
                      <input
                        type="radio"
                        name="lp-capital"
                        value="gathering"
                        required
                      />
                      Still putting capital together
                    </label>
                  </div>
                </div>
                <div className="lp-field lp-field--radiogroup">
                  <label className="lp-field-label">Turnkey Package Interest <span className="lp-required">*</span></label>
                  <div role="radiogroup" aria-label="Turnkey Package Interest" className="lp-radio-tiles">
                    <label className="lp-radio-tile">
                      <input
                        type="radio"
                        name="lp-package"
                        value="core-turnkey"
                        required
                      />
                      12–48 Mo Turnkey Rig ($24,950 upfront)
                    </label>
                    <label className="lp-radio-tile">
                      <input
                        type="radio"
                        name="lp-package"
                        value="top-tier-rh500"
                        required
                      />
                      Top-Tier RH500 + Full Brand/Marketing Launch
                    </label>
                    <label className="lp-radio-tile">
                      <input
                        type="radio"
                        name="lp-package"
                        value="discuss"
                        required
                      />
                      Not sure yet — discuss on the call
                    </label>
                  </div>
                </div>
                <div className="lp-field">
                  <label htmlFor="lp-experience">Spray Foam or Trade Experience</label>
                  <textarea
                    id="lp-experience"
                    name="lp-experience"
                    rows={3}
                    maxLength={500}
                    defaultValue=""
                  />
                </div>

                <button
                  type="submit"
                  className="lp-button lp-button--primary lp-button--full"
                  disabled={busy}
                >
                  {busy ? 'Submitting…' : connected ? 'Request My Partnership Call' : 'Create application draft'}
                </button>
                <p className="lp-form-note">
                  Prefer to talk right now?{' '}
                  <a href={`tel:${SALES_PHONE_TEL}`} className="lp-link">
                    Call {SALES_PHONE}
                  </a>
                </p>
            </form>
          </section>
        </div>
      </div>

      {/* Sticky mobile bottom bar */}
      {!hideBar && <nav className="lp-sticky-bar" aria-label="Launch partner actions">
        <a
          href={`tel:${SALES_PHONE_TEL}`}
          className="lp-sticky-button lp-sticky-button--call"
          aria-label={`Call ${SALES_PHONE}`}
        >
          <Phone size={18} aria-hidden="true" />
          <span>Call {SALES_PHONE}</span>
        </a>
        <button
          className="lp-sticky-button lp-sticky-button--apply"
          type="button"
          onClick={scrollToApplication}
        >
          <ArrowUpRight size={18} aria-hidden="true" />
          <span>Apply Now</span>
        </button>
      </nav>}
    </section>
  );
}
