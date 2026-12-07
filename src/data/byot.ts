import { formatPrice } from './comparisons';

export const rigPrices = {
  air: { name: 'RFE Air', byot: 25995, turnkey: 32995, hardware: 12385 },
  rh500: { name: 'RFE RH500', byot: 35995, turnkey: 42995, hardware: 23884 },
};
export const competitorPrices = { starter: 35995, highOutput: 64995 };
export const salesPhone = (import.meta.env.VITE_RFE_SALES_PHONE ?? '').trim();
export type Machine = keyof typeof rigPrices;
export type Configuration = 'byot' | 'turnkey' | 'hardware';
export interface RigSelection {
  machine: Machine;
  configuration: Configuration;
}
export const models: Machine[] = ['air', 'rh500'];
export const trailerSavings = rigPrices.air.turnkey - rigPrices.air.byot;
export const price = formatPrice;

export function packageLabel({ machine, configuration }: RigSelection) {
  const rig = rigPrices[machine];
  const mode = { byot: 'BYOT', turnkey: 'Turnkey 7x16', hardware: 'Hardware only' }[configuration];
  return `${mode} · ${rig.name} · ${price(rig[configuration])}${configuration === 'hardware' ? ' + install' : ''}`;
}
