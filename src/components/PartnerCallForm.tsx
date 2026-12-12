import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import {
  buildLaunchPartnerPayload, getAppsScriptUrl, submitInfoRequest, type SubmissionResult,
} from '../utils/appsScriptClient';
import {
  generateReferenceCode, hasValidationErrors, validateLaunchPartnerForm, type LaunchPartnerFormInput,
} from '../utils/rfeLogic';

const packages = {
  'core-turnkey': 'Core · $24,950 upfront',
  'top-tier-rh500': 'Top-Tier RH500',
  discuss: 'Help me choose',
};
export type PackageId = keyof typeof packages;

const readiness: Record<string, string> = {
  'have-24950': 'Upfront funds and reserves ready',
  'ready-30days': 'Ready within 30 days',
  gathering: 'Still putting capital together',
  discuss: 'Discuss costs on the call',
};

type Request = LaunchPartnerFormInput & { turnkeyPackageInterest: PackageId };
type Props = { choice: PackageId | ''; choose: (choice: PackageId) => void };

function describe(input: Request) {
  return [
    ['Package', packages[input.turnkeyPackageInterest]],
    ['Readiness', readiness[input.capitalReadiness]],
    ['Name', input.name],
    ['Phone', input.phone],
    ['Email', input.email],
    ['Location', input.cityState],
    ['Experience', input.experience || 'None provided'],
  ];
}

export function PartnerCallForm({ choice, choose }: Props) {
  const [review, setReview] = useState<Request | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const connected = Boolean(getAppsScriptUrl());
  const core = choice === 'core-turnkey';
  const sent = result?.status === 'sent';
  const failed = result?.status === 'error';

  function edit() {
    setReview(null);
    setResult(null);
    setCopied(false);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLInputElement>('input:checked')?.focus());
  }

  useEffect(() => {
    if (review && review.turnkeyPackageInterest !== choice && !sent && !busy) edit();
  }, [choice, review, busy, sent]);

  useEffect(() => {
    if (review) {
      const title = panel.current?.querySelector('h3');
      title?.focus({ preventScroll: true });
      title?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [review, result]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!choice || review) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get('lp-' + name) ?? '').trim();
    const input: Request = {
      name: field('name'), email: field('email'), phone: field('phone'),
      cityState: field('citystate'), experience: field('experience'),
      capitalReadiness: field('capital'), turnkeyPackageInterest: choice,
    };
    const errors = validateLaunchPartnerForm(input);
    if (hasValidationErrors(errors)) {
      const ids = { name: 'name', email: 'email', phone: 'phone', cityState: 'citystate',
        capitalReadiness: 'capital', turnkeyPackageInterest: 'package' };
      const key = Object.keys(errors)[0] as keyof typeof ids;
      const control = form.querySelector<HTMLInputElement>('[name="lp-' + ids[key] + '"]');
      control?.setCustomValidity(errors[key] ?? '');
      control?.reportValidity();
      control?.setCustomValidity('');
      return;
    }
    setReview(input);
  }

  async function deliver() {
    if (!review || busy || sent) return;
    setBusy(true);
    try {
      const reference = result?.reference ?? generateReferenceCode('RFE-LP');
      setResult(await submitInfoRequest(buildLaunchPartnerPayload(review, reference)));
    } finally {
      setBusy(false);
    }
  }

  const details = review ? describe(review) : [];
  const summary = [
    'RFE partnership call request', 'Reference: ' + result?.reference,
    ...details.map(([key, value]) => key + ': ' + value),
  ].join('\n');

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      panel.current?.querySelector<HTMLTextAreaElement>('textarea[readonly]')?.select();
    }
  }

  return (
    <section id="partner-application" className="lp-apply" tabIndex={-1} aria-labelledby="lp-apply-title">
      <div className="page-shell lp-block lp-call">
        <div className="lp-invitation">
          <p className="lp-kicker">Talk to the shop</p>
          <h2 id="lp-apply-title">Request a <br />partnership call.</h2>
          <p>Tell us where you plan to work and what you already know. We’ll talk through the build, training and payment terms.</p>
          <a className="lp-more" href="tel:2604149691"><Phone size={18} /> 260-414-9691</a>
        </div>
        <div className="lp-panel" ref={panel}>
          <form hidden={Boolean(review)} onSubmit={prepare} className="lp-form">
            <fieldset>
              <legend>Which package interests you?</legend>
              {Object.entries(packages).map(([id, label]) => (
                <label className="lp-option" key={id}>
                  <input name="lp-package" type="radio" value={id} checked={choice === id}
                    onChange={() => choose(id as PackageId)} required />
                  {label}
                </label>
              ))}
            </fieldset>
            {choice && <>
              <p className="lp-budget">{core
                ? 'Payments on the remaining balance depend on sales and time over 12–48 months. Plan for another $8,000–$12,000 in working capital for foam, protective gear and insurance, plus a tow vehicle and local ad budget.'
                : 'We’ll discuss pricing, payment terms and the working capital you’ll need on the call.'}</p>
              <label>Startup funds
                <select name="lp-capital" key={choice} defaultValue="" required>
                  <option disabled value="">Select your situation</option>
                  {Object.entries(readiness).filter(([id]) => core ? id !== 'discuss' : id !== 'have-24950')
                    .map(([id, label]) => <option value={id} key={id}>{label}</option>)}
                </select>
              </label>
            </>}
            <div className="lp-contact">
              <label>Full name<input id="lp-name" name="lp-name" autoComplete="name" required minLength={2} maxLength={100} /></label>
              <label>Phone<input id="lp-phone" name="lp-phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
              <label>Email<input id="lp-email" name="lp-email" type="email" autoComplete="email" required maxLength={200} /></label>
              <label>City and state<input id="lp-citystate" name="lp-citystate" required maxLength={100} /></label>
            </div>
            <label>Trade experience or questions <span>(optional)</span>
              <textarea name="lp-experience" id="lp-experience" rows={3} maxLength={500} />
            </label>
            {!connected && <p className="lp-note">Online delivery is unavailable. Create a draft to copy, then call the shop.</p>}
            <button type="submit" className="button button--primary">Review details <ArrowRight size={18} /></button>
          </form>
          {review && (
            <div className="lp-summary" data-status={result?.status ?? 'review'}>
              <h3 tabIndex={-1}>{!result ? 'Review your request' : sent ? 'Request received' : failed ? 'Delivery unconfirmed' : 'Draft only · Not sent'}</h3>
              {result && <p className="lp-reference">Reference {result.reference}</p>}
              <p>{!result ? 'Check your details before continuing. You won’t be committing to a purchase.'
                : sent ? 'The shop has received your call request. This is an inquiry only.'
                : failed ? result.message
                : 'Copy your draft before leaving this page. Call the shop to discuss your plans.'}</p>
              <dl>{details.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
              {result && !sent && <>
                <textarea aria-label="Request details to copy" readOnly rows={4} value={summary} onFocus={e => e.currentTarget.select()} />
                <button className="button button--outline" onClick={copy}>{copied && <Check size={16} />}{copied ? 'Copied' : 'Copy details'}</button>
              </>}
              <div className="lp-actions">
                {!sent && <button className="button button--outline" disabled={busy} onClick={edit}>Edit details</button>}
                {(!result || failed) && <button className="button button--primary" disabled={busy} onClick={deliver}>
                  {busy ? 'Sending…' : failed ? 'Retry sending' : connected ? 'Send call request' : 'Create draft'}
                </button>}
                {result && <a href="tel:2604149691" className="lp-more">Call 260-414-9691</a>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
