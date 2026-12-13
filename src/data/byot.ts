import { formatPrice } from './comparisons';

export const byotStartingPrice = formatPrice(25995);
export const salesPhone = (import.meta.env.VITE_RFE_SALES_PHONE ?? '').trim() || '260-414-9691';
export const models = ['air', 'rh500'] as const;
export type Machine = typeof models[number];
export const machineNames = { air: 'RFE Air', rh500: 'RFE RH500' };
export const configurations = {
  byot: 'Bring your own truck or trailer',
  turnkey: 'Custom rig with RFE trailer',
  hardware: 'Hardware only',
};
export type Configuration = keyof typeof configurations;
export const modes = Object.keys(configurations) as Configuration[];
export interface RigSelection {
  machine?: Machine;
  configuration: Configuration;
}

export function packageLabel({ machine, configuration }: RigSelection) {
  return [configurations[configuration], machine && machineNames[machine]].filter(Boolean).join(' · ');
}
