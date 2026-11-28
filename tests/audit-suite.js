/**
 * Indu Enterprise — Comprehensive Automated Audit & Feature Test Suite
 * Covers Filtering, Quotations, Discounts, Advances, Calculations,
 * Warranty Clamping, Rebranding, and Profit Privacy.
 */

const assert = require("assert");
const fs = require("fs");
const app = require("../app.js");
const { InvoiceDatabase } = require("../db.js");
const pdf = require("../pdf.js");

let totalTests = 0;
let passedTests = 0;

function test(description, fn) {
  totalTests++;
  try {
    fn();
    passedTests++;
    console.log(`  ✓ ${description}`);
  } catch (err) {
    console.error(`  ✗ ${description}`);
    console.error(`    Error: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("=================================================");
console.log("Indu Enterprise — Running Automated Test Suite");
console.log("=================================================\n");

// ---------------------------------------------------------------------
// 1. Filtering & Date Boundaries
// ---------------------------------------------------------------------
console.log("1. Filtering & Date Boundaries:");

test("Extracts clean YYYY-MM-DD from various formats", () => {
  assert.strictEqual(app.extractISODate("2026-11-17"), "2026-11-17");
  assert.strictEqual(app.extractISODate("2026-11-17T15:30:00.000Z"), "2026-11-17");
  assert.strictEqual(app.extractISODate("2026-1-5"), "2026-01-05");
  assert.strictEqual(app.extractISODate(new Date(2026, 10, 17)), "2026-11-17");
  assert.strictEqual(app.extractISODate(null), "");
  assert.strictEqual(app.extractISODate("invalid"), "");
});

test("Day filter returns exact matching day records only", () => {
  const ref = new Date(2026, 10, 17); // Nov 17, 2026
  const list = [
    { id: "1", refNo: "101", issueDate: "2026-11-17", items: [{ qty: 1, price: 1000 }], profit: 100 },
    { id: "2", refNo: "102", issueDate: "2026-11-17T00:00:00Z", items: [{ qty: 1, price: 2000 }], profit: 200 },
    { id: "3", refNo: "103", issueDate: "2026-11-16", items: [{ qty: 1, price: 500 }], profit: 50 },
    { id: "4", refNo: "104", issueDate: "2026-11-18", items: [{ qty: 1, price: 700 }], profit: 70 },
  ];
  const { filtered } = app.filterInvoicesByPeriod(list, "day", ref);
  assert.strictEqual(filtered.length, 2);
  assert.deepStrictEqual(filtered.map((x) => x.refNo), ["102", "101"]);
});

test("Week filter includes Monday through Sunday inclusive", () => {
  const ref = new Date(2026, 10, 17); // Tuesday Nov 17, 2026
  const bounds = app.getPeriodBounds("week", ref);
  assert.strictEqual(bounds.start, "2026-11-16");
  assert.strictEqual(bounds.end, "2026-11-22");

  const list = [
    { id: "1", refNo: "101", issueDate: "2026-11-15" },
    { id: "2", refNo: "102", issueDate: "2026-11-16" },
    { id: "3", refNo: "103", issueDate: "2026-11-17" },
    { id: "4", refNo: "104", issueDate: "2026-11-22" },
    { id: "5", refNo: "105", issueDate: "2026-11-23" },
  ];
  const { filtered } = app.filterInvoicesByPeriod(list, "week", ref);
  assert.strictEqual(filtered.length, 3);
  assert.deepStrictEqual(filtered.map((x) => x.refNo), ["104", "103", "102"]);
});

test("Month filter correctly identifies month length and leap year", () => {
  const leapRef = new Date(2024, 1, 15);
  const leapBounds = app.getPeriodBounds("month", leapRef);
  assert.strictEqual(leapBounds.start, "2024-02-01");
  assert.strictEqual(leapBounds.end, "2024-02-29");

  const nonLeapRef = new Date(2026, 1, 15);
  const nonLeapBounds = app.getPeriodBounds("month", nonLeapRef);
  assert.strictEqual(nonLeapBounds.start, "2026-02-01");
  assert.strictEqual(nonLeapBounds.end, "2026-02-28");
});

test("Year filter spans Jan 01 to Dec 31 inclusive", () => {
  const ref = new Date(2026, 6, 20);
  const bounds = app.getPeriodBounds("year", ref);
  assert.strictEqual(bounds.start, "2026-01-01");
  assert.strictEqual(bounds.end, "2026-12-31");

  const list = [
    { id: "1", refNo: "101", issueDate: "2025-12-31" },
    { id: "2", refNo: "102", issueDate: "2026-01-01" },
    { id: "3", refNo: "103", issueDate: "2026-07-20" },
    { id: "4", refNo: "104", issueDate: "2026-12-31" },
    { id: "5", refNo: "105", issueDate: "2027-01-01" },
  ];
  const { filtered } = app.filterInvoicesByPeriod(list, "year", ref);
  assert.strictEqual(filtered.length, 3);
  assert.deepStrictEqual(filtered.map((x) => x.refNo), ["104", "103", "102"]);
});

// ---------------------------------------------------------------------
// 2. Quotation Feature & Numbering Tests
// ---------------------------------------------------------------------
console.log("\n2. Quotation Feature & Numbering:");

test("calcQuotationValidity calculates exact future date based on validDays", () => {
  const validity15 = app.calcQuotationValidity("2026-11-28", 15);
  assert.strictEqual(validity15, "13/12/2026");

  const validity30 = app.calcQuotationValidity("2026-11-28", 30);
  assert.strictEqual(validity30, "28/12/2026");

  // Year boundary rollover
  const rollover = app.calcQuotationValidity("2026-12-25", 15);
  assert.strictEqual(rollover, "09/01/2027");
});

test("Quotation numbering generates QT-1001 prefix sequence", () => {
  const ref = app.generateRefNo("quotation");
  assert.ok(ref.startsWith("QT-"), `Expected QT- prefix, got: ${ref}`);
  assert.ok(/^QT-\d+$/.test(ref));
});

test("Quotation documents can be filtered separately from invoices", () => {
  const list = [
    { id: "1", type: "invoice", refNo: "38001", issueDate: "2026-11-28" },
    { id: "2", type: "quotation", refNo: "QT-1001", issueDate: "2026-11-28" },
    { id: "3", type: "invoice", refNo: "38002", issueDate: "2026-11-28" },
  ];

  const onlyQuotations = app.filterInvoicesByPeriod(list, "day", new Date(2026, 10, 28), "quotation");
  assert.strictEqual(onlyQuotations.filtered.length, 1);
  assert.strictEqual(onlyQuotations.filtered[0].refNo, "QT-1001");

  const onlyInvoices = app.filterInvoicesByPeriod(list, "day", new Date(2026, 10, 28), "invoice");
  assert.strictEqual(onlyInvoices.filtered.length, 2);
});

// ---------------------------------------------------------------------
// 3. Financial Calculations, Discounts, Advances & Precision
// ---------------------------------------------------------------------
console.log("\n3. Financial Precision, Discounts & Advances:");

test("calcTotals calculates Subtotal, Discount, Grand Total, Advance and Balance Due", () => {
  const state = {
    items: [
      { qty: 1, price: 10000 },
      { qty: 2, price: 4000 },
      { qty: 1, price: 19999.78 },
    ],
    discount: 1500,
    advance: 10000,
  };

  const totals = app.calcTotals(state);
  // Subtotal = 10000 + 8000 + 19999.78 = 37999.78
  assert.strictEqual(totals.subtotal, 37999.78);
  assert.strictEqual(totals.discount, 1500);
  // Grand Total = 37999.78 - 1500 = 36499.78
  assert.strictEqual(totals.grandTotal, 36499.78);
  assert.strictEqual(totals.advance, 10000);
  // Balance Due = 36499.78 - 10000 = 26499.78
  assert.strictEqual(totals.balanceDue, 26499.78);
});

test("Discount exceeding subtotal clamps Grand Total to zero without negative amounts", () => {
  const state = {
    items: [{ qty: 1, price: 500 }],
    discount: 1000,
  };
  const totals = app.calcTotals(state);
  assert.strictEqual(totals.subtotal, 500);
  assert.strictEqual(totals.discount, 1000);
  assert.strictEqual(totals.grandTotal, 0);
  assert.strictEqual(totals.balanceDue, 0);
});

test("Rejects negative quantities and prices", () => {
  assert.strictEqual(app.parseNum("-50"), 0);
  assert.strictEqual(app.parseNum(-100), 0);
  assert.strictEqual(app.parseNum("25.5"), 25.5);
});

test("Indian Rupee format and words converter", () => {
  assert.strictEqual(app.formatMoney(33999.78), "33,999.78");
  assert.strictEqual(app.formatMoney(100000), "1,00,000.00");

  const words = app.numberToWordsIndian(33999.78);
  assert.strictEqual(
    words,
    "Thirty-Three Thousand Nine Hundred Ninety-Nine Rupees and Seventy-Eight Paise Only"
  );
});

// ---------------------------------------------------------------------
// 4. Warranty Calculation Tests (Month-End Rollover Bug Fix)
// ---------------------------------------------------------------------
console.log("\n4. Warranty Calculations & Rollover:");

test("Jan 31 + 1 Month safely clamps to February end (never March)", () => {
  const validTill = app.calcWarrantyValidity("2026-01-31", "1 Month");
  assert.strictEqual(validTill, "27/02/2026");
});

test("Jan 31 + 1 Month in leap year clamps to Feb 29 end", () => {
  const validTill = app.calcWarrantyValidity("2024-01-31", "1 Month");
  assert.strictEqual(validTill, "28/02/2024");
});

test("Feb 29 (leap year) + 1 Year safely clamps to Feb 28 end in non-leap year", () => {
  const validTill = app.calcWarrantyValidity("2024-02-29", "1 Year");
  assert.strictEqual(validTill, "27/02/2025");
});

// ---------------------------------------------------------------------
// 5. Rebranding & Profit Privacy Verification
// ---------------------------------------------------------------------
console.log("\n5. Rebranding & Security Audit:");

test("Complete rebrand to 'Indu Enterprise' across all code and output templates", () => {
  const indexHtml = fs.readFileSync(__dirname + "/../index.html", "utf8");
  const pdfJs = fs.readFileSync(__dirname + "/../pdf.js", "utf8");
  const appJs = fs.readFileSync(__dirname + "/../app.js", "utf8");

  assert.ok(indexHtml.includes("Indu Enterprise"), "index.html must feature 'Indu Enterprise'");
  assert.ok(!indexHtml.includes("INDU RO SERVICE"), "index.html must not contain old name 'INDU RO SERVICE'");

  assert.ok(pdfJs.includes("Indu Enterprise"), "pdf.js must feature 'Indu Enterprise'");
  assert.ok(!pdfJs.includes("INDU RO SERVICE"), "pdf.js must not contain old name 'INDU RO SERVICE'");

  assert.ok(appJs.includes("Indu Enterprise"), "app.js must feature 'Indu Enterprise'");
});

test("Invoice PDF vector code contains zero profit references", () => {
  const pdfSource = fs.readFileSync(__dirname + "/../pdf.js", "utf8");
  const drawProfitMatch = pdfSource.match(/ops\.push.*[Pp]rofit/);
  assert.strictEqual(
    drawProfitMatch,
    null,
    "CRITICAL SECURITY: Found profit reference in PDF drawing stream!"
  );
});

test("WhatsApp sharing message template contains zero profit references", () => {
  const appSource = fs.readFileSync(__dirname + "/../app.js", "utf8");
  const waFunc = appSource.substring(
    appSource.indexOf("function shareWhatsAppInvoice"),
    appSource.indexOf("function bindEvents")
  );
  assert.ok(!waFunc.includes("profit"), "CRITICAL: WhatsApp message contains profit!");
  assert.ok(waFunc.includes("Indu Enterprise"), "WhatsApp template must rebrand to 'Indu Enterprise'");
});

// ---------------------------------------------------------------------
// 6. Serial Number Display Verification
// ---------------------------------------------------------------------
console.log("\n6. Serial Number Display in PDF & Preview:");

test("isValidSerialNo correctly detects empty, placeholder, or valid serials", () => {
  assert.strictEqual(app.isValidSerialNo(""), false);
  assert.strictEqual(app.isValidSerialNo("   "), false);
  assert.strictEqual(app.isValidSerialNo(null), false);
  assert.strictEqual(app.isValidSerialNo(undefined), false);
  assert.strictEqual(app.isValidSerialNo("Enter"), false);
  assert.strictEqual(app.isValidSerialNo("enter serial no"), false);
  assert.strictEqual(app.isValidSerialNo("none"), false);
  assert.strictEqual(app.isValidSerialNo("n/a"), false);
  assert.strictEqual(app.isValidSerialNo("-"), false);

  assert.strictEqual(app.isValidSerialNo("SN-12345"), true);
  assert.strictEqual(app.isValidSerialNo("RO-9876"), true);
});

// ---------------------------------------------------------------------
// 7. Supabase Database Schema & Sync Mapping
// ---------------------------------------------------------------------
console.log("\n7. Supabase Database Schema & Sync Mapping:");

test("toDbRow & fromDbRow correctly map type, discount, advance, valid_days", () => {
  const db = new InvoiceDatabase();

  const original = {
    id: "test-doc-1",
    type: "quotation",
    refNo: "QT-1002",
    customerName: "Senthil",
    customerPhone: "9876543210",
    issueDate: "2026-11-28",
    discount: 500,
    advance: 0,
    validDays: 30,
    items: [{ name: "RO Membrane", qty: 2, price: 1500 }],
  };

  const row = db.toDbRow(original);
  assert.strictEqual(row.type, "quotation");
  assert.strictEqual(row.ref_no, "QT-1002");
  assert.strictEqual(row.discount, 500);
  assert.strictEqual(row.valid_days, 30);

  const restored = db.fromDbRow(row);
  assert.strictEqual(restored.type, "quotation");
  assert.strictEqual(restored.refNo, "QT-1002");
  assert.strictEqual(restored.discount, 500);
  assert.strictEqual(restored.validDays, 30);
});

console.log("\n=================================================");
console.log(`Automated Test Suite Completed: ${passedTests}/${totalTests} Passed`);
console.log("=================================================");
