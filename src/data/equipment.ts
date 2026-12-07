export type EquipmentCategory = 'all' | 'proportioners' | 'guns' | 'pumps';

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
  turnaround: string;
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
  airMachine: 10995,
  rh500: 22995,
  sprayGun: 985,
  hose100Ft: 1950,
};

const starterHoseCount = 2;
export const STARTER_HYDRAULIC_BUNDLE = {
  name: 'Starter Hydraulic Bundle',
  hoseLength: starterHoseCount * 100,
  price: 26995,
  separatePrice: DIRECT_RETAIL.rh500 + DIRECT_RETAIL.sprayGun + starterHoseCount * DIRECT_RETAIL.hose100Ft,
};

export const QUOTE_EQUIPMENT_OPTIONS = [
  'RH500 Hydraulic Proportioner',
  'RFE Air-Purge Spray Gun',
  'RFE 2:1 Pneumatic Transfer Pump',
  'Complete Commercial Spray Rig Package',
  'Heated Hose & OEM Replacement Parts',
  'RFE Air Machine',
  'RFE 100 ft Heated Hose',
  STARTER_HYDRAULIC_BUNDLE.name,
  'Builder wholesale / OEM quote',
] as const;

export const RFE_SPRAY_GUN_PRICE = DIRECT_RETAIL.sprayGun;

export const SERVICE_TYPE_OPTIONS = [
  'Emergency Breakdown Dispatch',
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
    directPrice: DIRECT_RETAIL.rh500,
    summary:
      'High-output hydraulic proportioner with industrial touchscreen controls, dual mechanical pressure gauges, and rapid-access horizontal pumps built for daily commercial spraying.',
    hoverHighlight: 'The 1:1 hydraulic drive supports up to 310 ft of heated hose. Side-mounted pumps are accessible for service.',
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
    id: 'air-purge-gun',
    name: 'RFE Air-Purge Spray Gun',
    modelCode: 'RFE-APG-01',
    directPrice: RFE_SPRAY_GUN_PRICE,
    category: 'guns',
    categoryLabel: 'Air-Purge Spray Gun',
    image: '/assets/aistudio/branded_gun_0a67063b.png',
    imageAlt: 'RFE Foam Equipment black air-purge spray gun with stainless steel trigger and shutoff manifold',
    summary:
      'Ergonomic air-purge spray gun machined from hard-anodized billet aluminum with a stainless steel trigger and quick-shutoff manifold for crisp pattern control.',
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
      'Corrosion-resistant 2:1 pneumatic drum transfer pump delivering steady, pulsation-free A and B chemical feed even in cold jobsite conditions.',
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
];

export const SERVICE_CAPABILITIES: ServiceCapability[] = [
  {
    id: 'emergency',
    title: 'Emergency Rig Breakdown',
    serviceTypeValue: 'Emergency Breakdown Dispatch',
    turnaround: 'Same-Day Triage',
    description: 'Priority phone diagnostics and rapid shop or field bay dispatch when a rig goes down mid-pour.',
  },
  {
    id: 'proportioner',
    title: 'Proportioner Calibration',
    serviceTypeValue: 'Proportioner Calibration & Repair',
    turnaround: '24–48 Hr Bench',
    description: 'Ratio balancing, hydraulic seal kits, heater block testing, and touchscreen controller servicing.',
  },
  {
    id: 'rebuild',
    title: 'Gun & Pump Rebuilds',
    serviceTypeValue: 'Spray Gun & Transfer Pump Rebuild',
    turnaround: '24 Hr Turnaround',
    description: 'Ultrasonic cleaning, fresh side seals, mix chamber replacement, and transfer pump packing kits.',
  },
  {
    id: 'preventive',
    title: 'Preventive Maintenance',
    serviceTypeValue: 'Preventive Rig Maintenance',
    turnaround: 'Scheduled Window',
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
    guarantee: 'Every machine is wet-tested under full thermal load before leaving our shop floor.',
  },
  {
    number: '02.',
    title: 'In-Stock OEM Parts & Seal Kits',
    metric: 'Same-Day Shipping',
    detail:
      'Critical wear items—side seals, mix chambers, O-rings, transfer pump packings, and heater sensors—stay stocked and ready to ship.',
    guarantee: 'Give us your model number and we’ll help match the part before you order.',
  },
  {
    number: '03.',
    title: 'Technicians Who Know Spray Rigs',
    metric: '24-Hour Bench Priority',
    detail:
      'Our service bay repairs RFE and major-brand spray foam rigs. Bring your trailer in or send in your pumps and guns for repair.',
    guarantee: 'Clear upfront repair estimates before a single wrench turns.',
  },
];
