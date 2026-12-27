import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  buildLaunchPartnerPayload, getAppsScriptUrl, submitInfoRequest, type SubmissionResult,
} from '../utils/appsScriptClient';
import {
  PROJECT_TYPES, projectDetails, generateReferenceCode, hasValidationErrors, validateLaunchPartnerForm, type LaunchPartnerFormInput,
} from '../utils/rfeLogic';

export function PartnerApplicationForm({ children }: { children: ReactNode }) {
  const [review, setReview] = useState<LaunchPartnerFormInput | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const connected = Boolean(getAppsScriptUrl());
  const sent = result?.status === 'sent';
  const failed = result?.status === 'error';

  function edit() {
    setReview(null);
    setResult(null);
    setCopied(false);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLInputElement>('input:checked')?.focus());
  }

  useEffect(() => {
    if (review) {
      const title = panel.current?.querySelector('h3');
      title?.focus({ preventScroll: true });
      title?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [review, result]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (review) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get('lp-' + name) ?? '').trim();
    const input: LaunchPartnerFormInput = {
      projectType: field('projectType'), projects: field('projects'), cityState: field('cityState'),
      power: field('power'), experience: field('experience'), goals: field('goals'),
      name: field('name'), email: field('email'), phone: field('phone'), training: data.has('lp-training'),
    };
    const errors = validateLaunchPartnerForm(input);
    if (hasValidationErrors(errors)) {
      const key = Object.keys(errors)[0] as keyof LaunchPartnerFormInput;
      const control = form.querySelector<HTMLInputElement | HTMLTextAreaElement>('[name="lp-' + key + '"]');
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

  const details = review ? [
    ...projectDetails(review), ['Name', review.name], ['Phone', review.phone], ['Email', review.email],
  ] : [];
  const summary = [
    'RFE starter rig partnership application', 'Reference: ' + result?.reference,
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
        {children}
        <div className="lp-panel" ref={panel}>
          <form hidden={Boolean(review)} onSubmit={prepare} className="lp-form">
            <fieldset>
              <legend>How will you use the rig?</legend>
              {PROJECT_TYPES.map(type => (
                <label className="lp-option" key={type}>
                  <input name="lp-projectType" type="radio" value={type} required />
                  {type}
                </label>
              ))}
            </fieldset>
            <label>What projects are you planning?
              <textarea name="lp-projects" required minLength={10} maxLength={700} rows={4}
                placeholder="What would you like to insulate? Include rough dimensions or upcoming jobs if you know them." />
            </label>
            <label>Project city and state<input name="lp-cityState" required minLength={2} maxLength={100} /></label>
            <fieldset>
              <legend>How can we reach you?</legend>
              <div className="lp-contact">
                <label>Name<input name="lp-name" autoComplete="name" required minLength={2} maxLength={100} /></label>
                <label>Phone<input name="lp-phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
                <label className="lp-email">Email<input name="lp-email" type="email" autoComplete="email" required maxLength={200} /></label>
              </div>
            </fieldset>
            <details className="lp-more-details">
              <summary>Add more details (optional)</summary>
              <label>What power is available at the jobsite?<input name="lp-power" maxLength={100} placeholder="Voltage and amperage, if known" /></label>
              <label>What experience do you have with spray foam or other trades?
                <input name="lp-experience" maxLength={300} placeholder="For example, carpentry, insulation or equipment repair" />
              </label>
              <label>What would you like to accomplish?
                <textarea name="lp-goals" rows={2} maxLength={400} />
              </label>
            </details>
            <label className="lp-option">
              <input name="lp-training" type="checkbox" required />
              I’m willing to complete hands-on equipment training with RFE.
            </label>
            {!connected && <p className="lp-note">Online submission is unavailable. You can prepare a draft, then call the shop for help submitting it.</p>}
            <button type="submit" className="button button--primary">Review application <ArrowRight size={18} /></button>
          </form>
          {review && (
            <div className="lp-summary" data-status={result?.status ?? 'review'}>
              <h3 tabIndex={-1}>{!result ? 'Review your application' : sent ? 'Application received' : failed ? 'Delivery unconfirmed' : 'Draft only · Not sent'}</h3>
              {result && <p className="lp-reference">Reference {result.reference}</p>}
              <p>{!result ? 'Check your contact information and project details.'
                : sent ? 'Thanks for applying. Your application is awaiting review. If the partnership looks like a fit for your projects and location, we’ll contact you for an interview.'
                : failed ? result.message
                : 'Copy your draft before leaving this page. Call the shop for help submitting your application.'}</p>
              <dl>{details.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
              {result && !sent && <>
                <textarea aria-label="Application details to copy" readOnly rows={4} value={summary} onFocus={e => e.currentTarget.select()} />
                <button className="button button--outline" onClick={copy}>{copied && <Check size={16} />}{copied ? 'Copied' : 'Copy details'}</button>
              </>}
              <div className="lp-actions">
                {!sent && <button className="button button--outline" disabled={busy} onClick={edit}>Edit details</button>}
                {(!result || failed) && <button className="button button--primary" disabled={busy} onClick={deliver}>
                  {busy ? 'Sending…' : failed ? 'Retry sending' : connected ? 'Submit application' : 'Create draft'}
                </button>}
                {result && <a href="tel:3174266473" className="lp-more">Call 317-426-6473</a>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
