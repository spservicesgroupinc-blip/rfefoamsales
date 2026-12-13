import { EQUIPMENT_CATALOG, EquipmentCategory, EquipmentItem } from '../data/equipment';

export interface QuoteFormInput {
  name: string;
  email: string;
  phone: string;
  equipment: string;
  notes: string;
}

export interface QuoteFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  equipment?: string;
}

export interface ServiceFormInput {
  name: string;
  phone: string;
  email: string;
  model: string;
  serviceType: string;
  issue: string;
}

export interface ServiceFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  model?: string;
  serviceType?: string;
  issue?: string;
}

export function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || /[\r\n,;]/.test(trimmed)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateQuoteForm(input: QuoteFormInput): QuoteFormErrors {
  const errors: QuoteFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPhone = input.phone.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Enter your name or company contact.';
  }

  if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Enter a valid email address for your quote confirmation.';
  }

  if (trimmedPhone && !isValidPhone(trimmedPhone)) {
    errors.phone = 'Enter a valid 10-digit phone number or leave blank.';
  }

  if (!input.equipment.trim()) {
    errors.equipment = 'Select the equipment you need quoted.';
  }

  return errors;
}

export function validateServiceForm(input: ServiceFormInput): ServiceFormErrors {
  const errors: ServiceFormErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Enter your contact name.';
  }

  if (!isValidPhone(input.phone)) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!isValidEmail(input.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (input.model.trim().length < 2) {
    errors.model = 'Specify your machine or gun model.';
  }

  if (!input.serviceType.trim()) {
    errors.serviceType = 'Select a service category.';
  }

  if (input.issue.trim().length < 10) {
    errors.issue = 'Describe the issue or maintenance needed (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: QuoteFormErrors | ServiceFormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function filterEquipment(
  items: EquipmentItem[],
  category: EquipmentCategory
): EquipmentItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function generateReferenceCode(prefix: 'RFE-Q' | 'RFE-S' | 'RFE-LP'): string {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return prefix + '-' + Array.from(bytes, n => n.toString(16).padStart(2, '0')).join('').toUpperCase();
}

export function getEquipmentById(id: string): EquipmentItem | undefined {
  return EQUIPMENT_CATALOG.find((item) => item.id === id);
}

/* ------------------------------------------------------------------ */
/*  Launch Partner application form                                   */
/* ------------------------------------------------------------------ */

export const PARTNERSHIP_AREA = 'within 80 miles of Fort Wayne, Indiana';

export interface LaunchPartnerFormInput {
  applicantType: string;
  eligibilityConfirmed: boolean;
  name: string;
  email: string;
  phone: string;
  cityState: string;
  capitalReadiness: string;
  turnkeyPackageInterest: string;
  experience: string;
}

export interface LaunchPartnerFormErrors {
  applicantType?: string;
  eligibilityConfirmed?: string;
  name?: string;
  email?: string;
  phone?: string;
  cityState?: string;
  capitalReadiness?: string;
  turnkeyPackageInterest?: string;
}

export function validateLaunchPartnerForm(input: LaunchPartnerFormInput): LaunchPartnerFormErrors {
  const errors: LaunchPartnerFormErrors = {};

  if (input.applicantType !== 'Individual' && input.applicantType !== 'Group') {
    errors.applicantType = 'Choose individual or group.';
  }

  if (!input.eligibilityConfirmed) {
    errors.eligibilityConfirmed = 'Confirm your location and willingness to learn.';
  }

  if (input.name.trim().length < 2) {
    errors.name = 'Enter your name or company contact.';
  }

  if (!isValidEmail(input.email.trim())) {
    errors.email = 'Enter a valid email address for your application.';
  }

  if (!isValidPhone(input.phone.trim())) {
    errors.phone = 'Enter a phone number with 10 to 15 digits.';
  }

  if (input.cityState.trim().length < 2) {
    errors.cityState = 'Enter your city and state.';
  }

  if (!input.capitalReadiness) {
    errors.capitalReadiness = 'Select your capital readiness.';
  }

  if (!input.turnkeyPackageInterest) {
    errors.turnkeyPackageInterest = 'Select your turnkey package interest.';
  }

  return errors;
}
