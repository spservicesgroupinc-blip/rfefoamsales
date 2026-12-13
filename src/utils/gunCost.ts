import { RFE_SPRAY_GUN_PRICE } from '../data/equipment';

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatCents = (cents: number) => dollars.format(cents / 100);

export interface GunBudget {
  mode: 'keep' | 'new';
  otherPrice: string;
  otherParts: string;
  rfeParts: string;
  otherTime: string;
  rfeTime: string;
}

// Use integer cents so equivalent budgets always give an exact tie.
function cents(value: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return NaN;
  return Math.round(Number(value) * 100);
}

export function calculateGunCosts(input: GunBudget) {
  const purchase = input.mode === 'keep' ? 0 : cents(input.otherPrice);
  const other = purchase + 3 * (cents(input.otherParts) + cents(input.otherTime || '0'));
  const rfe = RFE_SPRAY_GUN_PRICE * 100 + 3 * (cents(input.rfeParts) + cents(input.rfeTime || '0'));
  if (!Number.isSafeInteger(other) || !Number.isSafeInteger(rfe)) return null;
  return { other, rfe, difference: other - rfe };
}
