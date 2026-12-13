export const INSIGHTS_PATH = '/insights';
export const CARTRIDGE_ARTICLE_PATH = `${INSIGHTS_PATH}/disposable-cartridge-trap`;
export const CARTRIDGE_ARTICLE_TITLE = 'When a seal wears out, how much of the gun do you buy again?';

export const CARTRIDGE_GUNS = {
  pc: {
    price: 3870,
    fivePack: { sku: '19Y308', price: 981, source: 'https://www.foampak.net/spray-application-products/25p588.html' },
  },
  fx: {
    price: 4150,
    fivePack: { sku: '2000812', price: 1125, source: 'https://sprayfoamsys.com/product/graco-kitcartridgefusion-fx-5-pack-2000812/' },
  },
} as const;
