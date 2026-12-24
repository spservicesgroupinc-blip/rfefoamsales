import { useLayoutEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { QUOTE_EQUIPMENT_OPTIONS } from '../data/equipment';
import { MagneticButton } from '../motion/PointerEffects';
import { buildPurchaseApplicationPayload, buildQuoteRequestPayload, getAppsScriptUrl, submitInfoRequest } from '../utils/appsScriptClient';
import { generateReferenceCode, hasValidationErrors, isPurchaseApplicationEquipment, validateQuoteForm } from '../utils/rfeLogic';
import type { QuoteFormErrors, QuoteFormInput } from '../utils/rfeLogic';
import { focusInvalidRequestField, focusRequestElement, RequestField, RequestPanel, RequestSummary } from './RequestFields';
import type { RequestDraft } from './RequestFields';

interface QuoteRequestSectionProps {
  selection: { option: string } | null;
}

const emptyQuote: QuoteFormInput = {
  name: '',
  email: '',
  phone: '',
  equipment: '',
  notes: '',
};

export function QuoteRequestSection({ selection }: QuoteRequestSectionProps) {
  const [draft, setDraft] = useState<RequestDraft<QuoteFormInput>>({ form: emptyQuote, reference: null, isPrepared: false });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const { form, reference, isPrepared, deliveryStatus, emailSent, deliveryError } = draft;
  const hasEndpoint = Boolean(getAppsScriptUrl());
  const comparisonOption = selection?.option;
  const application = isPurchaseApplicationEquipment(form.equipment);

  useLayoutEffect(() => {
    if (!selection) return;
    setDraft((current) => ({
      form: { ...(current.isPrepared ? emptyQuote : current.form), equipment: selection.option },
      reference: current.isPrepared ? null : current.reference,
      isPrepared: false,
      deliveryStatus: undefined,
      emailSent: undefined,
      deliveryError: null,
    }));
    setErrors((current) => ({ ...current, equipment: undefined }));
    return focusRequestElement('quote-name', 'quote-form');
  }, [selection]);

  function updateField(field: keyof QuoteFormInput, value: string) {
    setDraft((current) => ({ ...current, form: { ...current.form, [field]: value } }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function dispatchQuote(trimmedForm: QuoteFormInput, refCode: string) {
    setIsSubmitting(true);
    try {
      const buildPayload = isPurchaseApplicationEquipment(trimmedForm.equipment) ? buildPurchaseApplicationPayload : buildQuoteRequestPayload;
      const payload = buildPayload(trimmedForm, refCode, honeypot);
      const result = await submitInfoRequest(payload);
      setDraft({
        form: trimmedForm,
        reference: result.reference,
        isPrepared: true,
        deliveryStatus: result.status,
        emailSent: result.status === 'sent' ? result.emailSent : false,
        deliveryError: result.status === 'error' ? result.message : null,
      });
      focusRequestElement('quote-summary-title');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateQuoteForm(form);
    setErrors(nextErrors);
    if (hasValidationErrors(nextErrors)) {
      focusInvalidRequestField(event.currentTarget);
      return;
    }

    const trimmedForm: QuoteFormInput = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      equipment: form.equipment,
      notes: form.notes.trim(),
    };
    const refCode = reference ?? generateReferenceCode('RFE-Q');

    await dispatchQuote(trimmedForm, refCode);
  }

  async function retryQuote() {
    if (!reference || isSubmitting) return;
    await dispatchQuote(form, reference);
  }

  function editQuote() {
    setDraft((current) => ({ ...current, isPrepared: false }));
    focusRequestElement('quote-name', 'quote-form');
  }

  function resetQuote() {
    setDraft({ form: { ...emptyQuote, equipment: selection?.option ?? emptyQuote.equipment }, reference: null, isPrepared: false });
    setErrors({});
    setHoneypot('');
    focusRequestElement('quote-name', 'quote-form');
  }

  const quoteDetails: [string, string][] = [
    ['Name or company', form.name],
    ['Email address', form.email],
  ];
  if (form.phone) quoteDetails.push(['Phone number', form.phone]);
  quoteDetails.push(['Equipment', form.equipment]);
  if (form.notes) quoteDetails.push(['Project details', form.notes]);

  return (
    <section className="quote-request-section section-space" aria-labelledby="quote-section-title">
      <div className="page-shell request-layout">
        <div className="request-intro">
          <p className="section-kicker">{application ? 'Equipment application' : 'Direct shop pricing'}</p>
          <h2 id="quote-section-title" className="section-title">{application ? 'Tell us about your work.' : 'Know the cost before you commit.'}</h2>
          <p className="section-intro">
            {application
              ? 'We review each application individually. Rig and proportioner purchases require approval and training; arrangements are discussed with you.'
              : 'Tell us what you plan to spray. Include hose length and site voltage if you know them. We’ll put the equipment and price in writing.'}
          </p>
        </div>

        <RequestPanel id="quote-form" title={application ? 'Apply to purchase' : 'Request a quote'} icon={FileText}>
          {isPrepared && reference ? (
            <RequestSummary
              kind="quote"
              application={application}
              reference={reference}
              details={quoteDetails}
              deliveryStatus={deliveryStatus}
              emailSent={emailSent}
              recipientEmail={form.email}
              deliveryError={deliveryError}
              isRetrying={isSubmitting}
              onRetrySend={retryQuote}
              onEdit={editQuote}
              onReset={resetQuote}
            />
          ) : (
            <form onSubmit={submitQuote} aria-labelledby="quote-form-title" noValidate className="request-form">
              <div className="request-honeypot" aria-hidden="true">
                <label htmlFor="quote-website">Website</label>
                <input
                  id="quote-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>
              <RequestField id="quote-name" label="Name or company" error={errors.name}>
                {(attributes) => (
                  <input {...attributes} name="name" autoComplete="name" value={form.name}
                    onChange={(event) => updateField('name', event.target.value)} />
                )}
              </RequestField>
              <RequestField id="quote-email" label="Email address" error={errors.email}>
                {(attributes) => (
                  <input {...attributes} name="email" type="email" autoComplete="email" value={form.email}
                    onChange={(event) => updateField('email', event.target.value)} />
                )}
              </RequestField>
              <RequestField id="quote-phone" label="Phone number" error={errors.phone} optional>
                {(attributes) => (
                  <input {...attributes} name="phone" type="tel" autoComplete="tel" value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)} />
                )}
              </RequestField>
              <RequestField id="quote-equipment" label="Equipment needed" error={errors.equipment}>
                {(attributes) => (
                  <select {...attributes} name="equipment" value={form.equipment}
                    onChange={(event) => updateField('equipment', event.target.value)}>
                    <option value="">Choose equipment</option>
                    {QUOTE_EQUIPMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                    {comparisonOption && !QUOTE_EQUIPMENT_OPTIONS.some((option) => option === comparisonOption) && (
                      <option>{comparisonOption}</option>
                    )}
                  </select>
                )}
              </RequestField>
              <RequestField id="quote-notes" label="Project details" optional wide>
                {(attributes) => (
                  <textarea {...attributes} name="notes" rows={3} value={form.notes}
                    placeholder={application ? 'Your projects, experience and equipment needs' : 'Hose length, voltage, or rig details'}
                    onChange={(event) => updateField('notes', event.target.value)} />
                )}
              </RequestField>
              <div className="request-form-actions">
                  <MagneticButton className="button button--primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending request…' : application ? (hasEndpoint ? 'Submit application' : 'Create application draft') : hasEndpoint ? 'Submit quote request' : 'Create quote draft'}
                  <ArrowUpRight size={17} aria-hidden="true" />
                  </MagneticButton>
                <p>
                  {application
                    ? hasEndpoint ? 'Submitting an application does not confirm approval.' : 'This form creates a draft only. Copy it or call the shop to apply.'
                    : hasEndpoint ? 'Send your equipment details to the shop for a written quote.' : 'This form creates a draft only. Copy it or call the shop to request a quote.'}
                </p>
              </div>
            </form>
          )}
        </RequestPanel>
      </div>
    </section>
  );
}
