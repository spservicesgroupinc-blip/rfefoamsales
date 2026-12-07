import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { buildQuoteRequestPayload, getAppsScriptUrl, submitInfoRequest } from '../utils/appsScriptClient';
import type { QuoteRequestPayload, SubmissionResult } from '../utils/appsScriptClient';
import { isValidPhone } from '../utils/rfeLogic';
import { models, packageLabel, price, rigPrices, type RigSelection } from '../data/byot';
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
    result: SubmissionResult;
  }>();
  const summary = receipt?.selection === selection ? receipt : undefined;
  useEffect(() => {
    if (summary) document.getElementById('quote-summary-title')?.focus({ preventScroll: true });
  }, [summary]);

  async function deliver(payload: QuoteRequestPayload) {
    setBusy(true);
    try {
      const result = await submitInfoRequest(payload);
      setReceipt({ selection, payload, result });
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
      'Vehicle: ' + value('vehicle'),
      'Install: ' + value('install'),
      fields.has('prep') && 'Trailer prep / insulation requested',
      fields.has('financing') && 'Commercial financing requested',
      value('dimensions') && 'Vehicle details: ' + value('dimensions'),
    ]
      .filter(Boolean)
      .join('\n');
    void deliver(
      buildQuoteRequestPayload(
        {
          name: value('name'),
          phone: value('phone'),
          email: value('email'),
          equipment: packageLabel(selection),
          notes,
        },
        'RFE-Q-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
        value('website'),
      ),
    );
  }

  const { machine, configuration } = selection;
  return (
    <section id="byot-quote" className="byot-quote" aria-labelledby="byot-quote-heading" tabIndex={-1}>
      <div className="page-shell">
        <p className="section-kicker">Shop quote</p>
        <h2 id="byot-quote-heading">Get your RFE BYOT quote.</h2>
        <form ref={formRef} hidden={Boolean(summary)} onSubmit={submit}>
          <fieldset disabled={busy} className="byot-fields">
            <legend className="sr-only">BYOT quote details</legend>
            <fieldset>
              <legend>RFE package</legend>
              <div className="byot-chips">
                {(['rh500', 'air'] as const).map((m) => (
                  <label key={m}>
                    <input
                      type="radio"
                      name="package"
                      checked={configuration === 'byot' && machine === m}
                      onChange={() => onSelect({ machine: m, configuration: 'byot' })}
                    />
                    RFE BYOT {m === 'air' ? 'Air' : 'RH500'} ({price(rigPrices[m].byot)})
                  </label>
                ))}
                {(['hardware', 'turnkey'] as const).map((mode) => (
                  <label key={mode}>
                    <input
                      type="radio"
                      name="package"
                      checked={configuration === mode}
                      onChange={() => onSelect({ machine, configuration: mode })}
                    />
                    {mode === 'hardware' ? 'RFE Hardware Only' : 'RFE Turnkey 7x16'}
                  </label>
                ))}
              </div>
            </fieldset>
            {configuration !== 'byot' && (
              <fieldset>
                <legend>Machine</legend>
                <div className="byot-chips">
                  {models.map((m) => (
                    <label key={m}>
                      <input
                        type="radio"
                        name="machine"
                        checked={m === machine}
                        onChange={() => onSelect({ machine: m, configuration })}
                      />
                      {rigPrices[m].name} · {price(rigPrices[m][configuration])}
                      {configuration === 'hardware' && ' + install'}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            {[
              {
                name: 'vehicle',
                title: 'Your vehicle',
                options: ['Enclosed Trailer', 'Box Truck', 'Cargo Van / Other'],
              },
              {
                name: 'install',
                title: 'Install method',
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
            <div className="byot-chips">
              <label>
                <input type="checkbox" name="prep" />
                Need trailer prep / insulation
              </label>
              <label>
                <input type="checkbox" name="financing" />
                Interested in financing
              </label>
            </div>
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
              <label>
                Trailer size / axle rating (optional)
                <input name="dimensions" maxLength={500} />
              </label>
            </div>
            <div className="request-honeypot" aria-hidden="true">
              <label>
                Website
                <input name="website" autoComplete="off" tabIndex={-1} />
              </label>
            </div>
            <button type="submit" className="button button--primary">
              {busy
                ? 'Preparing quote…'
                : getAppsScriptUrl()
                  ? 'Send RFE BYOT quote request'
                  : 'Prepare RFE BYOT quote request'}
            </button>
          </fieldset>
        </form>
        {summary && (
          <RequestSummary
            kind="quote"
            reference={summary.result.reference}
            details={[
              ['Name', summary.payload.name],
              ['Phone', summary.payload.phone],
              ['Email', summary.payload.email],
              ['Package', summary.payload.equipment],
              ['Rig details', summary.payload.notes],
            ]}
            deliveryStatus={summary.result.status}
            emailSent={summary.result.status === 'sent' && summary.result.emailSent}
            deliveryError={summary.result.status === 'error' ? summary.result.message : undefined}
            recipientEmail={summary.payload.email}
            isRetrying={busy}
            onRetrySend={() => void deliver(summary.payload)}
            onEdit={() => setReceipt(undefined)}
            onReset={() => {
              formRef.current?.reset();
              setReceipt(undefined);
              onSelect({ machine: 'rh500', configuration: 'byot' });
            }}
          />
        )}
      </div>
    </section>
  );
}
