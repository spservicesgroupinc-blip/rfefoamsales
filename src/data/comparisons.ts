import { CARTRIDGE_GUNS } from './gunCost';
import { DIRECT_RETAIL, EQUIPMENT_CATALOG } from './equipment';

export interface ComparisonSpec {
  label: string;
  rfe: string;
  competitor: string;
  /** True when the RFE figure is the stronger one. */
  rfeWins?: boolean;
}

export interface Comparison {
  slug: string;
  category: 'Machine' | 'Gun' | 'Hose';
  title: string;
  /** What each price covers, so unequal kits aren’t compared as equals. */
  priceNote: string;
  /** Labels shown before “See full details”. Include rows where the competitor is stronger. */
  keySpecs: string[];
  priceBasis?: string;
  rfe: {
    name: string;
    model: string;
    price?: number;
    image?: string;
    imageAlt?: string;
  };
  competitor: {
    name: string;
    brand: string;
    model: string;
    price: number;
    image: string;
    imageAlt: string;
    sourceUrl: string;
  };
  equipmentId: string;
  savings?: number;
  specs: ComparisonSpec[];
  rfeAdvantages: string[];
  competitorNotes: string[];
}

const money = (value: number) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export const formatPrice = money;

const a25Price = 20970;
const h30Price = 42370;
const st1Price = 3800;
const xceleratorPrice = 9560;

const comparisonDetails: Omit<Comparison, 'equipmentId' | 'savings'>[] = [
  {
    slug: 'rfe-air-machine-vs-graco-a-25',
    priceNote: 'Machine only. Hose, gun and transfer pumps are separate.',
    keySpecs: ['Max output', 'Max fluid pressure', 'Max hose length', 'Support'],
    category: 'Machine',
    title: 'RFE Air Machine vs Graco A-25',
    rfe: {
      name: 'RFE Air Machine',
      model: 'RFE-AIR',
      image: '/assets/compare/rfe-r10-air-machine.jpg',
      imageAlt: 'Blue RFE R10 Air Proportioner with pressure gauges and a wheeled frame',
    },
    competitor: {
      name: 'Graco A-25 With Data Trak & Wheels',
      brand: 'Graco',
      model: '262614',
      price: a25Price,
      image: '/assets/compare/graco-a25.jpg',
      imageAlt: 'Graco A-25 spray foam proportioner with Data Trak and wheels',
      sourceUrl: 'https://christianfab.com/graco-a-25-with-data-trak-wheels/',
    },
    specs: [
      { label: 'Drive', rfe: 'Air-driven', competitor: 'Air-driven' },
      { label: 'Max output', rfe: 'Up to 25 lb/min', competitor: '25 lb/min' },
      { label: 'Max fluid pressure', rfe: '2,000 PSI', competitor: '2,000 PSI' },
      { label: 'Heater', rfe: '6 kW', competitor: '6 kW' },
      { label: 'Max hose length', rfe: '210 ft', competitor: '210 ft' },
      { label: 'Max fluid temperature', rfe: '190°F', competitor: '190°F' },
      { label: 'Power', rfe: '230V, 1-ph or 3-ph', competitor: '1-ph 40A or 3-ph 32A, 230V' },
      { label: 'Support', rfe: 'Direct from RFE', competitor: 'Dealer network' },
    ],
    rfeAdvantages: ['Same 25 lb/min class', 'Buy directly from RFE', 'Comes with rebuild parts'],
    competitorNotes: [
      'Graco Reactor A-25, machine only (SKU 262614). Hose and gun sold separately.',
      'ES2614 package adds a 50 ft heated hose and 10 ft whip.',
      'Air consumption listed at 28 scfm at 100 PSI.',
    ],
  },
  {
    slug: 'rh500-vs-graco-reactor-3-h-30-pro',
    priceNote: 'Machine only. Hose, gun and transfer pumps are separate.',
    keySpecs: ['Output class', 'Pressure class', 'Controls', 'Connectivity'],
    category: 'Machine',
    title: 'RFE RH500 vs Graco Reactor 3 H-30 PRO',
    rfe: {
      name: 'RFE RH500 Hydraulic Machine',
      model: 'RH500-HYD',
      imageAlt: 'RFE RH500 hydraulic proportioner with touchscreen control panel and dual pressure gauges',
    },
    competitor: {
      name: 'Graco Reactor 3 H-30 PRO',
      brand: 'Graco',
      model: '27R355',
      price: h30Price,
      image: '/assets/compare/graco-reactor-3-h30.jpg',
      imageAlt: 'Graco Reactor 3 H-30 PRO hydraulic spray foam proportioner',
      sourceUrl: 'https://christianfab.com/graco-reactor-3-h-30-pro/',
    },
    specs: [
      { label: 'Drive', rfe: 'Hydraulic 1:1', competitor: 'Direct-drive hydraulic' },
      { label: 'Output class', rfe: '45 lb/min', competitor: '30 lb/min' },
      { label: 'Pressure class', rfe: '3,000 PSI', competitor: '2,000 PSI' },
      { label: 'Controls', rfe: 'Industrial touchscreen', competitor: 'Touchscreen, Reactor Connect app' },
      { label: 'Hose heat', rfe: 'Independent A/B heat', competitor: 'Independent hose heating' },
      { label: 'Connectivity', rfe: 'No cellular gateway or remote telemetry', competitor: 'Cellular updates, job logs, gateway I/O' },
    ],
    rfeAdvantages: ['Up to 45 lb/min', 'Runs up to 310 ft of heated hose', 'Comes with rebuild parts'],
    competitorNotes: [
      'Reactor 3 H-30 PRO, SKU 27R355, is the machine-only listing.',
      'Connects to Core electric transfer pumps and Xcelerator heated hoses — both sold separately.',
      'Elite models add electronic pressure control and app-based adjustment.',
    ],
  },
  {
    slug: 'rfe-gun-vs-graco-fusion-fx',
    priceNote: 'The Graco price includes three chambers and a spare cartridge. RFE includes one round chamber.',
    keySpecs: ['Purge type', 'Included chambers', 'Consumables'],
    category: 'Gun',
    title: 'RFE Air-Purge Gun vs Graco Fusion FX',
    rfe: {
      name: 'RFE Air-Purge Spray Gun',
      model: 'RFE-APG-01',
      image: '/assets/aistudio/branded_gun_0a67063b.png',
      imageAlt: 'RFE Foam Equipment black air-purge spray gun with stainless trigger and shutoff manifold',
    },
    competitor: {
      name: 'Graco Fusion FX Gun with Round Mix Chambers',
      brand: 'Graco',
      model: 'FX9001',
      price: CARTRIDGE_GUNS.fx.price,
      image: '/assets/compare/graco-fusion-fx.jpg',
      imageAlt: 'Graco Fusion FX spray foam gun with round mix chambers',
      sourceUrl: 'https://christianfab.com/graco-fusion-fx-gun-with-round-mix-chambers/',
    },
    specs: [
      { label: 'Purge type', rfe: 'Air purge', competitor: 'QuickFlex: air purge or ClearShot' },
      { label: 'Included chambers', rfe: 'Standard round chamber', competitor: 'FX37RD, FX42RD, FX47RD' },
      { label: 'Consumables', rfe: 'No cartridges to stock', competitor: 'ClearShot cartridges in CS mode' },
    ],
    rfeAdvantages: ['Air purge requires no solvent', 'Replace just the worn seal', 'Comes with rebuild parts'],
    competitorNotes: [
      'Listed as more than 30% lighter than the Fusion PC.',
      'Ships with FX37RD, FX42RD and FX47RD chambers plus one spare cartridge.',
      'ClearShot mode needs fluid cartridges stocked on every job.',
    ],
  },
  {
    slug: 'rfe-gun-vs-carlisle-st1',
    priceNote: 'Carlisle includes an accessory kit. RFE includes rebuild parts.',
    keySpecs: ['Purge type', 'Body finish', 'Kit contents'],
    category: 'Gun',
    title: 'RFE Air-Purge Gun vs Carlisle ST1',
    rfe: {
      name: 'RFE Air-Purge Spray Gun',
      model: 'RFE-APG-01',
      image: '/assets/aistudio/branded_gun_0a67063b.png',
      imageAlt: 'RFE Foam Equipment black air-purge spray gun with stainless trigger and shutoff manifold',
    },
    competitor: {
      name: 'Carlisle ST1 Spray Gun w/accessories',
      brand: 'Carlisle',
      model: 'ST1 kit',
      price: st1Price,
      image: '/assets/compare/carlisle-st1.jpg',
      imageAlt: 'Carlisle ST1 spray foam gun with accessory kit',
      sourceUrl: 'https://christianfab.com/carlisle-st1-spray-gun-w-accessories/',
    },
    specs: [
      { label: 'Purge type', rfe: 'Air purge', competitor: 'Air purge' },
      { label: 'Body finish', rfe: 'Hard-anodized billet', competitor: 'Ultra Onyx coated' },
      { label: 'Pattern control', rfe: 'Round mix chamber', competitor: 'Swappable tips and chamber' },
      { label: 'Crossover protection', rfe: 'Check-valved air passage', competitor: 'Check valve in air passage' },
      { label: 'Kit contents', rfe: 'Gun and rebuild parts', competitor: 'Gun with accessory kit' },
    ],
    rfeAdvantages: ['Air purge requires no solvent', 'Replace just the worn seal', 'Comes with rebuild parts'],
    competitorNotes: [
      'The listing includes the Carlisle Fluid Technologies ST1 and an accessory kit.',
      'Chamber size (B/01, D/02, C/15) is chosen at order.',
      'The ST1 has an Ultra Onyx coating and a replaceable side seal.',
    ],
  },
  {
    slug: 'rfe-hose-vs-graco-xcelerator',
    priceNote: 'Check compatibility with your machine before ordering.',
    keySpecs: ['Pressure rating', 'A/B heat control', 'Machine compatibility', 'Cost of 300 ft'],
    category: 'Hose',
    title: 'RFE 100 ft Heated Hose vs Graco Xcelerator',
    priceBasis: 'per 100 ft',
    rfe: {
      name: 'RFE 100 ft Heated Hose',
      model: 'RFE-HH-100',
    },
    competitor: {
      name: 'Graco Xcelerator 100 ft Internal Heated Hose',
      brand: 'Graco',
      model: '25P538',
      price: xceleratorPrice,
      image: '/assets/compare/graco-xcelerator-hose.png',
      imageAlt: 'Graco Xcelerator 100 ft internal heated hose with RTD sensor and Xtreme-Wrap',
      sourceUrl:
        'https://christianfab.com/graco-xcelerator-100-ft-internal-heated-hose-with-3-8-in-inside-diameter-3500-psi-rtd-sensor-xtreme-wrap/',
    },
    specs: [
      { label: 'Length', rfe: '100 ft', competitor: '100 ft' },
      { label: 'Inside diameter', rfe: '3/8 in', competitor: '3/8 in' },
      { label: 'Pressure rating', rfe: '3,500 PSI', competitor: '3,500 PSI' },
      { label: 'Heating', rfe: 'Internal heated element', competitor: 'Internal heated element' },
      { label: 'Temperature sensing', rfe: 'Hose sensor', competitor: 'RTD sensor' },
      { label: 'A/B heat control', rfe: 'Paired to the machine', competitor: 'Fully independent A and B' },
      { label: 'Machine compatibility', rfe: 'RFE machines', competitor: 'Not compatible with Reactor 1 or 2' },
      { label: 'Cost of 300 ft', rfe: money(3 * DIRECT_RETAIL.hose100Ft), competitor: money(3 * xceleratorPrice), rfeWins: true },
    ],
    rfeAdvantages: ['3/8 in inside diameter', 'Rated for 3,500 PSI'],
    competitorNotes: [
      'Graco states it is not compatible with Reactor 1 or Reactor 2 machines.',
      'Also sold in 50 ft lengths; external-heat versions are a separate option.',
    ],
  },
];

export const COMPARISONS: Comparison[] = comparisonDetails.map(item => {
  const equipment = EQUIPMENT_CATALOG.find(product => product.modelCode === item.rfe.model);
  if (!equipment) throw new Error('Missing product for ' + item.slug);
  const price = equipment.directPrice;
  return {
    ...item,
    equipmentId: equipment.id,
    rfe: { ...item.rfe, image: item.rfe.image ?? equipment.image, price },
    savings: price == null ? undefined : item.competitor.price - price,
    specs: [
      {
        label: item.priceBasis ? 'Price ' + item.priceBasis : 'Price',
        rfe: price == null ? 'Written quote' : money(price),
        competitor: money(item.competitor.price),
        rfeWins: price != null && price < item.competitor.price,
      },
      ...item.specs,
    ],
  };
});

export function getComparison(slug: string): Comparison | undefined {
  return COMPARISONS.find((item) => item.slug === slug);
}
