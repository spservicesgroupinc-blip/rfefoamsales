import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AlertCircle, Check, Clipboard, ClipboardCheck, RefreshCw } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './RequestSections.css';

export type DeliveryStatus = 'sent' | 'local' | 'error';

export interface RequestDraft<Fields> {
  form: Fields;
  reference: string | null;
  isPrepared: boolean;
  deliveryStatus?: DeliveryStatus;
  emailSent?: boolean;
  deliveryError?: string | null;
}

interface FieldAttributes {
  id: string;
  required: boolean;
  'aria-invalid'?: true;
  'aria-describedby'?: string;
}

interface RequestFieldProps {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  wide?: boolean;
  children: (attributes: FieldAttributes) => ReactNode;
}

export function RequestField({ id, label, error, optional = false, wide = false, children }: RequestFieldProps) {
  const errorId = id + '-error';

  return (
    <div className={wide ? 'request-field request-field--wide' : 'request-field'}>
      <label htmlFor={id}>
        {label}
        {optional && <span>Optional</span>}
      </label>
      {children({
        id,
        required: !optional,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="request-field-error">
          <AlertCircle size={15} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

interface RequestPanelProps {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}

export function RequestPanel({ id, title, icon: Icon, children }: RequestPanelProps) {
  return (
    <div className="request-panel" id={id} tabIndex={-1}>
      <div className="request-panel-heading">
        <h3 id={id + '-title'}>{title}</h3>
        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

export function focusRequestElement(id: string, panelId?: string) {
  const frame = window.requestAnimationFrame(() => {
    const target = document.getElementById(id);
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) panel.scrollIntoView({ block: 'start' });
    target?.focus({ preventScroll: Boolean(panel) });
  });
  return () => window.cancelAnimationFrame(frame);
}

export function focusInvalidRequestField(form: HTMLFormElement) {
  window.requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
}

interface RequestSummaryProps {
  kind: 'quote' | 'service';
  reference: string;
  details: ReadonlyArray<readonly [label: string, value: string]>;
  deliveryStatus?: DeliveryStatus;
  emailSent?: boolean;
  recipientEmail?: string;
  deliveryError?: string | null;
  isRetrying?: boolean;
  onRetrySend?: () => void;
  onEdit: () => void;
  onReset: () => void;
}

export function RequestSummary({
  kind,
  reference,
  details,
  deliveryStatus = 'local',
  emailSent = false,
  recipientEmail,
  deliveryError,
  isRetrying = false,
  onRetrySend,
  onEdit,
  onReset,
}: RequestSummaryProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const manualCopy = useRef<HTMLTextAreaElement>(null);
  const copyText = [
    `RFE Foam Equipment — ${kind} request`,
    `Reference: ${reference}`,
    ...details.map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  useEffect(() => {
    if (copyStatus === 'manual') {
      manualCopy.current?.focus();
      manualCopy.current?.select();
    }
  }, [copyStatus]);

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('manual');
    }
  };

  const summaryHeading =
    deliveryStatus === 'sent'
      ? 'Request received'
      : deliveryStatus === 'error'
        ? 'Request saved locally'
        : 'Request ready to share';

  const summaryNote =
    deliveryStatus === 'sent'
      ? emailSent && recipientEmail
        ? `Your contact information was added to our log and a thank-you email was sent to ${recipientEmail}.`
        : 'Your contact information was logged with the RFE team.'
      : deliveryStatus === 'error'
        ? deliveryError || 'Could not send your request automatically. You can retry or copy your summary below.'
        : 'Copy these details to share with RFE. Automatic confirmation emails and Google Sheet logging activate once your Apps Script web app is connected.';

  return (
    <div className="request-summary" data-testid={`${kind}-confirmation`} data-delivery-status={deliveryStatus}>
      <div className="request-summary-heading">
        <span className={deliveryStatus === 'error' ? 'request-summary-icon request-summary-icon--warning' : 'request-summary-icon'}>
          {deliveryStatus === 'error' ? <AlertCircle size={20} aria-hidden="true" /> : <Check size={20} aria-hidden="true" />}
        </span>
        <div>
          <h4 id={`${kind}-summary-title`} tabIndex={-1}>{summaryHeading}</h4>
          <p>Reference {reference}</p>
        </div>
      </div>
      <p className={deliveryStatus === 'error' ? 'request-summary-note request-summary-note--error' : 'request-summary-note'}>
        {summaryNote}
      </p>
      <dl className="request-summary-details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {copyStatus === 'manual' && (
        <div className="request-field">
          <label htmlFor={`${kind}-copy-text`}>Select and copy your request</label>
          <textarea id={`${kind}-copy-text`} ref={manualCopy} readOnly rows={5} value={copyText} />
        </div>
      )}
      <div className="request-summary-actions">
        {deliveryStatus === 'error' && onRetrySend && (
          <button type="button" className="button button--primary" onClick={onRetrySend} disabled={isRetrying}>
            <RefreshCw size={17} aria-hidden="true" />
            {isRetrying ? 'Retrying…' : 'Retry sending'}
          </button>
        )}
        <button
          type="button"
          className={deliveryStatus === 'error' && onRetrySend ? 'button button--outline' : 'button button--primary'}
          onClick={copyRequest}
        >
          {copyStatus === 'copied' ? <ClipboardCheck size={17} aria-hidden="true" /> : <Clipboard size={17} aria-hidden="true" />}
          Copy request
        </button>
        <button type="button" className="button button--outline" onClick={onEdit}>Edit details</button>
        <button type="button" className="request-text-button" onClick={onReset}>Start another</button>
      </div>
      <p className="request-copy-status" role="status">{copyStatus === 'copied' && 'Request copied to your clipboard.'}</p>
    </div>
  );
}
