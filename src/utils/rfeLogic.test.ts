import test from 'node:test';
import assert from 'node:assert/strict';
import { EQUIPMENT_CATALOG, PURCHASE_APPLICATION_OPTION, STARTER_HYDRAULIC_BUNDLE } from '../data/equipment';
import {
  filterEquipment,
  generateReferenceCode,
  hasValidationErrors,
  isValidEmail,
  isValidPhone,
  isPurchaseApplicationEquipment,
  validateQuoteForm,
  validateServiceForm,
} from './rfeLogic';

test('rigs and proportioners require applications while accessories retain quote requests', () => {
  for (const item of EQUIPMENT_CATALOG) {
    assert.equal(isPurchaseApplicationEquipment(item.quoteOption), item.category === 'proportioners', item.name);
  }
  for (const equipment of [PURCHASE_APPLICATION_OPTION, STARTER_HYDRAULIC_BUNDLE.name, 'Custom rig with RFE trailer']) {
    assert.equal(isPurchaseApplicationEquipment(equipment), true);
  }
  for (const equipment of ['Heated Hose & OEM Replacement Parts', 'Help me choose a gun, pump, hose or parts', '']) {
    assert.equal(isPurchaseApplicationEquipment(equipment), false);
  }
});

test('email and phone validators accept valid formats and reject malformed input', () => {
  assert.equal(isValidEmail('contractor@foamspray.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('a@b.com,c@d.com'), false);
  assert.equal(isValidEmail('a@b.com\nBcc:evil@test.com'), false);
  assert.equal(isValidPhone('(555) 234-8910'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('validateQuoteForm requires valid email and validates optional phone number', () => {
  const emptyErrors = validateQuoteForm({
    name: '',
    email: '',
    phone: '',
    equipment: '',
    notes: '',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.equal(emptyErrors.phone, undefined);
  assert.ok(emptyErrors.equipment);

  const badPhoneErrors = validateQuoteForm({
    name: 'Mike Russell',
    email: 'mike@foamspray.com',
    phone: '555',
    equipment: 'RH500 Hydraulic Proportioner',
    notes: 'Need 210ft heated hose.',
  });
  assert.equal(hasValidationErrors(badPhoneErrors), true);
  assert.ok(badPhoneErrors.phone);

  const validEmailOnlyErrors = validateQuoteForm({
    name: 'Sarah Chen',
    email: 'sarah@apexinsulation.com',
    phone: '',
    equipment: 'RFE Air-Purge Spray Gun',
    notes: '',
  });
  assert.equal(hasValidationErrors(validEmailOnlyErrors), false);

  const validFullErrors = validateQuoteForm({
    name: 'Mike Russell',
    email: 'mike@foamspray.com',
    phone: '555-842-1190',
    equipment: 'RH500 Hydraulic Proportioner',
    notes: 'Need 210ft heated hose.',
  });
  assert.equal(hasValidationErrors(validFullErrors), false);
});

test('validateServiceForm validates all required repair fields including issue length', () => {
  const shortIssueErrors = validateServiceForm({
    name: 'Tom Baker',
    phone: '555-309-4421',
    email: 'tom@rigpros.com',
    model: 'RH500',
    serviceType: 'Proportioner Calibration & Repair',
    issue: 'Broken',
  });
  assert.equal(hasValidationErrors(shortIssueErrors), true);
  assert.ok(shortIssueErrors.issue);

  const cleanErrors = validateServiceForm({
    name: 'Tom Baker',
    phone: '555-309-4421',
    email: 'tom@rigpros.com',
    model: 'RH500 Hydraulic Machine',
    serviceType: 'Proportioner Calibration & Repair',
    issue: 'A-side pressure drops by 400 PSI when spraying closed-cell foam.',
  });
  assert.equal(hasValidationErrors(cleanErrors), false);
});

test('filterEquipment returns all units or only matching category', () => {
  assert.equal(filterEquipment(EQUIPMENT_CATALOG, 'all').length, 5);
  assert.equal(filterEquipment(EQUIPMENT_CATALOG, 'proportioners').length, 2);
  assert.equal(filterEquipment(EQUIPMENT_CATALOG, 'guns')[0]?.id, 'air-purge-gun');
  assert.equal(filterEquipment(EQUIPMENT_CATALOG, 'pumps')[0]?.id, 'transfer-pump');
});

test('references are unique across requests', () => {
  const refs = new Set(Array.from({ length: 100 }, () => generateReferenceCode('RFE-Q')));
  assert.equal(refs.size, 100);
  assert.match(generateReferenceCode('RFE-S'), /^RFE-S-[A-F0-9]{20}$/);
});
