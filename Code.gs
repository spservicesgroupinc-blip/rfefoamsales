/**
 * RFE Foam Equipment — Info Request Handler (Google Apps Script)
 *
 * Connects Quote Requests and Service Requests from the RFE Foam Equipment web app
 * to Google Sheets and automatically sends a professional branded thank-you email
 * (plus an optional internal notification to your team).
 *
 * ============================================================================
 * QUICK SETUP GUIDE
 * ============================================================================
 * 1. Create a new Google Sheet (or open an existing one) and open:
 *      Extensions -> Apps Script
 *    (Or go to https://script.google.com and create a standalone project.)
 *
 * 2. Replace the default editor code with the full contents of this Code.gs file
 *    and click Save.
 *
 * 3. In the toolbar function dropdown, select "setup" and click Run.
 *    - Approve the Google Sheets & Gmail permissions when prompted.
 *    - If running as a standalone script, setup() creates a new Google Sheet
 *      automatically and prints its URL in the Execution Log.
 *    - It creates and formats three tabs:
 *        • All Contacts
 *        • Quote Requests
 *        • Service Requests
 *
 * 4. (Optional) Select "testSubmission" and click Run to verify a test row is
 *    added to your sheet and a sample thank-you email arrives in your inbox.
 *
 * 5. Deploy as a Web App:
 *      Deploy -> New deployment -> Select type: Web app
 *      • Description: RFE Info Request Handler
 *      • Execute as: Me
 *      • Who has access: Anyone
 *    Click Deploy and copy the Web App URL (ends with /exec).
 *
 * 6. Add the Web App URL to your web app environment:
 *      VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID/exec
 *
 * (Optional) To customize internal notifications or reply-to without editing code,
 * add Script Properties in Project Settings -> Script Properties:
 *   • SPREADSHEET_ID     (auto-saved by setup() for standalone projects)
 *   • TEAM_NOTIFY_EMAIL  (one or comma-separated emails; defaults to script owner)
 *   • REPLY_TO_EMAIL     (single email; defaults to first TEAM_NOTIFY_EMAIL)
 * ============================================================================
 */

var CONFIG = {
  COMPANY_NAME: 'RFE Foam Equipment',
  COMPANY_TAGLINE: 'Innovative Equipment Solutions',
  // rfefoamequipment.com was unregistered on Dec 25, 2026. Point this at the owned domain once it is live.
  COMPANY_WEBSITE: 'https://rfefoamsales.vercel.app',
  COMPANY_LOGO_URL: 'https://rfefoamsales.vercel.app/assets/landing/rfe-logo.png',
  COMPANY_PHONE: '317-426-6473',
  COMPANY_PHONE_HREF: '+13174266473',

  // Leave blank to use the bound Google Sheet, or let setup() create one automatically.
  // Accepts either a Spreadsheet ID or a full Google Sheets URL.
  SPREADSHEET_ID: '',
  SPREADSHEET_NAME: 'RFE Foam Equipment — Info Requests',

  // Set to true to also email your team whenever a new quote or service request arrives.
  NOTIFY_TEAM: true,
  // Optional overrides (can also be set via Script Properties).
  // TEAM_NOTIFY_EMAIL supports comma-separated addresses.
  TEAM_NOTIFY_EMAIL: '',
  REPLY_TO_EMAIL: '',

  SHEETS: {
    CONTACTS: 'All Contacts',
    QUOTES: 'Quote Requests',
    SERVICE: 'Service Requests',
  },

  STATUS_OPTIONS: ['New', 'Contacted', 'Quoted', 'Scheduled', 'Closed'],

  LIMITS: {
    NAME: 140,
    EMAIL: 254,
    PHONE: 40,
    SHORT_TEXT: 180,
    LONG_TEXT: 2500,
  },
};

/**
 * One-time setup function.
 * Run this once from the Apps Script editor to initialize the Google Sheet,
 * formatted headers, column widths, and status dropdowns.
 */
function setup() {
  var spreadsheet = getOrCreateSpreadsheet_();
  ensureSheetStructure_(spreadsheet);
  Logger.log('RFE Foam Equipment sheet is ready: ' + spreadsheet.getUrl());
  return {
    spreadsheetId: spreadsheet.getId(),
    spreadsheetUrl: spreadsheet.getUrl(),
  };
}

/**
 * Health check endpoint. Visiting the Web App URL in a browser confirms
 * the deployment is live without exposing any private spreadsheet details.
 */
function doGet() {
  return jsonResponse_({
    ok: true,
    service: CONFIG.COMPANY_NAME + ' Info Request Handler',
    status: 'ready',
  });
}

/**
 * Main webhook endpoint for Quote Requests and Service Requests.
 * Accepts JSON sent as text/plain (CORS-friendly) or application/json,
 * as well as standard form-encoded POST bodies.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse_({
      ok: false,
      error: 'The request service is busy. Please try again in a moment.',
    });
  }

  try {
    var rawPayload = parsePayload_(e);
    if (rawPayload && rawPayload.__parseError) {
      return jsonResponse_({
        ok: false,
        error: rawPayload.__parseError,
      });
    }

    // Silently accept honeypot-triggered bot submissions without logging or emailing.
    if (rawPayload && String(rawPayload.website || '').trim() !== '') {
      return jsonResponse_({
        ok: true,
        reference: sanitizeSingleLine_(rawPayload.reference || 'RFE-OK', 32),
        emailSent: false,
        timestamp: new Date().toISOString(),
      });
    }

    var validated = validatePayload_(rawPayload);
    if (!validated.ok) {
      return jsonResponse_({
        ok: false,
        error: validated.error,
      });
    }

    var record = validated.data;
    var spreadsheet = getOrCreateSpreadsheet_();
    ensureSheetStructure_(spreadsheet);

    var timezone = getTimezone_(spreadsheet);

    // Save to Sheets first so leads are never lost if email sending fails.
    var savedRows = appendToSheets_(spreadsheet, record, false, timezone);

    var emailSent = false;
    try {
      sendThankYouEmail_(record, timezone);
      emailSent = true;
      markEmailSentInSheets_(spreadsheet, savedRows, true);
    } catch (mailError) {
      Logger.log('Thank-you email failed for ' + record.reference + ': ' + mailError);
    }

    SpreadsheetApp.flush();

    if (CONFIG.NOTIFY_TEAM) {
      try {
        sendTeamNotificationEmail_(record, spreadsheet.getUrl(), emailSent);
      } catch (teamMailError) {
        Logger.log('Team notification failed for ' + record.reference + ': ' + teamMailError);
      }
    }

    return jsonResponse_({
      ok: true,
      reference: record.reference,
      requestType: record.requestType,
      emailSent: emailSent,
      timestamp: record.submittedAt,
    });
  } catch (err) {
    Logger.log('doPost error: ' + err);
    return jsonResponse_({
      ok: false,
      error: 'Unable to process your request right now. Please try again.',
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Convenience test function you can run directly inside the Apps Script editor.
 * Logs a test Quote Request and sends the thank-you email to your own account.
 */
function testSubmission() {
  var ownerEmail =
    Session.getActiveUser().getEmail() ||
    Session.getEffectiveUser().getEmail() ||
    parseValidEmails_(getTeamNotifyEmail_())[0];

  if (!ownerEmail) {
    throw new Error(
      'Could not determine an email for testSubmission(). Set TEAM_NOTIFY_EMAIL in CONFIG or Script Properties.'
    );
  }

  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        requestType: 'quote',
        reference: 'RFE-Q-TEST',
        name: 'Alex Morgan — Apex Insulation',
        email: ownerEmail,
        phone: '(555) 234-8910',
        equipment: 'RH500 Hydraulic Proportioner',
        notes: 'Test submission from Apps Script editor — 210ft heated hose, 230V single phase.',
      }),
      type: 'text/plain',
    },
  };

  var response = doPost(fakeEvent);
  Logger.log('testSubmission result: ' + response.getContent());
  return response.getContent();
}

// ============================================================================
// PAYLOAD PARSING & VALIDATION
// ============================================================================

function parsePayload_(e) {
  if (!e) return {};

  if (e.postData && e.postData.contents) {
    var raw = String(e.postData.contents).replace(/^\uFEFF/, '').trim();
    if (raw.charAt(0) === '{') {
      try {
        var parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { __parseError: 'Invalid JSON request body.' };
        }
        return parsed;
      } catch (parseErr) {
        Logger.log('JSON parse error: ' + parseErr);
        return { __parseError: 'Malformed JSON payload.' };
      }
    }
  }

  if (e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }

  return {};
}

function validatePayload_(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Missing request payload.' };
  }

  var requestType = String(raw.requestType || 'quote').trim().toLowerCase();
  if (requestType !== 'quote' && requestType !== 'service') {
    return { ok: false, error: 'Invalid request type.' };
  }

  var name = sanitizeSingleLine_(raw.name, CONFIG.LIMITS.NAME);
  var email = sanitizeSingleLine_(raw.email, CONFIG.LIMITS.EMAIL).toLowerCase();
  var phone = sanitizeSingleLine_(raw.phone, CONFIG.LIMITS.PHONE);

  if (name.length < 2) {
    return { ok: false, error: 'Please provide your name or company name.' };
  }

  if (!isValidEmail_(email)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }

  var now = new Date();
  var submittedAt = now.toISOString();
  var fallbackPrefix = requestType === 'service' ? 'RFE-S-' : 'RFE-Q-';
  var reference =
    sanitizeSingleLine_(raw.reference, 32) ||
    fallbackPrefix + String(now.getTime()).slice(-6);

  if (requestType === 'quote') {
    var isPartnership = raw.source === 'launch-partner-page';
    var isPurchaseApplication = raw.source === 'equipment-application';
    var equipment = sanitizeSingleLine_(raw.equipment, CONFIG.LIMITS.SHORT_TEXT);
    var notes = sanitizeMultiLine_(raw.notes, CONFIG.LIMITS.LONG_TEXT);

    if (!equipment) {
      return { ok: false, error: 'Please select the equipment you need quoted.' };
    }

    return {
      ok: true,
      data: {
        requestType: 'quote',
        isPartnership: isPartnership,
        isPurchaseApplication: isPurchaseApplication,
        reference: reference,
        name: name,
        email: email,
        phone: phone,
        equipment: equipment,
        notes: notes,
        responseWindow: isPartnership || isPurchaseApplication ? '' : 'Sales specialist response within 1 business day',
        submittedAt: submittedAt,
      },
    };
  }

  // Service request validation
  var model = sanitizeSingleLine_(raw.model, CONFIG.LIMITS.SHORT_TEXT);
  var serviceType = sanitizeSingleLine_(raw.serviceType, CONFIG.LIMITS.SHORT_TEXT);
  var issue = sanitizeMultiLine_(raw.issue, CONFIG.LIMITS.LONG_TEXT);

  if (!phone || phone.replace(/\D/g, '').length < 10) {
    return { ok: false, error: 'Please provide a valid 10-digit phone number.' };
  }
  if (model.length < 2) {
    return { ok: false, error: 'Please specify your equipment model.' };
  }
  if (!serviceType) {
    return { ok: false, error: 'Please select a service category.' };
  }
  if (issue.length < 10) {
    return { ok: false, error: 'Please describe the issue (at least 10 characters).' };
  }

  return {
    ok: true,
    data: {
      requestType: 'service',
      reference: reference,
      name: name,
      email: email,
      phone: phone,
      model: model,
      serviceType: serviceType,
      issue: issue,
      submittedAt: submittedAt,
    },
  };
}

// ============================================================================
// GOOGLE SHEETS MANAGEMENT
// ============================================================================

function extractSpreadsheetId_(value) {
  var raw = String(value || '').trim();
  if (!raw) return '';
  var match = raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match ? match[1] : raw;
}

function getOrCreateSpreadsheet_() {
  var props = PropertiesService.getScriptProperties();
  var configuredId = extractSpreadsheetId_(
    CONFIG.SPREADSHEET_ID || props.getProperty('SPREADSHEET_ID')
  );

  if (configuredId) {
    return SpreadsheetApp.openById(configuredId);
  }

  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) {
    props.setProperty('BOUND_SPREADSHEET_ID', active.getId());
    return active;
  }

  var boundId = extractSpreadsheetId_(props.getProperty('BOUND_SPREADSHEET_ID'));
  if (boundId) {
    return SpreadsheetApp.openById(boundId);
  }

  var created = SpreadsheetApp.create(CONFIG.SPREADSHEET_NAME);
  props.setProperty('SPREADSHEET_ID', created.getId());
  return created;
}

function getTimezone_(spreadsheet) {
  return (
    (spreadsheet && spreadsheet.getSpreadsheetTimeZone()) ||
    Session.getScriptTimeZone() ||
    'America/New_York'
  );
}

function getSheetSchemas_() {
  return [
    {
      name: CONFIG.SHEETS.CONTACTS,
      headers: [
        'Timestamp',
        'Reference ID',
        'Request Type',
        'Name / Company',
        'Email',
        'Phone',
        'Equipment / Model',
        'Service Type',
        'Notes / Issue Summary',
        'Status',
        'Thank-You Email Sent',
      ],
      widths: [165, 120, 120, 190, 220, 140, 220, 200, 320, 115, 145],
      statusColumn: 10,
      emailColumn: 11,
    },
    {
      name: CONFIG.SHEETS.QUOTES,
      headers: [
        'Timestamp',
        'Reference ID',
        'Name / Company',
        'Email',
        'Phone',
        'Equipment Needed',
        'Project Details',
        'Status',
        'Thank-You Email Sent',
      ],
      widths: [165, 120, 190, 220, 140, 230, 340, 115, 145],
      statusColumn: 8,
      emailColumn: 9,
    },
    {
      name: CONFIG.SHEETS.SERVICE,
      headers: [
        'Timestamp',
        'Reference ID',
        'Contact Name',
        'Email',
        'Phone',
        'Equipment Model',
        'Service Type',
        'Reserved (legacy)',
        'Issue Description',
        'Reserved (legacy timing)',
        'Status',
        'Thank-You Email Sent',
      ],
      widths: [165, 120, 180, 220, 140, 190, 220, 145, 340, 240, 115, 145],
      statusColumn: 11,
      emailColumn: 12,
    },
  ];
}

function buildStatusValidation_() {
  return SpreadsheetApp.newDataValidation()
    .requireValueInList(CONFIG.STATUS_OPTIONS, true)
    .setAllowInvalid(false)
    .build();
}

function ensureSheetStructure_(spreadsheet) {
  var schemas = getSheetSchemas_();
  var statusRule = buildStatusValidation_();

  schemas.forEach(function (schema) {
    var sheet = spreadsheet.getSheetByName(schema.name);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(schema.name);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(schema.headers);
      var headerRange = sheet.getRange(1, 1, 1, schema.headers.length);
      headerRange
        .setFontWeight('bold')
        .setFontColor('#fff9ef')
        .setBackground('#141211')
        .setVerticalAlignment('middle');
      sheet.setRowHeight(1, 34);
      sheet.setFrozenRows(1);

      for (var i = 0; i < schema.widths.length; i++) {
        sheet.setColumnWidth(i + 1, schema.widths[i]);
      }

      var dataRows = Math.max(sheet.getMaxRows() - 1, 1);
      sheet.getRange(2, schema.statusColumn, dataRows, 1).setDataValidation(statusRule);
    }
  });

  // Remove the default empty "Sheet1" if we created a fresh spreadsheet.
  var defaultSheet = spreadsheet.getSheetByName('Sheet1');
  if (defaultSheet && defaultSheet.getLastRow() === 0 && spreadsheet.getSheets().length > 1) {
    spreadsheet.deleteSheet(defaultSheet);
  }
}

function appendDataRow_(sheet, values, statusColumn) {
  sheet.appendRow(values);
  var rowIndex = sheet.getLastRow();

  // Explicitly reset data row formatting so it never inherits Row 1 header
  // styling or a previous row's highlight.
  sheet
    .getRange(rowIndex, 1, 1, values.length)
    .setFontWeight('normal')
    .setFontColor('#141211')
    .setBackground('#ffffff')
    .setVerticalAlignment('top')
    .setWrap(true);

  if (statusColumn) {
    sheet.getRange(rowIndex, statusColumn).setDataValidation(buildStatusValidation_());
  }

  return rowIndex;
}

function appendToSheets_(spreadsheet, record, emailSent, timezone) {
  var formattedTime = Utilities.formatDate(
    new Date(record.submittedAt),
    timezone,
    'yyyy-MM-dd HH:mm:ss'
  );
  var emailFlag = emailSent ? 'Yes' : 'No';

  var contactsSheet = spreadsheet.getSheetByName(CONFIG.SHEETS.CONTACTS);

  if (record.requestType === 'quote') {
    var contactsRow = appendDataRow_(
      contactsSheet,
      [
        formattedTime,
        sanitizeSheetCell_(record.reference),
        'Quote Request',
        sanitizeSheetCell_(record.name),
        sanitizeSheetCell_(record.email),
        sanitizeSheetCell_(record.phone || '—'),
        sanitizeSheetCell_(record.equipment),
        'Equipment Sales',
        sanitizeSheetCell_(record.notes || '—'),
        'New',
        emailFlag,
      ],
      10
    );

    var quoteSheet = spreadsheet.getSheetByName(CONFIG.SHEETS.QUOTES);
    var quoteRow = appendDataRow_(
      quoteSheet,
      [
        formattedTime,
        sanitizeSheetCell_(record.reference),
        sanitizeSheetCell_(record.name),
        sanitizeSheetCell_(record.email),
        sanitizeSheetCell_(record.phone || '—'),
        sanitizeSheetCell_(record.equipment),
        sanitizeSheetCell_(record.notes || '—'),
        'New',
        emailFlag,
      ],
      8
    );

    return {
      contactsRow: contactsRow,
      contactsEmailCol: 11,
      detailSheetName: CONFIG.SHEETS.QUOTES,
      detailRow: quoteRow,
      detailEmailCol: 9,
    };
  }

  var serviceContactsRow = appendDataRow_(
    contactsSheet,
    [
      formattedTime,
      sanitizeSheetCell_(record.reference),
      'Service Request',
      sanitizeSheetCell_(record.name),
      sanitizeSheetCell_(record.email),
      sanitizeSheetCell_(record.phone),
      sanitizeSheetCell_(record.model),
      sanitizeSheetCell_(record.serviceType),
      sanitizeSheetCell_(record.issue),
      'New',
      emailFlag,
    ],
    10
  );

  var serviceSheet = spreadsheet.getSheetByName(CONFIG.SHEETS.SERVICE);
  var serviceRow = appendDataRow_(
    serviceSheet,
    [
      formattedTime,
      sanitizeSheetCell_(record.reference),
      sanitizeSheetCell_(record.name),
      sanitizeSheetCell_(record.email),
      sanitizeSheetCell_(record.phone),
      sanitizeSheetCell_(record.model),
      sanitizeSheetCell_(record.serviceType),
      '', // Keep historical sheet column positions.
      sanitizeSheetCell_(record.issue),
      '', // Keep historical sheet column positions.
      'New',
      emailFlag,
    ],
    11
  );

  return {
    contactsRow: serviceContactsRow,
    contactsEmailCol: 11,
    detailSheetName: CONFIG.SHEETS.SERVICE,
    detailRow: serviceRow,
    detailEmailCol: 12,
  };
}

function markEmailSentInSheets_(spreadsheet, savedRows, emailSent) {
  if (!savedRows) return;
  var flag = emailSent ? 'Yes' : 'No';

  var contactsSheet = spreadsheet.getSheetByName(CONFIG.SHEETS.CONTACTS);
  if (contactsSheet && savedRows.contactsRow) {
    contactsSheet.getRange(savedRows.contactsRow, savedRows.contactsEmailCol).setValue(flag);
  }

  var detailSheet = spreadsheet.getSheetByName(savedRows.detailSheetName);
  if (detailSheet && savedRows.detailRow) {
    detailSheet.getRange(savedRows.detailRow, savedRows.detailEmailCol).setValue(flag);
  }
}

// ============================================================================
// PROFESSIONAL EMAIL TEMPLATES
// ============================================================================

function sendThankYouEmail_(record, timezone) {
  var content = buildCustomerEmailContent_(record, timezone);
  var options = {
    name: CONFIG.COMPANY_NAME,
    htmlBody: buildThankYouHtml_(record, content),
  };

  var replyTo = getReplyToEmail_();
  if (replyTo && isValidEmail_(replyTo)) {
    options.replyTo = replyTo;
  }

  MailApp.sendEmail(
    record.email,
    content.subject,
    buildThankYouPlainText_(record, content),
    options
  );
}

// The website adds these lines for the shop. Keep them in the sheet and team email only.
var SHOP_NOTE_LINES = [
  'Purchase application — pending RFE review and approval.',
  'Required training: arrangements discussed individually.',
];

function customerNotes_(notes) {
  return String(notes || '')
    .split('\n')
    .filter(function (line) {
      return SHOP_NOTE_LINES.indexOf(line.trim()) === -1;
    })
    .join('\n')
    .trim();
}

function buildCustomerEmailContent_(record, timezone) {
  var isService = record.requestType === 'service';
  var reference = record.reference;
  var submittedLabel = formatSubmittedAt_(record.submittedAt, timezone);

  if (record.isPurchaseApplication) {
    return {
      eyebrow: 'Equipment purchase application',
      subject: 'Purchase application received — ' + CONFIG.COMPANY_NAME + ' [' + reference + ']',
      preheader: 'Your equipment application is pending RFE review. Reference ' + reference + '.',
      headline: 'We received your application.',
      intro: 'Thank you for applying to purchase RFE equipment. Your application is pending review. This receipt does not confirm approval.',
      submittedLabel: submittedLabel,
      nextSteps: [
        'We review your projects and equipment needs individually.',
        'Rig and proportioner purchases require approval and training. We discuss training arrangements directly with you.',
        'Equipment and pricing are confirmed in writing before you commit.',
      ],
      detailRows: [
        ['Reference ID', reference],
        ['Submitted', submittedLabel],
        ['Name / company', record.name],
        ['Email', record.email],
        ['Phone', record.phone || 'Not provided'],
        ['Equipment', record.equipment],
        ['Application details', customerNotes_(record.notes) || 'None provided'],
      ],
      closing: 'Need to update your application? Reply with reference ' + reference + ' in the subject line.',
    };
  }

  if (record.isPartnership) {
    return {
      eyebrow: 'Starter rig partnership application',
      subject: 'Partnership application received — ' + CONFIG.COMPANY_NAME + ' [' + reference + ']',
      preheader: 'Your partnership application is ready for review. Reference ' + reference + '.',
      headline: 'We received your application.',
      intro: 'Thank you for applying for the RFE starter rig partnership. Your application is pending review.',
      submittedLabel: submittedLabel,
      nextSteps: [
        'We review your projects, location and training needs individually.',
        'If the partnership looks like a fit, we’ll invite you to an interview to discuss the rig, hands-on training and additional partnership benefits.',
        'If you’re starting a business, we can help with business setup, branding, estimating jobs and working with customers.',
      ],
      detailRows: [
        ['Reference ID', reference],
        ['Submitted', submittedLabel],
        ['Contact name', record.name],
        ['Email', record.email],
        ['Phone', record.phone || 'Not provided'],
        ['Partnership', record.equipment],
        ['Application details', record.notes || 'None provided'],
      ],
      closing: 'Need to update your application? Reply with reference ' + reference + ' in the subject line.',
    };
  }

  var subject = isService
    ? 'Service request received — ' + CONFIG.COMPANY_NAME + ' [' + reference + ']'
    : 'Thank you for your quote request — ' + CONFIG.COMPANY_NAME + ' [' + reference + ']';

  var preheader = isService
    ? 'We received your ' + record.serviceType + ' request for ' + record.model + '. Reference ' + reference + '.'
    : 'We received your quote request for ' + record.equipment + '. Reference ' + reference + '.';

  var headline = isService
    ? 'We’ve got your service request.'
    : 'Thanks — your quote request is in.';

  var intro = isService
    ? 'Thanks for sending the details on your ' + record.model + '. We’ve logged your request and will follow up using the contact information you provided.'
    : 'Thanks for sending the details on ' + record.equipment + '. We’ll review your request and follow up with pricing and availability.';

  // Customer-facing email intentionally avoids numeric response-time promises.
  // Keep SLA-style wording internal unless the brand-truth ledger marks it LIVE.
  var nextSteps = isService
    ? [
        'We review the model and issue you sent.',
        'We contact you to confirm the repair path.',
        'We confirm the next step and estimate before work begins.',
      ]
    : [
        'We review the equipment, hose, power, and project details you sent.',
        'We follow up with pricing and availability.',
        'You receive a written quote you can review before making a decision.',
      ];

  var detailRows = isService
    ? [
        ['Reference ID', reference],
        ['Submitted', submittedLabel],
        ['Contact Name', record.name],
        ['Email', record.email],
        ['Phone', record.phone],
        ['Equipment Model', record.model],
        ['Service Type', record.serviceType],
        ['Issue Summary', record.issue],
      ]
    : [
        ['Reference ID', reference],
        ['Submitted', submittedLabel],
        ['Name / Company', record.name],
        ['Email', record.email],
        ['Phone', record.phone || 'Not provided'],
        ['Equipment Requested', record.equipment],
        ['Project Details', record.notes || 'None provided'],
      ];

  var closing = isService
    ? 'Need to add fault codes, photos, or rig details? Reply to this email and keep reference ' + reference + ' in the subject line.'
    : 'Need to add hose length, voltage, photos, or rig details? Reply to this email and keep reference ' + reference + ' in the subject line.';

  return {
    eyebrow: isService ? 'Service & repair request' : 'Equipment quote request',
    subject: subject,
    preheader: preheader,
    headline: headline,
    intro: intro,
    submittedLabel: submittedLabel,
    nextSteps: nextSteps,
    detailRows: detailRows,
    closing: closing,
  };
}

function formatSubmittedAt_(isoValue, timezone) {
  var date = new Date(isoValue);
  if (isNaN(date.getTime())) {
    return String(isoValue || '');
  }
  var tz = timezone || Session.getScriptTimeZone() || 'America/New_York';
  return Utilities.formatDate(date, tz, 'MMM d, yyyy h:mm a z');
}

function buildThankYouPlainText_(record, content) {
  var lines = [
    CONFIG.COMPANY_NAME.toUpperCase(),
    CONFIG.COMPANY_TAGLINE,
    '',
    'Hello ' + record.name + ',',
    '',
    content.intro,
    '',
    'WHAT HAPPENS NEXT',
    '----------------------------------------',
  ];

  content.nextSteps.forEach(function (step, index) {
    lines.push(String(index + 1) + '. ' + step);
  });

  lines.push('', 'YOUR SUBMISSION', '----------------------------------------');
  content.detailRows.forEach(function (pair) {
    lines.push(pair[0] + ': ' + pair[1]);
  });

  lines.push(
    '----------------------------------------',
    '',
    content.closing,
    ''
  );

  if (CONFIG.COMPANY_PHONE) {
    lines.push('Phone: ' + CONFIG.COMPANY_PHONE);
  }
  lines.push(
    'Web: ' + CONFIG.COMPANY_WEBSITE,
    '',
    'Best regards,',
    CONFIG.COMPANY_NAME,
    '',
    'You received this email because you submitted a request through ' + CONFIG.COMPANY_WEBSITE + '.'
  );

  return lines.join('\n');
}

function buildThankYouHtml_(record, content) {
  var accent = '#D4AF37';
  var eyebrow = content.eyebrow;

  var rowsHtml = content.detailRows
    .map(function (pair, index) {
      var borderStyle =
        index === content.detailRows.length - 1 ? '' : 'border-bottom:1px solid #e6dfd4;';
      return (
        '<tr>' +
        '<td style="padding:11px 14px;' +
        borderStyle +
        'color:#615a53;font-size:13px;line-height:1.45;font-weight:600;width:38%;vertical-align:top;">' +
        escapeHtml_(pair[0]) +
        '</td>' +
        '<td style="padding:11px 14px;' +
        borderStyle +
        'color:#141211;font-size:14px;line-height:1.5;vertical-align:top;overflow-wrap:anywhere;">' +
        escapeHtml_(pair[1]).replace(/\n/g, '<br />') +
        '</td>' +
        '</tr>'
      );
    })
    .join('');

  var stepsHtml = content.nextSteps
    .map(function (step, index) {
      return (
        '<tr>' +
        '<td style="width:26px;padding:0 0 10px;vertical-align:top;">' +
        '<span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:#141211;color:#D4AF37;font-size:12px;line-height:22px;font-weight:700;text-align:center;">' +
        String(index + 1) +
        '</span>' +
        '</td>' +
        '<td style="padding:1px 0 10px 10px;color:#4a443e;font-size:14px;line-height:1.55;vertical-align:top;">' +
        escapeHtml_(step) +
        '</td>' +
        '</tr>'
      );
    })
    .join('');

  var phone = String(CONFIG.COMPANY_PHONE || '').trim();
  var phoneHref = String(CONFIG.COMPANY_PHONE_HREF || phone.replace(/[^\d+]/g, '')).trim();
  var contactButtons = '';
  if (phone) {
    contactButtons +=
      '<a href="tel:' +
      escapeHtml_(phoneHref) +
      '" style="display:inline-block;margin:0 8px 8px 0;padding:12px 18px;background:#E60012;color:#ffffff;font-size:14px;line-height:1.2;font-weight:700;text-decoration:none;border-radius:10px;">Call ' +
      escapeHtml_(phone) +
      '</a>';
  }
  contactButtons +=
    '<a href="' +
    escapeHtml_(CONFIG.COMPANY_WEBSITE) +
    '" style="display:inline-block;margin:0 0 8px;padding:12px 18px;border:1px solid #b9afa3;color:#141211;font-size:14px;line-height:1.2;font-weight:700;text-decoration:none;border-radius:10px;">Visit our website</a>';

  return (
    '<!doctype html>' +
    '<html lang="en"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><meta name="x-apple-disable-message-reformatting" /><title>' +
    escapeHtml_(content.subject) +
    '</title></head>' +
    '<body style="margin:0;padding:0;background-color:#f4f0e9;font-family:\'Public Sans\',\'Helvetica Neue\',Helvetica,Arial,sans-serif;color:#141211;-webkit-text-size-adjust:100%;">' +
    '<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">' +
    escapeHtml_(content.preheader) +
    '</div>' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f0e9;"><tr><td align="center" style="padding:28px 14px;">' +
    '<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#fffdf9;border:1px solid #dfd9d0;border-radius:16px;overflow:hidden;">' +
    // Brand header
    '<tr><td style="background-color:#111113;padding:22px 28px;border-bottom:4px solid #E60012;">' +
    '<img src="' +
    escapeHtml_(CONFIG.COMPANY_LOGO_URL) +
    '" width="200" height="64" alt="RFE Foam Equipment. Innovative Equipment Solutions." style="display:block;width:200px;height:auto;border:0;color:#D4AF37;font-size:17px;line-height:1.3;font-weight:800;" />' +
    '</td></tr>' +
    // Body
    '<tr><td style="padding:28px 28px 8px;">' +
    '<div style="font-size:11px;line-height:1.4;letter-spacing:1.4px;text-transform:uppercase;color:#a81a20;font-weight:700;">' +
    escapeHtml_(eyebrow) +
    '</div>' +
    '<h1 style="margin:8px 0 14px;font-size:26px;line-height:1.2;color:#141211;font-weight:800;">' +
    escapeHtml_(content.headline) +
    '</h1>' +
    '<p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#141211;">Hello ' +
    escapeHtml_(record.name) +
    ',</p>' +
    '<p style="margin:0 0 20px;font-size:15px;line-height:1.65;color:#4a443e;">' +
    escapeHtml_(content.intro) +
    '</p>' +
    // Reference callout
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f9f5ee;border-left:4px solid ' +
    accent +
    ';"><tr><td style="padding:14px 16px;">' +
    '<div style="font-size:11px;line-height:1.4;letter-spacing:1px;text-transform:uppercase;color:#615a53;font-weight:700;">Your reference</div>' +
    '<div style="margin-top:4px;font-size:21px;line-height:1.25;font-weight:800;color:#141211;">' +
    escapeHtml_(record.reference) +
    '</div>' +
    '<div style="margin-top:4px;font-size:12px;line-height:1.5;color:#615a53;">Submitted ' +
    escapeHtml_(content.submittedLabel) +
    '</div>' +
    '</td></tr></table>' +
    '</td></tr>' +
    // Next steps
    '<tr><td style="padding:10px 28px 4px;">' +
    '<h2 style="margin:0 0 12px;font-size:16px;line-height:1.3;color:#141211;font-weight:800;">What happens next</h2>' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">' +
    stepsHtml +
    '</table>' +
    '</td></tr>' +
    // Submission details
    '<tr><td style="padding:14px 28px 4px;">' +
    '<h2 style="margin:0 0 10px;font-size:16px;line-height:1.3;color:#141211;font-weight:800;">Your submission</h2>' +
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #e6dfd4;border-radius:4px;border-collapse:collapse;background-color:#faf8f3;">' +
    rowsHtml +
    '</table>' +
    '</td></tr>' +
    // Closing and contact actions
    '<tr><td style="padding:18px 28px 28px;">' +
    '<p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#4a443e;">' +
    escapeHtml_(content.closing) +
    '</p>' +
    contactButtons +
    '<p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#4a443e;">Best regards,<br /><strong style="color:#141211;">' +
    escapeHtml_(CONFIG.COMPANY_NAME) +
    '</strong></p>' +
    '</td></tr>' +
    // Footer
    '<tr><td style="padding:20px 28px;background-color:#f4f0e9;border-top:1px solid #dfd9d0;">' +
    '<p style="margin:0 0 6px;font-size:12px;line-height:1.6;color:#615a53;"><strong style="color:#141211;">' +
    escapeHtml_(CONFIG.COMPANY_NAME) +
    '</strong><br />' +
    escapeHtml_(CONFIG.COMPANY_TAGLINE) +
    '</p>' +
    '<p style="margin:0 0 6px;font-size:12px;line-height:1.6;color:#615a53;">' +
    (phone
      ? 'Phone: <a href="tel:' +
        escapeHtml_(phoneHref) +
        '" style="color:#a81a20;text-decoration:none;">' +
        escapeHtml_(phone) +
        '</a> &middot; '
      : '') +
    '<a href="' +
    escapeHtml_(CONFIG.COMPANY_WEBSITE) +
    '" style="color:#a81a20;text-decoration:none;">' +
    escapeHtml_(CONFIG.COMPANY_WEBSITE) +
    '</a></p>' +
    '<p style="margin:0;font-size:11px;line-height:1.6;color:#8a8178;">You received this email because you submitted a request through our website. Reference ' +
    escapeHtml_(record.reference) +
    '.</p>' +
    '</td></tr>' +
    '</table>' +
    '</td></tr></table>' +
    '</body></html>'
  );
}

function sendTeamNotificationEmail_(record, sheetUrl, customerEmailSent) {
  var recipients = parseValidEmails_(getTeamNotifyEmail_());
  if (recipients.length === 0) return;

  var isService = record.requestType === 'service';
  var submissionLabel = record.isPartnership
    ? 'partnership application'
    : record.isPurchaseApplication ? 'equipment purchase application'
      : isService ? 'service request' : 'quote request';
  var subject =
    'New ' + submissionLabel + ' from ' +
    record.name +
    ' [' +
    record.reference +
    ']';

  var lines = [
    'A new ' + submissionLabel + ' was submitted on the RFE Foam Equipment website.',
    '',
    'Reference: ' + record.reference,
    'Name / Company: ' + record.name,
    'Email: ' + record.email,
    'Phone: ' + (record.phone || 'Not provided'),
  ];

  if (isService) {
    lines.push(
      'Equipment Model: ' + record.model,
      'Service Type: ' + record.serviceType,
      'Issue: ' + record.issue
    );
  } else {
    lines.push(
      'Equipment Needed: ' + record.equipment,
      'Project Details: ' + (record.notes || 'None provided')
    );
  }

  lines.push(
    '',
    'Customer confirmation email sent: ' + (customerEmailSent ? 'Yes' : 'No (follow up manually)'),
    'View in Google Sheet: ' + sheetUrl
  );

  MailApp.sendEmail(recipients.join(','), subject, lines.join('\n'), {
    name: CONFIG.COMPANY_NAME + ' Website',
    replyTo: record.email,
  });
}

// ============================================================================
// SECURITY & SANITIZATION HELPERS
// ============================================================================

function getTeamNotifyEmail_() {
  var props = PropertiesService.getScriptProperties();
  var raw =
    CONFIG.TEAM_NOTIFY_EMAIL ||
    props.getProperty('TEAM_NOTIFY_EMAIL') ||
    Session.getEffectiveUser().getEmail() ||
    Session.getActiveUser().getEmail();
  return String(raw || '').trim();
}

function getReplyToEmail_() {
  var props = PropertiesService.getScriptProperties();
  var explicit = String(CONFIG.REPLY_TO_EMAIL || props.getProperty('REPLY_TO_EMAIL') || '').trim();
  if (isValidEmail_(explicit)) {
    return explicit;
  }
  var teamEmails = parseValidEmails_(getTeamNotifyEmail_());
  return teamEmails.length > 0 ? teamEmails[0] : '';
}

function parseValidEmails_(value) {
  return String(value || '')
    .split(/[,;]+/)
    .map(function (item) {
      return item.trim();
    })
    .filter(function (item) {
      return isValidEmail_(item);
    });
}

function isValidEmail_(value) {
  var str = String(value || '').trim();
  if (!str || /[\r\n,;]/.test(str)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str);
}

function sanitizeSingleLine_(value, maxLength) {
  return String(value || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLength || 200);
}

function sanitizeMultiLine_(value, maxLength) {
  return String(value || '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength || 2500);
}

/**
 * Prevents spreadsheet formula injection (CSV/Excel/Sheets formula execution)
 * by prefixing cells that start with =, +, -, @, tab, or carriage return.
 */
function sanitizeSheetCell_(value) {
  var text = String(value == null ? '' : value);
  if (/^[=+\-@\t\r]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
