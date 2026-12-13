import { PARTNERSHIP_AREA, type LaunchPartnerFormInput, type QuoteFormInput, type ServiceFormInput } from './rfeLogic';

export interface QuoteRequestPayload {
  requestType: 'quote';
  reference: string;
  name: string;
  email: string;
  phone: string;
  equipment: string;
  notes: string;
  website?: string;
}

export interface ServiceRequestPayload {
  requestType: 'service';
  reference: string;
  name: string;
  email: string;
  phone: string;
  model: string;
  serviceType: string;
  issue: string;
  website?: string;
}

export interface LaunchPartnerRequestPayload extends QuoteRequestPayload {
  source: 'launch-partner-page';
}

export type InfoRequestPayload = QuoteRequestPayload | ServiceRequestPayload | LaunchPartnerRequestPayload;

export type SubmissionResult =
  | { status: 'sent'; reference: string; emailSent: boolean }
  | { status: 'local'; reference: string }
  | { status: 'error'; reference: string; message: string };

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

export function isValidAppsScriptUrl(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' &&
      ALLOWED_APPS_SCRIPT_HOSTS.has(parsed.hostname) &&
      parsed.pathname.length > 1
    );
  } catch {
    return false;
  }
}

export function getAppsScriptUrl(): string | null {
  const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
  const raw = env?.VITE_APPS_SCRIPT_URL?.trim();
  return isValidAppsScriptUrl(raw) ? raw! : null;
}

export function buildQuoteRequestPayload(
  form: QuoteFormInput,
  reference: string,
  honeypot = ''
): QuoteRequestPayload {
  return {
    requestType: 'quote',
    reference,
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    equipment: form.equipment.trim(),
    notes: form.notes.trim(),
    ...(honeypot && { website: honeypot }),
  };
}

export function buildServiceRequestPayload(
  form: ServiceFormInput,
  reference: string,
  honeypot = ''
): ServiceRequestPayload {
  return {
    requestType: 'service',
    reference,
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    model: form.model.trim(),
    serviceType: form.serviceType.trim(),
    issue: form.issue.trim(),
    ...(honeypot && { website: honeypot }),
  };
}

export function buildLaunchPartnerPayload(
  form: LaunchPartnerFormInput,
  reference: string,
  honeypot = ''
): LaunchPartnerRequestPayload {
  return {
    requestType: 'quote',
    reference,
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    equipment: form.turnkeyPackageInterest === 'top-tier-rh500'
      ? 'RFE RH500 Launch Partner'
      : form.turnkeyPackageInterest === 'core-turnkey'
        ? 'RFE Turnkey Launch Partner ($24,950 upfront)'
        : 'RFE Launch Partner consultation',
    notes: [
      'Source: launch-partner-page',
      'Applicant type: ' + form.applicantType,
      'Operating location: ' + form.cityState.trim(),
      form.eligibilityConfirmed && 'Applicant confirms they are ' + PARTNERSHIP_AREA + ' and willing to learn the business.',
      'Capital Readiness: ' + form.capitalReadiness,
      'Turnkey Package: ' + form.turnkeyPackageInterest,
      form.experience.trim() && 'Experience: ' + form.experience.trim(),
    ]
      .filter(Boolean)
      .join('\n'),
    ...(honeypot && { website: honeypot }),
    source: 'launch-partner-page',
  };
}

interface SubmitOptions {
  endpoint?: string | null;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

export async function submitInfoRequest(
  payload: InfoRequestPayload,
  options: SubmitOptions = {}
): Promise<SubmissionResult> {
  const endpoint = options.endpoint !== undefined ? options.endpoint : getAppsScriptUrl();

  if (!endpoint) {
    return { status: 'local', reference: payload.reference };
  }

  if (!isValidAppsScriptUrl(endpoint)) {
    return {
      status: 'error',
      reference: payload.reference,
      message: 'The configured Apps Script endpoint URL is invalid.',
    };
  }

  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), options.timeoutMs ?? 15000);

  try {
    // Google Apps Script Web Apps reject CORS preflight OPTIONS requests, so
    // sending JSON with text/plain uses a CORS simple request that executes doPost(e).
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        status: 'error',
        reference: payload.reference,
        message: 'Could not reach the request service right now. You can retry or copy your summary below.',
      };
    }

    let data: { ok?: boolean; reference?: string; emailSent?: boolean; error?: string } | null = null;
    try {
      data = await response.json();
    } catch {
      return {
        status: 'error',
        reference: payload.reference,
        message: 'Received an unexpected response from the request service. Please retry or copy your summary below.',
      };
    }

    if (!data?.ok) {
      return {
        status: 'error',
        reference: payload.reference,
        message: data?.error || 'Unable to log your request right now. Please retry or copy your summary below.',
      };
    }

    return {
      status: 'sent',
      reference: data.reference || payload.reference,
      emailSent: Boolean(data.emailSent),
    };
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === 'AbortError';
    return {
      status: 'error',
      reference: payload.reference,
      message: isTimeout
        ? 'The request timed out before finishing. You can retry or copy your summary below.'
        : 'Could not send your request automatically. You can retry or copy your summary below.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
