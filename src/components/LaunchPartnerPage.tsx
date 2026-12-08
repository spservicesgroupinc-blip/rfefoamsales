import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Phone } from 'lucide-react';
import {
  buildLaunchPartnerPayload,
  submitInfoRequest,
} from '../utils/appsScriptClient';
import type { LaunchPartnerFormInput } from '../utils/rfeLogic';
import { generateReferenceCode, hasValidationErrors, validateLaunchPartnerForm } from '../utils/rfeLogic';
import './LaunchPartnerPage.css';

const SALES_PHONE = '260-414-9691';
const SALES_PHONE_TEL = '2604149691';
const SITE_URL = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
  ?.VITE_SITE_URL ?? 'https://rfefoamsales.vercel.app';

const SEO_TITLE = 'RFE $25K Spray Foam Launch Partner (1 Spot Open) | RFE Foam Equipment';
const SEO_DESCRIPTION =
  'Start your own spray foam company for $25,000 upfront instead of $60,000+. Custom wet-tested RFE rig build, hands-on shop training, and 1–3 year business coaching. 1 spot open.';

function scrollToApplication() {
  const target = document.getElementById('partner-application');
  if (target) {
    target.scrollIntoView({ block: 'start', behavior: 'smooth' });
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
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<{
    payload: LaunchPartnerFormInput;
    result: { status: string; reference: string; message?: string } | null;
  } | null>(null);

  useEffect(() => {
    if (receipt) {
      document.getElementById('lp-application-summary-title')?.focus({ preventScroll: true });
    }
  }, [receipt]);

  useEffect(() => {
    injectSeoMetadata();
  }, []);

  async function deliver(payload: LaunchPartnerFormInput) {
    setBusy(true);
    try {
      const result = await submitInfoRequest(
        buildLaunchPartnerPayload(payload, generateReferenceCode('RFE-LP', 1)),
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
      trailerStatus: value('lp-trailer'),
      experience: value('lp-experience'),
    };

    const errors = validateLaunchPartnerForm(input);
    if (hasValidationErrors(errors)) {
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus({ preventScroll: false });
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
      ? 'Application saved locally'
      : 'Application ready to send';

  const summaryNote = isSent
    ? `Your application has been logged with the RFE team. Reference ${result?.reference ?? 'pending'}.`
    : isError
      ? result?.message ?? 'Could not send your application automatically. You can retry or call us directly.'
      : 'Copy your details below to share with RFE. Automatic logging activates once the shop webhook is connected.';

  const copyText = [
    'RFE Foam Equipment — Launch Partner application',
    `Reference: ${result?.reference ?? 'pending'}`,
    `Name: ${receipt?.payload.name ?? ''}`,
    `Phone: ${receipt?.payload.phone ?? ''}`,
    `Email: ${receipt?.payload.email ?? ''}`,
    `City & State: ${receipt?.payload.cityState ?? ''}`,
    `Capital Readiness: ${receipt?.payload.capitalReadiness ?? ''}`,
    `Trailer / Box Truck: ${receipt?.payload.trailerStatus ?? ''}`,
    `Experience: ${receipt?.payload.experience ?? 'None provided'}`,
  ].join('\n');

  return (
    <section
      id="launch-partner"
      className="launch-partner page-shell lp-wrap"
      aria-labelledby="lp-hero-title"
      tabIndex={-1}
    >
      {/* Section 1: Above-the-fold mobile hero */}
      <section className="lp-hero">
        <div className="lp-eyebrow">
          <span className="lp-pill">
            <span className="lp-pill-text">1 Spot Open &bull; Temporary Launch Partnership</span>
          </span>
        </div>
        <h1 id="lp-hero-title" className="lp-h1">
          Start Your Own Spray Foam Company for $25K — Not $60K+.
        </h1>
        <p className="lp-subhead">
          Your company name on the rig. We build and wet-test your system in our shop, train you hands-on on the
          machine and gun, and coach you through bidding and building your business over 1–3 years.
        </p>
        <div className="lp-cta-stack">
          <button
            className="lp-button lp-button--primary"
            type="button"
            onClick={scrollToApplication}
          >
            Apply for the 1 Partner Spot
          </button>
          <a
            className="lp-button lp-button--secondary"
            href={`tel:${SALES_PHONE_TEL}`}
          >
            Call Directly: {SALES_PHONE}
          </a>
        </div>
        <div className="lp-metric-strip">
          <div className="lp-metric-card">
            <span className="lp-metric-big">$25,000</span>
            <span className="lp-metric-label">Upfront Entry</span>
          </div>
          <div className="lp-metric-card">
            <span className="lp-metric-big">1–3 Yrs</span>
            <span className="lp-metric-label">Capped Payoff</span>
          </div>
          <div className="lp-metric-card">
            <span className="lp-metric-big">100%</span>
            <span className="lp-metric-label">Your Own Brand</span>
          </div>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* Section 2: The Real Math — Market Cost Comparison */}
      <section className="lp-comparison" aria-labelledby="lp-comparison-title">
        <div className="lp-eyebrow">
          <span className="lp-pill">
            <span className="lp-pill-text">Market Cost Comparison &bull; Published Dec 2026 Starting Prices</span>
          </span>
        </div>
        <h2 id="lp-comparison-title" className="lp-h2">
          Why Tie Up $60,000+ Before Spraying Job #1?
        </h2>
        <div className="lp-card-grid">
          <article className="lp-card lp-card--muted">
            <h3 className="lp-card-title">Typical Turnkey Rig Purchase</h3>
            <div className="lp-card-big">$59,995 – $69,760+</div>
            <p className="lp-card-note">upfront</p>
            <p className="lp-card-fine">
              Published competitor starting prices exclude tax, freight, foam, and ongoing business coaching.
            </p>
            <ul className="lp-card-list">
              <li>Graco GH-2 Insulated Rig starts at $59,995</li>
              <li>SprayEZ 4500 (45 lb/min, 7×18 insulated) starts at $64,995</li>
              <li>SprayEZ PMC PH-2 (7×18 insulated) starts at $67,053</li>
              <li>Graco R2 E-30 Insulated Rig starts at $69,760</li>
              <li>You write a huge check up front, then figure out estimating, setup, and troubleshooting on your own.</li>
            </ul>
          </article>
          <article className="lp-card lp-card--highlight">
            <h3 className="lp-card-title">RFE Launch Partner (1 Spot)</h3>
            <div className="lp-card-big">$25,000</div>
            <p className="lp-card-note">upfront · bring your own spec-ready trailer or box truck</p>
            <ul className="lp-card-list lp-card-list--highlight">
              <li>Custom-installed, wet-tested RFE rig built in our shop</li>
              <li>Multi-day hands-on machine, spraying, and gun-rebuild training</li>
              <li>Direct bidding, setup, and sales coaching from years in the spray foam trade</li>
              <li>Fixed, capped 1–3 year payoff — once paid, the partnership ends and the rig is yours free and clear</li>
              <li><strong>Not a franchise:</strong> your company name stays on the rig with zero permanent royalties.</li>
            </ul>
          </article>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* Section 3: What's Included */}
      <section className="lp-included" aria-labelledby="lp-included-title">
        <div className="lp-eyebrow">
          <span className="lp-pill">
            <span className="lp-pill-text">What the 1 Spot Includes</span>
          </span>
        </div>
        <h2 id="lp-included-title" className="lp-h2">What’s Included</h2>
        <div className="lp-card-grid lp-grid-4">
          <article className="lp-card">
            <h3 className="lp-card-title">Wet-Tested RFE Hardware Build</h3>
            <p className="lp-card-body">
              Built around either the <strong>RFE Air Machine</strong> ($7,500 retail, 25 lb/min) or the
              <strong>RFE RH500 Hydraulic Proportioner</strong> ($18,999 retail, 45 lb/min, 3,000 PSI, up to 310 ft
              heated hose), paired with the field-serviceable <strong>RFE R2 Air-Purge Spray Gun</strong> ($985 retail)
              and heated hose ($1,950 per 100 ft retail).
            </p>
            <p className="lp-card-body lp-card-body--small">
              Default BYOT vehicle spec: clean, empty <strong>10,000+ lb GVWR</strong> trailer or box truck (dual
              5,200 lb axles recommended, solid 3/4" subfloor).
            </p>
          </article>
          <article className="lp-card">
            <h3 className="lp-card-title">Hands-On Shop Training</h3>
            <p className="lp-card-body">
              Real shop-floor training before you leave: startup and shutdown, ratio and temperature control, spraying
              technique, full R2 gun teardowns and rebuilds, and hose maintenance.
            </p>
          </article>
          <article className="lp-card">
            <h3 className="lp-card-title">Business &amp; Sales Coaching</h3>
            <p className="lp-card-body">
              Practical mentorship backed by years in the foam business: measuring and bidding jobs accurately, setting
              minimum callout pricing, sourcing chemical sets, setting up your local presence, and quoting customers
              with confidence.
            </p>
          </article>
          <article className="lp-card">
            <h3 className="lp-card-title">Capped Payoff &amp; Clean Exit</h3>
            <p className="lp-card-body">
              Exact build spec, total payoff cap, and 1–3 year schedule are locked in writing up front. When the final
              dollar clears, ownership transfers cleanly to your company.
            </p>
          </article>
        </div>
      </section>

      <hr className="lp-divider" />

      {/* Section 4: How It Works */}
      <section className="lp-how-it-works" aria-labelledby="lp-how-title">
        <div className="lp-eyebrow">
          <span className="lp-pill">
            <span className="lp-pill-text">How the 1-Spot Launch Partnership Works</span>
          </span>
        </div>
        <h2 id="lp-how-title" className="lp-h2">How It Works</h2>
        <ol className="lp-timeline">
          <li className="lp-step">
            <span className="lp-step-number">1</span>
            <div className="lp-step-content">
              <h3 className="lp-step-title">10-Minute Fit Call</h3>
              <p>Submit the quick form below or call {SALES_PHONE} directly.</p>
            </div>
          </li>
          <li className="lp-step">
            <span className="lp-step-number">2</span>
            <div className="lp-step-content">
              <h3 className="lp-step-title">Shop Walkthrough &amp; Written Agreement</h3>
              <p>Inspect the hardware in person, choose your exact build spec, and review the written Equipment &amp; Coaching Agreement.</p>
            </div>
          </li>
          <li className="lp-step">
            <span className="lp-step-number">3</span>
            <div className="lp-step-content">
              <h3 className="lp-step-title">Rig Build, Wet-Test &amp; Training</h3>
              <p>Bring your trailer or box truck to our shop. We install, wet-test under thermal load, and train you hands-on.</p>
            </div>
          </li>
          <li className="lp-step">
            <span className="lp-step-number">4</span>
            <div className="lp-step-content">
              <h3 className="lp-step-title">Spray &amp; Pay Off Together</h3>
              <p>Operate under your own company name with scheduled coaching check-ins until the capped balance clears.</p>
            </div>
          </li>
        </ol>
      </section>

      <hr className="lp-divider" />

      {/* Section 5: Straight Talk */}
      <section className="lp-straight-talk" aria-labelledby="lp-straight-title">
        <div className="lp-eyebrow">
          <span className="lp-pill">
            <span className="lp-pill-text">Straight Talk About the 1 Spot</span>
          </span>
        </div>
        <h2 id="lp-straight-title" className="lp-h2">Who This 1 Spot Is For</h2>
        <div className="lp-card-grid lp-grid-2">
          <article className="lp-card lp-card--fit">
            <h3 className="lp-card-title">Looking For One Operator Who:</h3>
            <ul className="lp-card-list">
              <li>Already sprays foam (lead sprayer/helper) or runs an adjacent trade (roofing, pole barns, framing, remodeling) and wants their own spray foam business</li>
              <li>Has <strong>$25,000 upfront</strong> plus <strong>$8,000–$12,000</strong> in separate working capital for first foam sets, PPE, and commercial insurance</li>
              <li>Owns a tow vehicle and has (or can source) a 10,000+ lb GVWR trailer or box truck</li>
              <li>Wants to work hard, learn the equipment inside and out, and build their own brand</li>
            </ul>
          </article>
          <article className="lp-card lp-card--not-fit">
            <h3 className="lp-card-title">Not a Fit If:</h3>
            <ul className="lp-card-list">
              <li>You are looking for passive income, a hands-off investment, or pre-booked jobs / handed-to-you leads</li>
              <li>Putting down $25,000 leaves $0 for chemical sets, insurance, and fuel</li>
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
            <summary className="lp-faq-summary">Is this a franchise?</summary>
            <p className="lp-faq-answer">
              No. You run under your own LLC and company name with zero permanent royalties. It is a temporary 1–3
              year equipment-and-coaching partnership with a fixed payoff cap.
            </p>
          </details>
          <details className="lp-faq-item">
            <summary className="lp-faq-summary">Why only one partner right now?</summary>
            <p className="lp-faq-answer">
              Building a custom rig, training you hands-on in our shop, and coaching you through your first jobs takes
              direct owner time. We are taking on one serious partner first rather than running a mass program.
            </p>
          </details>
          <details className="lp-faq-item">
            <summary className="lp-faq-summary">What is NOT included in the $25K entry?</summary>
            <p className="lp-faq-answer">
              Partner supplies their own trailer/truck (default BYOT build), tow vehicle, foam chemical sets, PPE,
              commercial insurance, and local ad spend. RFE machines are direct, serviceable workhorses without
              cellular gateways, auto pressure balancing, or Reactor Connect telemetry.
            </p>
          </details>
          <details className="lp-faq-item">
            <summary className="lp-faq-summary">How is the equipment secured during the 1–3 year payoff?</summary>
            <p className="lp-faq-answer">
              Every build is documented under a written Equipment Sale &amp; Security Agreement with a UCC-1 filing and
              required commercial equipment insurance naming RFE as loss payee until final payoff.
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
        <h2 id="lp-apply-title" className="lp-h2">Apply for the 1 Launch Partner Spot</h2>
        <p className="lp-subhead">Takes 60 seconds. Direct owner review — no sales call center.</p>

        {receipt ? (
          <div className="lp-confirmation" data-status={result?.status ?? 'local'}>
            <div className="lp-confirmation-heading">
              <span
                className={`lp-confirmation-icon ${isSent ? 'lp-icon--ok' : isError ? 'lp-icon--warn' : 'lp-icon--ok'}`}
                aria-hidden="true"
              >
                {isSent || !isError ? '✓' : '⚠'}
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
            <div className="lp-confirmation-actions">
              {isError && (
                <button
                  type="button"
                  className="lp-button lp-button--outline"
                  onClick={() => {
                    formRef.current?.reset();
                    setReceipt(null);
                  }}
                >
                  Edit details
                </button>
              )}
              <a href={`tel:${SALES_PHONE_TEL}`} className="lp-button lp-button--primary">
                Call {SALES_PHONE}
              </a>
            </div>
          </div>
        ) : (
          <form ref={formRef} onSubmit={submit} noValidate className="lp-form">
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
                    value="have-25k"
                    required
                  />
                  Have $25K + working capital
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
              <label className="lp-field-label">Trailer / Box Truck Status <span className="lp-required">*</span></label>
              <div role="radiogroup" aria-label="Trailer / Box Truck Status" className="lp-radio-tiles">
                <label className="lp-radio-tile">
                  <input
                    type="radio"
                    name="lp-trailer"
                    value="have-trailer"
                    required
                  />
                  I have a 10,000+ lb GVWR trailer/truck
                </label>
                <label className="lp-radio-tile">
                  <input
                    type="radio"
                    name="lp-trailer"
                    value="can-source"
                    required
                  />
                  I can source one
                </label>
                <label className="lp-radio-tile">
                  <input
                    type="radio"
                    name="lp-trailer"
                    value="discuss-turnkey"
                    required
                  />
                  Want to discuss turnkey trailer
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
              {busy ? 'Submitting…' : 'Request My Partner Call'}
            </button>
            <p className="lp-form-note">
              Prefer to talk right now?{' '}
              <a href={`tel:${SALES_PHONE_TEL}`} className="lp-link">
                Call {SALES_PHONE}
              </a>
            </p>
          </form>
        )}
      </section>

      {/* Sticky mobile bottom bar */}
      <nav className="lp-sticky-bar" aria-label="Launch partner actions">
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
      </nav>
    </section>
  );
}
