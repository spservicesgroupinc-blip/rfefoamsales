import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateGunCosts, type GunBudget } from './gunCost';

const budget: GunBudget = {
  mode: 'keep', otherPrice: '985', otherParts: '800', rfeParts: '400', otherTime: '', rfeTime: '',
};

test('an owned gun has no purchase cost, even after switching modes', () => {
  assert.deepEqual(calculateGunCosts(budget), { other: 240000, rfe: 218500, difference: 21500 });
  assert.equal(calculateGunCosts({ ...budget, otherParts: '0', rfeParts: '0' })?.difference, -98500);
});

test('both purchases count when buying new, including optional costs to the cent', () => {
  const same = { ...budget, mode: 'new', otherParts: '400' } as const;
  assert.equal(calculateGunCosts(same)?.difference, 0);
  assert.equal(calculateGunCosts({ ...same, rfeTime: '55.11', otherTime: '0.10' })?.difference, -16503);
});

test('blank or invalid costs cannot generate savings', () => {
  for (const otherParts of ['', '-2', '1.005', 'Infinity', 'NaN']) {
    assert.equal(calculateGunCosts({ ...budget, otherParts }), null);
  }
  assert.equal(calculateGunCosts({ ...budget, mode: 'new', otherPrice: '' }), null);
});
