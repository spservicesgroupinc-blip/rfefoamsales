import { EQUIPMENT_CATALOG, EquipmentCategory, EquipmentItem, PURCHASE_APPLICATION_OPTION, STARTER_HYDRAULIC_BUNDLE } from '../data/equipment';

export function isPurchaseApplicationEquipment(equipment: string): boolean {
  return equipment === PURCHASE_APPLICATION_OPTION
    || equipment === STARTER_HYDRAULIC_BUNDLE.name
    || equipment === 'Custom rig with RFE trailer'
    || EQUIPMENT_CATALOG.some(item => item.category === 'proportioners' && item.quoteOption === equipment);
}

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
    errors.email = 'Enter a valid email address for your confirmation.';
  }

  if (trimmedPhone && !isValidPhone(trimmedPhone)) {
    errors.phone = 'Enter a valid 10-digit phone number or leave blank.';
  }

  if (!input.equipment.trim()) {
    errors.equipment = 'Select the equipment you need.';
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

export const PROJECT_TYPES = ['My own property', 'My existing business', 'A new spray foam business'] as const;

export interface LaunchPartnerFormInput {
  projectType: string;
  projects: string;
  cityState: string;
  power: string;
  experience: string;
  goals: string;
  training: boolean;
  name: string;
  email: string;
  phone: string;
}

type LaunchPartnerFormErrors = Partial<Record<keyof LaunchPartnerFormInput, string>>;

export function validateLaunchPartnerForm(input: LaunchPartnerFormInput): LaunchPartnerFormErrors {
  const errors: LaunchPartnerFormErrors = {};
  if (!PROJECT_TYPES.some(type => type === input.projectType)) errors.projectType = 'Choose how you plan to use the rig.';
  if (input.projects.trim().length < 10) errors.projects = 'Describe a building or job you have in mind in at least 10 characters.';
  if (input.cityState.trim().length < 2) errors.cityState = 'Enter the project city and state.';
  if (input.name.trim().length < 2) errors.name = 'Enter your name or company contact.';
  if (!isValidPhone(input.phone)) errors.phone = 'Enter a phone number with 10 to 15 digits.';
  if (!isValidEmail(input.email)) errors.email = 'Enter a valid email address for your application.';
  if (!input.training) errors.training = 'Confirm you’re willing to complete hands-on training.';
  return errors;
}

// Use the same plain-language answers in the review, copied draft and shop log.
export function projectDetails(input: LaunchPartnerFormInput) {
  return [
    ['Rig use', input.projectType],
    ['Projects', input.projects.trim()],
    ['Location', input.cityState.trim()],
    ['Site power', input.power.trim() || 'To discuss'],
    ['Experience', input.experience.trim() || 'To discuss'],
    ['Goals', input.goals.trim() || 'To discuss'],
    ['Training', input.training ? 'Willing to complete hands-on training' : 'Unconfirmed'],
  ];
}
