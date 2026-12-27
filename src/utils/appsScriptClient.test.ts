import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { PROJECT_TYPES, validateLaunchPartnerForm } from './rfeLogic';
import {
  buildLaunchPartnerPayload,
  buildPurchaseApplicationPayload,
  buildQuoteRequestPayload,
  buildServiceRequestPayload,
  isValidAppsScriptUrl,
  submitInfoRequest,
} from './appsScriptClient';

test('isValidAppsScriptUrl accepts official HTTPS Apps Script URLs and rejects unsafe URLs', () => {
  assert.equal(
    isValidAppsScriptUrl('https://script.google.com/macros/s/AKfycbx123456/exec'),
    true
  );
  assert.equal(
    isValidAppsScriptUrl('https://script.googleusercontent.com/macros/echo?user_content_key=abc'),
    true
  );
  assert.equal(isValidAppsScriptUrl('http://script.google.com/macros/s/abc/exec'), false);
  assert.equal(isValidAppsScriptUrl('https://evil.example.com/macros/s/abc/exec'), false);
  assert.equal(isValidAppsScriptUrl('javascript:alert(1)'), false);
  assert.equal(isValidAppsScriptUrl(''), false);
});

test('payload builders produce normalized quote and service payloads', () => {
  const quotePayload = buildQuoteRequestPayload(
    {
      name: '  Sarah Chen  ',
      email: ' sarah@apexinsulation.com ',
      phone: ' 555-842-1190 ',
      equipment: 'RH500 Hydraulic Proportioner',
      notes: '  210ft heated hose  ',
    },
    'RFE-Q-1001'
  );
  assert.deepEqual(quotePayload, {
    requestType: 'quote',
    reference: 'RFE-Q-1001',
    name: 'Sarah Chen',
    email: 'sarah@apexinsulation.com',
    phone: '555-842-1190',
    equipment: 'RH500 Hydraulic Proportioner',
    notes: '210ft heated hose',
  });

  const servicePayload = buildServiceRequestPayload(
    {
      name: 'Tom Baker',
      phone: '555-309-4421',
      email: 'tom@rigpros.com',
      model: 'RH500',
      serviceType: 'Proportioner Calibration & Repair',
      issue: 'A-side pressure drops by 400 PSI.',
    },
    'RFE-S-1001'
  );
  assert.equal(servicePayload.requestType, 'service');
  assert.equal(servicePayload.reference, 'RFE-S-1001');
  assert.equal('urgency' in servicePayload, false);
  assert.equal('responseWindow' in servicePayload, false);
});

const project = {
  name: 'Test Crew', email: 'crew@example.invalid', phone: '5555550100',
  cityState: 'Madison, WI', projectType: PROJECT_TYPES[0], training: true,
  projects: 'Insulate two barns this summer', power: 'Unknown', goals: 'Learn maintenance', experience: 'Builder',
};

test('starter applications retain each project type outside Indiana without legacy terms', () => {
  for (const projectType of PROJECT_TYPES) {
    const input = { ...project, projectType };
    assert.deepEqual(validateLaunchPartnerForm(input), {});
    const request = buildLaunchPartnerPayload(input, 'RFE-LP-TEST');
    assert.equal(request.source, 'launch-partner-page');
    assert.equal(request.requestType, 'quote');
    assert.match(request.equipment, /starter rig partnership/);
    for (const text of [projectType, input.projects, input.cityState, input.power, input.experience, input.goals, 'hands-on training']) {
      assert.ok(request.notes.includes(text));
    }
    assert.doesNotMatch(JSON.stringify(request), /24,950|24950|80 miles|12.48 months|core-turnkey|capital readiness/i);
  }
});

test('a specific project, location, rig use and willingness to train are required', () => {
  const errors = validateLaunchPartnerForm({ ...project, cityState: ' ', projectType: 'legacy', projects: '           ', training: false });
  assert.deepEqual(Object.keys(errors).sort(), ['cityState', 'projectType', 'projects', 'training']);
  assert.deepEqual(validateLaunchPartnerForm({ ...project, goals: '', power: '', experience: '' }), {});
});

test('submitInfoRequest returns local mode when endpoint is not configured', async () => {
  const payload = buildQuoteRequestPayload(
    {
      name: 'Sarah Chen',
      email: 'sarah@apexinsulation.com',
      phone: '',
      equipment: 'RH500 Hydraulic Proportioner',
      notes: '',
    },
    'RFE-Q-1001'
  );
  const result = await submitInfoRequest(payload, { endpoint: null });
  assert.deepEqual(result, { status: 'local', reference: 'RFE-Q-1001' });
});

test('submitInfoRequest posts CORS-friendly text/plain JSON and parses success or error responses', async () => {
  const payload = buildQuoteRequestPayload(
    {
      name: 'Sarah Chen',
      email: 'sarah@apexinsulation.com',
      phone: '555-842-1190',
      equipment: 'RH500 Hydraulic Proportioner',
      notes: 'Need delivery pricing.',
    },
    'RFE-Q-1001'
  );

  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const mockFetch = (async (input: string | URL | Request, init?: RequestInit) => {
    capturedUrl = String(input);
    capturedInit = init;
    return new Response(
      JSON.stringify({ ok: true, reference: 'RFE-Q-1001', emailSent: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  const okResult = await submitInfoRequest(payload, {
    endpoint: 'https://script.google.com/macros/s/AKfycbTest/exec',
    fetchImpl: mockFetch,
  });

  assert.equal(capturedUrl, 'https://script.google.com/macros/s/AKfycbTest/exec');
  assert.equal(capturedInit?.method, 'POST');
  assert.deepEqual(capturedInit?.headers, { 'Content-Type': 'text/plain;charset=utf-8' });
  assert.deepEqual(okResult, { status: 'sent', reference: 'RFE-Q-1001', emailSent: true });

  const errorFetch = (async () =>
    new Response(JSON.stringify({ ok: false, error: 'Please provide a valid email address.' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as typeof fetch;

  const errResult = await submitInfoRequest(payload, {
    endpoint: 'https://script.google.com/macros/s/AKfycbTest/exec',
    fetchImpl: errorFetch,
  });
  assert.equal(errResult.status, 'error');
  if (errResult.status === 'error') {
    assert.match(errResult.message, /valid email address/i);
  }
});

// ============================================================================
// Code.gs END-TO-END SANDBOX VERIFICATION
// ============================================================================

function createAppsScriptSandbox() {
  const scriptProps = new Map<string, string>();
  const sentEmails: Array<{ to: string; subject: string; body: string; options: Record<string, unknown> }> = [];
  const logs: string[] = [];

  class FakeRange {
    constructor(private row?: unknown[], private column = 1) {}
    setWrap() { return this; }
    setValue(value: unknown) { if (this.row) this.row[this.column - 1] = value; return this; }
    setFontWeight() { return this; }
    setFontColor() { return this; }
    setBackground() { return this; }
    setVerticalAlignment() { return this; }
    setDataValidation() { return this; }
  }

  class FakeSheet {
    name: string;
    rows: unknown[][] = [];
    constructor(name: string) {
      this.name = name;
    }
    getLastRow() { return this.rows.length; }
    appendRow(row: unknown[]) { this.rows.push(row); }
    getMaxRows() { return 1000; }
    getRange(row: number, column: number) { return new FakeRange(this.rows[row - 1], column); }
    setRowHeight() {}
    setFrozenRows() {}
    setColumnWidth() {}
  }

  class FakeSpreadsheet {
    id = 'sheet-123';
    url = 'https://docs.google.com/spreadsheets/d/sheet-123/edit';
    sheets = new Map<string, FakeSheet>([['Sheet1', new FakeSheet('Sheet1')]]);

    getSpreadsheetTimeZone() { return 'America/Chicago'; }
    getId() { return this.id; }
    getUrl() { return this.url; }
    getSheetByName(name: string) { return this.sheets.get(name) ?? null; }
    insertSheet(name: string) {
      const sheet = new FakeSheet(name);
      this.sheets.set(name, sheet);
      return sheet;
    }
    getSheets() { return Array.from(this.sheets.values()); }
    deleteSheet(sheet: FakeSheet) { this.sheets.delete(sheet.name); }
  }

  let activeSpreadsheet: FakeSpreadsheet | null = null;

  const sandbox: Record<string, unknown> = {
    Logger: { log: (msg: string) => logs.push(String(msg)) },
    Session: {
      getEffectiveUser: () => ({ getEmail: () => 'team@rfefoamequipment.com' }),
      getScriptTimeZone: () => 'America/Chicago',
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key: string) => scriptProps.get(key) ?? null,
        setProperty: (key: string, val: string) => scriptProps.set(key, val),
      }),
    },
    LockService: {
      getScriptLock: () => ({
        tryLock: () => true,
        releaseLock: () => {},
      }),
    },
    Utilities: {
      formatDate: (date: Date) => date.toISOString().slice(0, 19).replace('T', ' '),
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (content: string) => ({
        getContent: () => content,
        setMimeType() { return this; },
      }),
    },
    SpreadsheetApp: {
      flush() {},
      getActiveSpreadsheet: () => activeSpreadsheet,
      openById: () => activeSpreadsheet,
      create: () => {
        activeSpreadsheet = new FakeSpreadsheet();
        return activeSpreadsheet;
      },
      newDataValidation: () => ({
        requireValueInList() { return this; },
        setAllowInvalid() { return this; },
        build: () => ({}),
      }),
    },
    MailApp: {
      sendEmail: (to: string, subject: string, body: string, options: Record<string, unknown>) => {
        sentEmails.push({ to, subject, body, options });
      },
    },
  };

  const codePath = path.resolve(import.meta.dirname, '../../Code.gs');
  const source = fs.readFileSync(codePath, 'utf8');
  const context = vm.createContext(sandbox);
  vm.runInContext(source, context, { filename: 'Code.gs' });

  return {
    context: context as Record<string, (...args: unknown[]) => unknown>,
    getSpreadsheet: () => activeSpreadsheet,
    sentEmails,
    logs,
  };
}

test('Code.gs setup(), doGet(), and doPost() log contacts, sanitize formulas/HTML, and send thank-you emails', () => {
  const env = createAppsScriptSandbox();

  // 1. setup() initializes all three tabs and removes blank Sheet1
  const setupResult = env.context.setup() as { spreadsheetId: string; spreadsheetUrl: string };
  assert.equal(setupResult.spreadsheetId, 'sheet-123');
  const ss = env.getSpreadsheet();
  assert.ok(ss);
  assert.ok(ss.getSheetByName('All Contacts'));
  assert.ok(ss.getSheetByName('Quote Requests'));
  assert.ok(ss.getSheetByName('Service Requests'));
  assert.equal(ss.getSheetByName('Sheet1'), null);

  // 2. doGet() returns health JSON without leaking internal URLs
  const healthOut = env.context.doGet() as { getContent: () => string };
  const health = JSON.parse(healthOut.getContent());
  assert.equal(health.ok, true);
  assert.equal(health.spreadsheetUrl, undefined);

  // 3. doPost() for a Quote Request with formula + XSS characters
  const quoteOut = env.context.doPost({
    postData: {
      contents: JSON.stringify({
        requestType: 'quote',
        reference: 'RFE-Q-1001',
        name: '=HYPERLINK("http://evil") <b>Crew</b>',
        email: 'sarah@apexinsulation.com',
        phone: '+1 (555) 842-1190',
        equipment: 'RH500 Hydraulic Proportioner',
        notes: '=CMD|calc & <script>alert(1)</script>',
      }),
    },
  }) as { getContent: () => string };
  const quoteResp = JSON.parse(quoteOut.getContent());
  assert.equal(quoteResp.ok, true);
  assert.equal(quoteResp.emailSent, true);

  const quoteRows = ss.getSheetByName('Quote Requests')!.rows;
  assert.equal(quoteRows.length, 2); // header + 1 submission
  assert.equal(String(quoteRows[1][2]).startsWith("'="), true); // formula injection neutralized
  assert.equal(String(quoteRows[1][4]).startsWith("'+"), true); // leading + neutralized
  assert.equal(String(quoteRows[1][6]).startsWith("'="), true);

  const contactRows = ss.getSheetByName('All Contacts')!.rows;
  assert.equal(contactRows.length, 2);

  // Customer thank-you email + internal team alert both sent
  assert.equal(env.sentEmails.length, 2);
  assert.equal(env.sentEmails[0].to, 'sarah@apexinsulation.com');
  assert.match(env.sentEmails[0].subject, /Thank you for your quote request/i);
  assert.equal(String(env.sentEmails[0].options.htmlBody).includes('<script>'), false);
  assert.equal(String(env.sentEmails[0].options.htmlBody).includes('&lt;script&gt;'), true);
  assert.equal(env.sentEmails[1].to, 'team@rfefoamequipment.com');
  assert.equal(env.sentEmails[1].options.replyTo, 'sarah@apexinsulation.com');

  // 4. doPost() for a service request
  const serviceOut = env.context.doPost({
    postData: {
      contents: JSON.stringify({
        requestType: 'service',
        reference: 'RFE-S-1001',
        name: 'Tom Baker',
        email: 'tom@rigpros.com',
        phone: '555-309-4421',
        model: 'RH500',
        serviceType: 'Proportioner Calibration & Repair',
        issue: 'A-side pressure drops by 400 PSI when spraying.',
      }),
    },
  }) as { getContent: () => string };
  const serviceResp = JSON.parse(serviceOut.getContent());
  assert.equal(serviceResp.ok, true);
  assert.equal(ss.getSheetByName('Service Requests')!.rows.length, 2);
  assert.equal(ss.getSheetByName('All Contacts')!.rows.length, 3);
  assert.match(env.sentEmails[2].subject, /^Service request received/i);

  // 5. Honeypot bot submission is silently accepted without logging or emailing
  const countBeforeBot = env.sentEmails.length;
  const botOut = env.context.doPost({
    postData: {
      contents: JSON.stringify({
        requestType: 'quote',
        name: 'Spam Bot',
        email: 'spam@bot.test',
        equipment: 'RH500',
        website: 'http://spam.example.com',
      }),
    },
  }) as { getContent: () => string };
  assert.equal(JSON.parse(botOut.getContent()).ok, true);
  assert.equal(env.sentEmails.length, countBeforeBot);
  assert.equal(ss.getSheetByName('All Contacts')!.rows.length, 3);

  // 6. Invalid email is rejected cleanly
  const badEmailOut = env.context.doPost({
    postData: {
      contents: JSON.stringify({
        requestType: 'quote',
        name: 'Test User',
        email: 'not-an-email',
        equipment: 'RH500',
      }),
    },
  }) as { getContent: () => string };
  assert.equal(JSON.parse(badEmailOut.getContent()).ok, false);
});

test('partnership applications receive an application receipt while using the existing quote log', () => {
  const env = createAppsScriptSandbox();
  env.context.setup();
  const payload = buildLaunchPartnerPayload(project, 'RFE-LP-TEST');
  const response = env.context.doPost({ postData: { contents: JSON.stringify(payload) } }) as { getContent: () => string };
  assert.equal(JSON.parse(response.getContent()).ok, true);
  const rows = env.getSpreadsheet()?.getSheetByName('Quote Requests')?.rows;
  assert.ok(rows?.some(row => row.some(cell => typeof cell === 'string' && cell.includes(project.projects))));
  const receipt = env.sentEmails.find(email => email.to === payload.email);
  assert.ok(receipt);
  assert.match(receipt.subject, /Partnership application received/);
  assert.match(receipt.body, /pending review/);
  assert.match(receipt.body, /Madison, WI/);
  assert.match(receipt.body, /additional partnership benefits/);
  assert.match(receipt.body, /business setup, branding, estimating jobs and working with customers/);
  assert.doesNotMatch(receipt.body, /additional partnership costs/i);
  assert.doesNotMatch(receipt.body, /package interest|80 miles|24,950/i);
  assert.doesNotMatch(receipt.subject, /quote request/i);
});

test('equipment applications preserve selections and receive pending-review receipts without partnership terms', () => {
  const env = createAppsScriptSandbox();
  env.context.setup();
  for (const [index, equipment] of ['RH500 Hydraulic Proportioner', 'Bring your own truck or trailer · RFE Air', 'Hardware only · RFE RH500'].entries()) {
    const payload = buildPurchaseApplicationPayload({
      name: ' Test Owner ', email: ' owner@example.invalid ', phone: '5555550100',
      equipment, notes: ' Two planned barn projects. ',
    }, 'RFE-Q-APP-' + index);
    assert.equal(payload.source, 'equipment-application');
    assert.equal(payload.equipment, equipment);
    assert.match(payload.notes, /Two planned barn projects/);
    assert.match(payload.notes, /Required training/);
    const response = env.context.doPost({ postData: { contents: JSON.stringify(payload) } }) as { getContent: () => string };
    assert.equal(JSON.parse(response.getContent()).ok, true);
    const receipt = env.sentEmails.filter(email => email.to === payload.email).at(-1);
    assert.ok(receipt);
    assert.match(receipt.subject, /Purchase application received/);
    assert.match(receipt.body, /pending review/);
    assert.match(receipt.body, /does not confirm approval/);
    for (const copy of [receipt.body, String(receipt.options.htmlBody)]) {
      assert.match(copy, /Two planned barn projects/);
      assert.doesNotMatch(copy, /pending RFE review and approval|Required training:/);
    }
    assert.ok(receipt.body.includes(equipment));
    assert.doesNotMatch(receipt.body, /partnership costs|19,985|certification|warranty activation/i);
  }
  const rows = env.getSpreadsheet()?.getSheetByName('Quote Requests')?.rows;
  assert.equal(rows?.length, 4);
  const part = buildQuoteRequestPayload({ name: 'Parts Owner', email: 'parts@example.invalid', phone: '', equipment: 'RFE Air-Purge Spray Gun', notes: '' }, 'RFE-Q-PARTS');
  assert.equal(part.source, undefined);
  env.context.doPost({ postData: { contents: JSON.stringify(part) } });
  const receipt = env.sentEmails.find(email => email.to === part.email);
  assert.match(receipt?.subject ?? '', /quote request/i);
});
