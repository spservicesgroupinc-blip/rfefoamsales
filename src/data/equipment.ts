export type EquipmentCategory = 'all' | 'proportioners' | 'guns' | 'pumps' | 'hoses';

export interface EquipmentSpec {
  label: string;
  value: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  modelCode: string;
  category: Exclude<EquipmentCategory, 'all'>;
  categoryLabel: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  directPrice?: number;
  summary: string;
  hoverHighlight: string;
  specs: EquipmentSpec[];
  durabilityPoints: string[];
  quoteOption: string;
}

export interface ServiceCapability {
  id: string;
  title: string;
  serviceTypeValue: string;
  description: string;
}

export interface DurabilityPillar {
  number: string;
  title: string;
  metric: string;
  detail: string;
  guarantee: string;
}

export const BRAND_ASSETS = {
  logoBanner: '/assets/aistudio/Gemini_Generated_Image_a3tfyqa3tfyqa3tf_f912190e.jpg',
};

export const DIRECT_RETAIL = {
  // Machine and bundle prices are under review. Publish only confirmed line items.
  sprayGun: 985,
  hose100Ft: 1950,
};

const starterHoseCount = 2;
export const STARTER_HYDRAULIC_BUNDLE = {
  name: 'RH500 equipment bundle (hardware only)',
  hoseLength: starterHoseCount * 100,
};

export const SHORE_POWER_STARTER_RIG = {
  id: 'shore-power-starter-rig',
  name: 'Turnkey Shore Power Starter Rig',
  upfrontPrice: 19985,
  includes: ['Spray foam machine', 'Hose', 'Transfer pumps', 'Air dryer', 'Air compressor'],
};

export const PURCHASE_APPLICATION_OPTION = 'Help me choose a rig or proportioner';

export const QUOTE_EQUIPMENT_OPTIONS = [
  PURCHASE_APPLICATION_OPTION,
  'RH500 Hydraulic Proportioner',
  'RFE Air-Purge Spray Gun',
  'RFE 2:1 Pneumatic Transfer Pump',
  'Custom rig with RFE trailer',
  'Heated Hose & OEM Replacement Parts',
  'RFE Air Machine',
  'RFE 100 ft Heated Hose',
  STARTER_HYDRAULIC_BUNDLE.name,
  'Help me choose a gun, pump, hose or parts',
] as const;

export const RFE_SPRAY_GUN_PRICE = DIRECT_RETAIL.sprayGun;

export const SERVICE_TYPE_OPTIONS = [
  'Proportioner Calibration & Repair',
  'Spray Gun & Transfer Pump Rebuild',
  'Preventive Rig Maintenance',
] as const;

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'rh500',
    name: 'RH500 Hydraulic Machine',
    modelCode: 'RH500-HYD',
    category: 'proportioners',
    categoryLabel: 'Hydraulic Proportioner',
    image: '/assets/aistudio/rh500_9e7f2b98.jpg',
    imageAlt: 'RFE RH500 Hydraulic Machine proportioner with digital control panel and dual pressure gauges',
    featured: true,
    summary:
      'Hydraulic drive with a touchscreen and side-mounted pumps. Hose, gun and transfer pumps are quoted separately.',
    hoverHighlight: 'Supports up to 310 ft of heated hose. No cellular gateway, remote telemetry or automatic pressure balancing.',
    specs: [
      { label: 'Max Working Pressure', value: '3,000 PSI' },
      { label: 'Max Output Flow', value: '45 lb/min' },
      { label: 'Max Heated Hose', value: '310 ft' },
      { label: 'Drive Architecture', value: 'Hydraulic 1:1' },
    ],
    durabilityPoints: [
      'Heavy-gauge steel skid frame with shock-isolated control head',
      'Independent A/B heated blocks with emergency stop cutoff',
      'Serviceable side-mounted fluid cylinders without full rig teardown',
    ],
    quoteOption: 'RH500 Hydraulic Proportioner',
  },
  {
    id: 'air-machine',
    name: 'RFE Air Machine',
    modelCode: 'RFE-AIR',
    category: 'proportioners',
    categoryLabel: 'Air-driven proportioner',
    image: '/assets/compare/rfe-r10-air-machine.jpg',
    imageAlt: 'Blue RFE air-driven proportioner on a wheeled frame',
    summary: 'A wheeled machine with analog pressure gauges and separate temperature controls for each side.',
    hoverHighlight: 'Confirm the power configuration and hose length with the shop.',
    specs: [
      { label: 'Max working pressure', value: '2,000 PSI' },
      { label: 'Max output flow', value: '25 lb/min' },
      { label: 'Max heated hose', value: '210 ft' },
      { label: 'Heater', value: '6 kW' },
    ],
    durabilityPoints: ['Heavy-duty wheeled frame', 'Field-serviceable analog gauges'],
    quoteOption: 'RFE Air Machine',
  },
  {
    id: 'air-purge-gun',
    name: 'RFE Air-Purge Spray Gun',
    modelCode: 'RFE-APG-01',
    directPrice: RFE_SPRAY_GUN_PRICE,
    category: 'guns',
    categoryLabel: 'Air-Purge Spray Gun',
    image: '/assets/aistudio/branded_gun_0a67063b.png',
    imageAlt: 'RFE Foam Equipment black air-purge spray gun with stainless steel trigger and shutoff manifold',
    summary:
      'Replace individual seals and clean the rear-access filters without buying a sealed cartridge.',
    hoverHighlight: 'Zero-solvent air-purge clearing minimizes tip buildup and speeds up jobsite turnarounds.',
    specs: [
      { label: 'Max Fluid Pressure', value: '3,500 PSI' },
      { label: 'Air Inlet Pressure', value: '80–125 PSI' },
      { label: 'Body Construction', value: 'Hard-Anodized Billet' },
      { label: 'Rebuild Time', value: 'Under 10 min' },
    ],
    durabilityPoints: [
      'Machined stainless trigger assembly built for heavy gloved operation',
      'Quick-disconnect side seal blocks for rapid field maintenance',
      'Balanced grip reduces operator fatigue on full-day framing jobs',
    ],
    quoteOption: 'RFE Air-Purge Spray Gun',
  },
  {
    id: 'transfer-pump',
    name: 'RFE 2:1 Transfer Pump',
    modelCode: 'RFE-TP21',
    category: 'pumps',
    categoryLabel: 'Pneumatic Transfer Pump',
    image: '/assets/aistudio/transfer-pump_3d6572b1.jpg',
    imageAlt: 'RFE Foam Equipment blue pneumatic transfer pump with stainless steel tie rods and regulator valve',
    summary:
      'Move A and B materials from the drums to your proportioner with a pneumatic transfer pump.',
    hoverHighlight: 'Heavy stainless tie-rods and high-flow air motor keep high-viscosity drums feeding smoothly.',
    specs: [
      { label: 'Pressure Ratio', value: '2:1 Pneumatic' },
      { label: 'Max Free Flow', value: '6.5 GPM' },
      { label: 'Air Motor Housing', value: 'Anodized Aluminum' },
      { label: 'Wetted Parts', value: '304 Stainless / PTFE' },
    ],
    durabilityPoints: [
      'Integrated knurled end cap and air shutoff valve for fast drum swaps',
      'PTFE-packed seals resist isocyanate crystallization and wear',
      'Consistent feed pressure prevents proportioner cavitation',
    ],
    quoteOption: 'RFE 2:1 Pneumatic Transfer Pump',
  },
  {
    id: 'heated-hose',
    name: 'RFE 100 ft Heated Hose',
    modelCode: 'RFE-HH-100',
    category: 'hoses',
    categoryLabel: 'Heated hose',
    image: '/assets/landing/heated-hose-diagram.svg',
    imageAlt: 'Diagram of the paired A and B lines in a 100 ft heated hose',
    directPrice: DIRECT_RETAIL.hose100Ft,
    summary: 'Paired A and B lines with internal heat and a hose sensor. Ask the shop to check machine compatibility.',
    hoverHighlight: 'Confirm the total run and sensor connection before ordering.',
    specs: [
      { label: 'Length', value: '100 ft' },
      { label: 'Max pressure', value: '3,500 PSI' },
      { label: 'Inside diameter', value: '3/8 in' },
      { label: 'Heat', value: 'Internal' },
    ],
    durabilityPoints: ['Paired A and B heat', 'Hose temperature sensor'],
    quoteOption: 'RFE 100 ft Heated Hose',
  },
];

export const SERVICE_CAPABILITIES: ServiceCapability[] = [
  {
    id: 'proportioner',
    title: 'Proportioner Calibration',
    serviceTypeValue: 'Proportioner Calibration & Repair',
    description: 'Ratio balancing, hydraulic seal kits, heater block testing, and touchscreen controller servicing.',
  },
  {
    id: 'rebuild',
    title: 'Gun & Pump Rebuilds',
    serviceTypeValue: 'Spray Gun & Transfer Pump Rebuild',
    description: 'Ultrasonic cleaning, fresh side seals, mix chamber replacement, and transfer pump packing kits.',
  },
  {
    id: 'preventive',
    title: 'Preventive Maintenance',
    serviceTypeValue: 'Preventive Rig Maintenance',
    description: 'Seasonal heated-hose inspections, fluid filter changes, and pressure safety checks before peak runs.',
  },
];

export const DURABILITY_PILLARS: DurabilityPillar[] = [
  {
    number: '01.',
    title: 'Equipment You Can Service',
    metric: 'Built for Daily Use',
    detail:
      'Heavy-duty frames and accessible components are built for trailer vibration, rough jobsites, and long days spraying foam.',
    guarantee: 'Ask the shop about the setup and testing for your machine.',
  },
  {
    number: '02.',
    title: 'In-Stock OEM Parts & Seal Kits',
    metric: 'Parts Matching',
    detail:
      'Critical wear items—side seals, mix chambers, O-rings, transfer pump packings, and heater sensors—are available through the shop.',
    guarantee: 'Give us your model number and we’ll help match the part before you order.',
  },
  {
    number: '03.',
    title: 'Technicians Who Know Spray Rigs',
    metric: 'Shop Repairs',
    detail:
      'Our service bay repairs RFE and major-brand spray foam rigs. Bring your trailer in or send in your pumps and guns for repair.',
    guarantee: 'Clear upfront repair estimates before a single wrench turns.',
  },
];
