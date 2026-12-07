import { RFE_SPRAY_GUN_PRICE } from '../data/equipment';
import { CARTRIDGE_GUNS, type CartridgeGun } from '../data/gunCost';

const wholeDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const dollarsAndCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatDollars = (amount: number) => wholeDollars.format(amount);
export const formatCents = (amount: number) => dollarsAndCents.format(amount);

export function bulkCartridgePrice(gun: CartridgeGun) {
  const pack = CARTRIDGE_GUNS[gun].packs[2];
  return pack.price / pack.quantity;
}

export function calculateGunCosts(gun: CartridgeGun, replacements: number, rigs: number, annualWearParts: number) {
  const gracoAnnual = replacements * bulkCartridgePrice(gun);
  const graco = { yearOne: rigs * (CARTRIDGE_GUNS[gun].price + gracoAnnual), threeYears: rigs * (CARTRIDGE_GUNS[gun].price + 3 * gracoAnnual) };
  const rfe = { yearOne: rigs * (RFE_SPRAY_GUN_PRICE + annualWearParts), threeYears: rigs * (RFE_SPRAY_GUN_PRICE + 3 * annualWearParts) };
  return { graco, rfe, savings: graco.threeYears - rfe.threeYears };
}
