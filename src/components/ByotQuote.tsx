import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { buildPurchaseApplicationPayload, getAppsScriptUrl, submitInfoRequest } from '../utils/appsScriptClient';
import type { QuoteRequestPayload, SubmissionResult } from '../utils/appsScriptClient';
import { generateReferenceCode, isValidPhone } from '../utils/rfeLogic';
import { configurations, machineNames, models, modes, packageLabel, type RigSelection } from '../data/byot';
import { RequestSummary } from './RequestFields';

interface Props {
  selection: RigSelection;
  onSelect: (choice: RigSelection) => void;
}

export function ByotQuote({ selection, onSelect }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<{
    selection: RigSelection;
    payload: QuoteRequestPayload;
    /** The applicant’s own answers, without the shop’s review notes in the payload. */
    rigDetails: string;
    result: SubmissionResult;
  }>();
  const summary = receipt?.selection === selection ? receipt : undefined;
  useEffect(() => {
    if (summary) document.getElementById('quote-summary-title')?.focus();
  }, [summary]);

  async function deliver(payload: QuoteRequestPayload, rigDetails: string) {
    setBusy(true);
    try {
      const result = await submitInfoRequest(payload);
      setReceipt({ selection, payload, rigDetails, result });
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const value = (name: string) => String(fields.get(name) ?? '').trim();
    const notes = [
      fields.has('vehicle') && 'Vehicle: ' + value('vehicle'),
      fields.has('install') && 'Install: ' + value('install'),
      fields.has('prep') && 'Trailer prep / insulation requested',
      value('dimensions') && 'Vehicle details: ' + value('dimensions'),
      value('customization') && 'Build requests: ' + value('customization'),
    ]
      .filter(Boolean)
      .join('\n');
    void deliver(
      buildPurchaseApplicationPayload(
        {
          name: value('name'),
          phone: value('phone'),
          email: value('email'),
          equipment: packageLabel(selection),
          notes,
        },
        generateReferenceCode('RFE-Q'),
        value('website'),
      ),
      notes,
    );
  }

  const { machine, configuration } = selection;
  return (
    <section id="byot-quote" className="byot-quote" aria-labelledby="byot-quote-heading" tabIndex={-1}>
      <div className="page-shell">
        <p className="section-kicker">Equipment application</p>
        <h2 id="byot-quote-heading">Which setup are you considering?</h2>
        <p>We’ll review your equipment choices with you. Rig and proportioner purchases require RFE approval and hands-on training.</p>
        <form ref={formRef} hidden={Boolean(summary)} onSubmit={submit}>
          <fieldset disabled={busy} className="byot-fields">
            <legend className="sr-only">Equipment application details</legend>
            <fieldset>
              <legend>RFE package</legend>
              <div className="byot-chips">
                {modes.map(mode => (
                  <label key={mode}>
                    <input type="radio" name="package" checked={configuration === mode}
                      onChange={() => onSelect({ machine, configuration: mode })} />
                    {configurations[mode]}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Machine</legend>
              <div className="byot-chips">
                {models.map(m => (
                  <label key={m}>
                    <input type="radio" name="machine" required checked={machine === m}
                      onChange={() => onSelect({ machine: m, configuration })} />
                    {machineNames[m]}
                  </label>
                ))}
              </div>
            </fieldset>
            {configuration === 'byot' && [
              {
                name: 'vehicle',
                title: 'Your vehicle',
                options: ['Enclosed Trailer', 'Box Truck', 'Cargo Van / Other'],
              },
              {
                name: 'install',
                title: 'How would you like the equipment installed?',
                options: ['Drop Off at RFE Shop', 'Ship Drop-In Skid'],
              },
            ].map((group) => (
              <fieldset key={group.name}>
                <legend>{group.title}</legend>
                <div className="byot-chips">
                  {group.options.map((option) => (
                    <label key={option}>
                      <input required type="radio" name={group.name} value={option} />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <div className="byot-inputs">
              <label>
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  pattern=".*\S.*\S.*"
                />
              </label>
              <label>
                Phone
                <input
                  required
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={40}
                  onInput={(event) =>
                    event.currentTarget.setCustomValidity(
                      isValidPhone(event.currentTarget.value)
                        ? ''
                        : 'Enter a phone number with 10 to 15 digits.',
                    )
                  }
                />
              </label>
              <label>
                Email
                <input required name="email" type="email" autoComplete="email" maxLength={200} />
              </label>
            </div>
            {configuration !== 'hardware' && <details className="byot-more">
              <summary>Add more details (optional)</summary>
              {configuration === 'byot' && (
                <div className="byot-chips">
                  <label><input type="checkbox" name="prep" />Include trailer prep or insulation in my quote</label>
                </div>
              )}
              <div className="byot-inputs">
                {configuration === 'byot' && <label>
                  Vehicle dimensions and axle ratings
                  <input name="dimensions" maxLength={500} />
                </label>}
                <label>
                  Power setup and custom requests
                  <input name="customization" maxLength={500} />
                </label>
              </div>
            </details>}
            <div className="request-honeypot" aria-hidden="true">
              <label>
                Website
                <input name="website" autoComplete="off" tabIndex={-1} />
              </label>
            </div>
            {!getAppsScriptUrl() && <p>Online submission is unavailable. You can copy your draft and call the shop to apply.</p>}
            <button type="submit" className="button button--primary">
              {busy
                ? 'Sending application…'
                : getAppsScriptUrl()
                  ? 'Submit application'
                  : 'Create draft only'}
            </button>
          </fieldset>
        </form>
        {summary && (
          <RequestSummary
            kind="quote"
            application
            reference={summary.result.reference}
            details={[
              ['Name', summary.payload.name],
              ['Phone', summary.payload.phone],
              ['Email', summary.payload.email],
              ['Package', summary.payload.equipment],
              ...(summary.rigDetails ? [['Rig details', summary.rigDetails] as [string, string]] : []),
            ]}
            deliveryStatus={summary.result.status}
            emailSent={summary.result.status === 'sent' && summary.result.emailSent}
            deliveryError={summary.result.status === 'error' ? summary.result.message : undefined}
            recipientEmail={summary.payload.email}
            isRetrying={busy}
            onRetrySend={() => void deliver(summary.payload, summary.rigDetails)}
            onEdit={() => setReceipt(undefined)}
            onReset={() => {
              formRef.current?.reset();
              setReceipt(undefined);
              onSelect({ configuration: 'byot' });
            }}
          />
        )}
      </div>
    </section>
  );
}
