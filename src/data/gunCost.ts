export const INSIGHTS_PATH = '/insights';
export const CARTRIDGE_ARTICLE_PATH = `${INSIGHTS_PATH}/disposable-cartridge-trap`;
export const CARTRIDGE_ARTICLE_TITLE = 'What do spray gun cartridges cost over time?';
export const DEFAULT_WEAR_PARTS = 400;
export const DEFAULT_CARTRIDGES = 12;

export const CARTRIDGE_GUNS = {
  pc: {
    name: 'Graco Fusion PC',
    sku: '25P589',
    price: 3870,
    packs: [
      { sku: '19Y300', quantity: 1, price: 235.50 },
      { sku: '19Y301', quantity: 3, price: 668 },
      { sku: '19Y308', quantity: 5, price: 981 },
    ],
  },
  fx: {
    name: 'Graco Fusion FX',
    sku: 'FX9001',
    price: 4150,
    packs: [
      { sku: '2000810', quantity: 1, price: 275 },
      { sku: '2000811', quantity: 3, price: 750 },
      { sku: '2000812', quantity: 5, price: 1125 },
    ],
  },
} as const;

export type CartridgeGun = keyof typeof CARTRIDGE_GUNS;
