/**
 * Indu Enterprise — Invoices & Quotations Web Application
 * High-reliability, mobile-first, offline-ready
 */

const STORAGE_KEY = "indu_ro_invoices";
const DRAFT_KEY = "indu_ro_draft";
const THEME_KEY = "indu_theme";

const els = {
  customerName: typeof document !== "undefined" ? document.getElementById("customerName") : null,
  customerPhone: typeof document !== "undefined" ? document.getElementById("customerPhone") : null,
  refNo: typeof document !== "undefined" ? document.getElementById("refNo") : null,
  issueDate: typeof document !== "undefined" ? document.getElementById("issueDate") : null,
  paymentMode: typeof document !== "undefined" ? document.getElementById("paymentMode") : null,
  profit: typeof document !== "undefined" ? document.getElementById("profit") : null,
  discount: typeof document !== "undefined" ? document.getElementById("discount") : null,
  advance: typeof document !== "undefined" ? document.getElementById("advance") : null,
  validDays: typeof document !== "undefined" ? document.getElementById("validDays") : null,
  validUntilDisplay: typeof document !== "undefined" ? document.getElementById("validUntilDisplay") : null,
  notes: typeof document !== "undefined" ? document.getElementById("notes") : null,
  itemsList: typeof document !== "undefined" ? document.getElementById("itemsList") : null,
  editorTitle: typeof document !== "undefined" ? document.getElementById("editorTitle") : null,
  refNoLabel: typeof document !== "undefined" ? document.getElementById("refNoLabel") : null,
  issueDateLabel: typeof document !== "undefined" ? document.getElementById("issueDateLabel") : null,
  invoiceSpecificFields: typeof document !== "undefined" ? document.getElementById("invoiceSpecificFields") : null,
  quotationSpecificFields: typeof document !== "undefined" ? document.getElementById("quotationSpecificFields") : null,
  fieldAdvanceWrap: typeof document !== "undefined" ? document.getElementById("fieldAdvanceWrap") : null,
  btnConvertToInvoice: typeof document !== "undefined" ? document.getElementById("btnConvertToInvoice") : null,
  editorSubtotal: typeof document !== "undefined" ? document.getElementById("editorSubtotal") : null,
  editorDiscountItem: typeof document !== "undefined" ? document.getElementById("editorDiscountItem") : null,
  editorDiscountTotal: typeof document !== "undefined" ? document.getElementById("editorDiscountTotal") : null,
  editorGrandTotalLabel: typeof document !== "undefined" ? document.getElementById("editorGrandTotalLabel") : null,
  editorGrandTotal: typeof document !== "undefined" ? document.getElementById("editorGrandTotal") : null,
  editorAdvanceItem: typeof document !== "undefined" ? document.getElementById("editorAdvanceItem") : null,
  editorAdvanceTotal: typeof document !== "undefined" ? document.getElementById("editorAdvanceTotal") : null,
  editorBalanceItem: typeof document !== "undefined" ? document.getElementById("editorBalanceItem") : null,
  editorBalanceTotal: typeof document !== "undefined" ? document.getElementById("editorBalanceTotal") : null,
  editorProfitItem: typeof document !== "undefined" ? document.getElementById("editorProfitItem") : null,
  editorProfitTotal: typeof document !== "undefined" ? document.getElementById("editorProfitTotal") : null,
  btnSave: typeof document !== "undefined" ? document.getElementById("btnSave") : null,
  btnThemeToggle: typeof document !== "undefined" ? document.getElementById("btnThemeToggle") : null,

  // Live Sheet Preview Elements
  previewDocTag: typeof document !== "undefined" ? document.getElementById("previewDocTag") : null,
  previewCompanyName: typeof document !== "undefined" ? document.getElementById("previewCompanyName") : null,
  previewCustomerName: typeof document !== "undefined" ? document.getElementById("previewCustomerName") : null,
  previewCustomerPhone: typeof document !== "undefined" ? document.getElementById("previewCustomerPhone") : null,
  previewRefTag: typeof document !== "undefined" ? document.getElementById("previewRefTag") : null,
  previewRefNo: typeof document !== "undefined" ? document.getElementById("previewRefNo") : null,
  previewDateTag: typeof document !== "undefined" ? document.getElementById("previewDateTag") : null,
  previewDate: typeof document !== "undefined" ? document.getElementById("previewDate") : null,
  previewMetaThirdTag: typeof document !== "undefined" ? document.getElementById("previewMetaThirdTag") : null,
  previewPayment: typeof document !== "undefined" ? document.getElementById("previewPayment") : null,
  previewItems: typeof document !== "undefined" ? document.getElementById("previewItems") : null,
  previewQtyTotal: typeof document !== "undefined" ? document.getElementById("previewQtyTotal") : null,
  previewSubtotal: typeof document !== "undefined" ? document.getElementById("previewSubtotal") : null,
  previewDiscountRow: typeof document !== "undefined" ? document.getElementById("previewDiscountRow") : null,
  previewDiscount: typeof document !== "undefined" ? document.getElementById("previewDiscount") : null,
  previewGrandLabel: typeof document !== "undefined" ? document.getElementById("previewGrandLabel") : null,
  previewGrandTotal: typeof document !== "undefined" ? document.getElementById("previewGrandTotal") : null,
  previewAdvanceRow: typeof document !== "undefined" ? document.getElementById("previewAdvanceRow") : null,
  previewAdvance: typeof document !== "undefined" ? document.getElementById("previewAdvance") : null,
  previewBalanceRow: typeof document !== "undefined" ? document.getElementById("previewBalanceRow") : null,
  previewBalance: typeof document !== "undefined" ? document.getElementById("previewBalance") : null,
  previewWords: typeof document !== "undefined" ? document.getElementById("previewWords") : null,
  previewNotes: typeof document !== "undefined" ? document.getElementById("previewNotes") : null,
  previewTerms: typeof document !== "undefined" ? document.getElementById("previewTerms") : null,
  invoice: typeof document !== "undefined" ? document.getElementById("invoice") : null,
  toast: typeof document !== "undefined" ? document.getElementById("toast") : null,

  // Dashboard Elements
  viewDashboard: typeof document !== "undefined" ? document.getElementById("viewDashboard") : null,
  viewCreate: typeof document !== "undefined" ? document.getElementById("viewCreate") : null,
  toolbarSubtitle: typeof document !== "undefined" ? document.getElementById("toolbarSubtitle") : null,
  toolbarCreateActions: typeof document !== "undefined" ? document.getElementById("toolbarCreateActions") : null,
  dashHeroLabel: typeof document !== "undefined" ? document.getElementById("dashHeroLabel") : null,
  dashHeroAmount: typeof document !== "undefined" ? document.getElementById("dashHeroAmount") : null,
  dashHeroMeta: typeof document !== "undefined" ? document.getElementById("dashHeroMeta") : null,
  dashCount: typeof document !== "undefined" ? document.getElementById("dashCount") : null,
  dashRevenue: typeof document !== "undefined" ? document.getElementById("dashRevenue") : null,
  dashProfit: typeof document !== "undefined" ? document.getElementById("dashProfit") : null,
  dashQuotationsCount: typeof document !== "undefined" ? document.getElementById("dashQuotationsCount") : null,
  dashPeriodLabel: typeof document !== "undefined" ? document.getElementById("dashPeriodLabel") : null,
  dashList: typeof document !== "undefined" ? document.getElementById("dashList") : null,
  dashEmpty: typeof document !== "undefined" ? document.getElementById("dashEmpty") : null,
};

let items = [];
let currentId = null;
let currentDocType = "invoice"; // "invoice" | "quotation"
let toastTimer = null;
let currentPeriod = "day"; // "day" | "week" | "month" | "year"
let currentDashMode = "bill"; // "bill" | "profit"
let currentDocFilter = "all"; // "all" | "invoice" | "quotation"
let currentView = "dashboard";
let isSaving = false;

/* ---------- financial & calculation helpers ---------- */

function roundPaise(val) {
  const n = Number(val);
  if (!Number.isFinite(n)) return 0;
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function parseNum(value) {
  const n = parseFloat(value);
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

function formatMoney(n) {
  const num = roundPaise(n);
  return num.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatMoneyShort(n) {
  const num = roundPaise(n);
  if (num >= 100000) {
    const inL = num / 100000;
    return (inL % 1 === 0 ? inL.toFixed(0) : inL.toFixed(1)) + "L";
  }
  if (num >= 1000) {
    return num.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }
  return formatMoney(num);
}

function formatQty(n) {
  const num = Number(n) || 0;
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
}

function calcTotals(state) {
  let qtyTotal = 0;
  let subtotalPaise = 0;

  (state.items || []).forEach((it) => {
    const q = parseNum(it.qty);
    const p = parseNum(it.price);
    const rowPaise = Math.round(roundPaise(q * p) * 100);
    qtyTotal = roundPaise(qtyTotal + q);
    subtotalPaise += rowPaise;
  });

  const subtotal = subtotalPaise / 100;
  const discount = roundPaise(parseNum(state.discount));
  const grandTotal = Math.max(0, roundPaise(subtotal - discount));
  const advance = roundPaise(parseNum(state.advance));
  const balanceDue = Math.max(0, roundPaise(grandTotal - advance));

  return {
    qtyTotal,
    subtotal,
    discount,
    grandTotal,
    total: grandTotal, // for backwards compatibility
    advance,
    balanceDue,
  };
}

/* ---------- date helpers (timezone-safe, ISO calendar normalized) ---------- */

function extractISODate(value) {
  if (!value) return "";
  if (value instanceof Date && !isNaN(value)) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
  }
  const str = String(value).trim();
  const m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${m[1]}-${pad(Number(m[2]))}-${pad(Number(m[3]))}`;
  }
  return "";
}

function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function formatDateDisplay(iso) {
  const clean = extractISODate(iso);
  if (!clean) return "—";
  const [y, m, d] = clean.split("-");
  return `${d}/${m}/${y}`;
}

/* ---------- quotation validity calculation ---------- */

function calcQuotationValidity(issueDateIso, validDays = 15) {
  const cleanDate = extractISODate(issueDateIso) || todayISO();
  const [y, m, d] = cleanDate.split("-").map(Number);
  if (!y || !m || !d) return "";

  const days = parseInt(validDays, 10) || 15;
  const targetDate = new Date(y, m - 1, d + days);

  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(targetDate.getDate())}/${pad(targetDate.getMonth() + 1)}/${targetDate.getFullYear()}`;
}

/* ---------- reference number generators (separate invoice vs quotation) ---------- */

function generateRefNo(type = currentDocType) {
  const list = loadInvoices();

  if (type === "quotation") {
    // Find highest QT number: QT-1001, QT-1002...
    let maxQt = 1000;
    list.forEach((doc) => {
      const ref = String(doc.refNo || "").trim();
      const m = ref.match(/^QT-(\d+)$/i);
      if (m) {
        const num = parseInt(m[1], 10);
        if (num > maxQt) maxQt = num;
      }
    });
    return `QT-${maxQt + 1}`;
  }

  // Standard invoice number (numeric sequence or 5-digit number)
  let maxInv = 0;
  list.forEach((doc) => {
    if (doc.type !== "quotation") {
      const ref = String(doc.refNo || "").trim();
      if (/^\d{4,6}$/.test(ref)) {
        const num = parseInt(ref, 10);
        if (num > maxInv) maxInv = num;
      }
    }
  });

  if (maxInv >= 1000) {
    return String(maxInv + 1);
  }
  return Date.now().toString().slice(-5);
}

function showToast(message, duration = 2400) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast && els.toast.classList.remove("show"), duration);
}

/* ---------- warranty calculations (month-end rollover safe) ---------- */

function parseWarranty(warrantyText) {
  if (warrantyText === undefined || warrantyText === null) {
    return { value: 1, unit: "Year" };
  }
  const clean = String(warrantyText).trim().toLowerCase();
  if (clean === "" || clean === "none" || clean === "no warranty" || clean === "na" || clean === "n/a" || clean === "0") {
    return { value: "", unit: "Year" };
  }
  const yearMatch = clean.match(/(\d+)\s*y/);
  const monthMatch = clean.match(/(\d+)\s*m/);
  if (yearMatch) {
    return { value: parseInt(yearMatch[1], 10), unit: "Year" };
  }
  if (monthMatch) {
    return { value: parseInt(monthMatch[1], 10), unit: "Month" };
  }
  const numOnly = parseInt(clean, 10);
  if (!isNaN(numOnly) && numOnly > 0) {
    return { value: numOnly, unit: "Year" };
  }
  return { value: 1, unit: "Year" };
}

function buildWarrantyText(value, unit = "Year") {
  if (value === "" || value === null || value === undefined) return "";
  const num = parseInt(value, 10);
  if (isNaN(num) || num <= 0) return "No Warranty";
  const normalizedUnit = String(unit).toLowerCase().startsWith("m") ? "Month" : "Year";
  const plural = num > 1 ? `${normalizedUnit}s` : normalizedUnit;
  return `${num} ${plural}`;
}

function isValidSerialNo(val) {
  if (!val) return false;
  const s = String(val).trim();
  if (!s) return false;
  const lower = s.toLowerCase();
  if (
    lower === "enter" ||
    lower === "enter serial" ||
    lower === "enter serial no" ||
    lower === "none" ||
    lower === "na" ||
    lower === "n/a" ||
    lower === "-"
  ) {
    return false;
  }
  return true;
}

function calcWarrantyValidity(issueDateIso, warrantyText) {
  const cleanDate = extractISODate(issueDateIso);
  if (!cleanDate || !warrantyText) return "";
  const clean = String(warrantyText).trim().toLowerCase();
  if (clean === "" || clean === "none" || clean === "no warranty" || clean === "na" || clean === "n/a" || clean === "0") {
    return "";
  }

  const [y, m, d] = cleanDate.split("-").map(Number);
  if (!y || !m || !d) return "";

  const yearMatch = clean.match(/(\d+)\s*y/);
  const monthMatch = clean.match(/(\d+)\s*m/);

  let targetYear = y;
  let targetMonth = m - 1; // 0-indexed month
  let targetDay = d;

  if (yearMatch) {
    const years = parseInt(yearMatch[1], 10);
    if (isNaN(years) || years <= 0) return "";
    targetYear += years;
  } else if (monthMatch) {
    const months = parseInt(monthMatch[1], 10);
    if (isNaN(months) || months <= 0) return "";
    const totalMonths = targetMonth + months;
    targetYear += Math.floor(totalMonths / 12);
    targetMonth = ((totalMonths % 12) + 12) % 12;
  } else {
    const numOnly = parseInt(clean, 10);
    if (!isNaN(numOnly) && numOnly > 0) {
      targetYear += numOnly;
    } else {
      return "";
    }
  }

  // Safe month-end clamping (handles Feb 28, Feb 29 in leap year, 30, 31)
  const maxDaysInTargetMonth = new Date(targetYear, targetMonth + 1, 0).getDate();
  targetDay = Math.min(targetDay, maxDaysInTargetMonth);

  // Expiration is target date minus 1 day (standard warranty convention)
  const resultDate = new Date(targetYear, targetMonth, targetDay);
  resultDate.setDate(resultDate.getDate() - 1);

  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(resultDate.getDate())}/${pad(resultDate.getMonth() + 1)}/${resultDate.getFullYear()}`;
}

/* ---------- amount in words (Indian numbering system) ---------- */

function numberToWordsIndian(num) {
  const n = roundPaise(num);
  if (!Number.isFinite(n) || n === 0) return "Zero Rupees Only";

  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen"
  ];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function convertTwoDigits(val) {
    if (val < 20) return a[val];
    const tens = Math.floor(val / 10);
    const units = val % 10;
    return b[tens] + (units ? "-" + a[units] : "");
  }

  function convertThreeDigits(val) {
    const hundred = Math.floor(val / 100);
    const rest = val % 100;
    let res = "";
    if (hundred > 0) res += a[hundred] + " Hundred";
    if (rest > 0) res += (res ? " " : "") + convertTwoDigits(rest);
    return res;
  }

  const intPart = Math.floor(n);
  const paise = Math.round((n - intPart) * 100);

  let crores = Math.floor(intPart / 10000000);
  let rem = intPart % 10000000;
  let lakhs = Math.floor(rem / 100000);
  rem = rem % 100000;
  let thousands = Math.floor(rem / 1000);
  let hundreds = rem % 1000;

  let words = "";
  if (crores > 0) words += convertThreeDigits(crores) + " Crore ";
  if (lakhs > 0) words += convertThreeDigits(lakhs) + " Lakh ";
  if (thousands > 0) words += convertThreeDigits(thousands) + " Thousand ";
  if (hundreds > 0) words += convertThreeDigits(hundreds) + " ";

  words = words.trim();
  let result = words ? words + " Rupees" : "";

  if (paise > 0) {
    const paiseWords = convertTwoDigits(paise) + " Paise";
    result = result ? `${result} and ${paiseWords}` : `${paiseWords}`;
  }

  return (result ? result : "Zero Rupees") + " Only";
}

/* ---------- theme management (light & dark mode) ---------- */

function initTheme() {
  let theme = "light";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      theme = saved;
    } else if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }
  } catch (e) {
    // fallback light
  }
  applyTheme(theme);
}

function applyTheme(theme) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
}

function toggleTheme() {
  if (typeof document === "undefined") return;
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(`Switched to ${next} mode`);
}

/* ---------- navigation ---------- */

function showView(view) {
  currentView = view;
  const isDash = view === "dashboard";

  if (els.viewDashboard) els.viewDashboard.classList.toggle("hidden", !isDash);
  if (els.viewCreate) els.viewCreate.classList.toggle("hidden", isDash);

  if (els.toolbarSubtitle) {
    if (isDash) {
      els.toolbarSubtitle.textContent = "Dashboard";
    } else {
      const isQuotation = currentDocType === "quotation";
      const docLabel = isQuotation ? "Quotation" : "Invoice";
      els.toolbarSubtitle.textContent = currentId && els.refNo && els.refNo.value
        ? `Edit ${docLabel.toLowerCase()} #${els.refNo.value}`
        : `Create ${docLabel.toLowerCase()}`;
    }
  }
  if (els.toolbarCreateActions) els.toolbarCreateActions.hidden = isDash;

  if (typeof document !== "undefined") {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      const active = btn.dataset.nav === view;
      btn.classList.toggle("active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
  }

  if (isDash) renderDashboard();
  if (typeof window !== "undefined" && window.scrollTo) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

/* ---------- document type switching (Invoice vs Quotation) ---------- */

function setDocType(type, preserveRefNo = false) {
  currentDocType = type === "quotation" ? "quotation" : "invoice";
  const isQuotation = currentDocType === "quotation";

  // Update Toggle UI
  if (typeof document !== "undefined") {
    document.querySelectorAll(".doc-toggle-btn").forEach((btn) => {
      const active = btn.dataset.type === currentDocType;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", active ? "true" : "false");
    });
  }

  // Update Field Labels & Visibility
  if (els.editorTitle) {
    els.editorTitle.textContent = isQuotation ? "Quotation details" : "Invoice details";
  }
  if (els.refNoLabel) {
    els.refNoLabel.textContent = isQuotation ? "Quotation No" : "Invoice No";
  }
  if (els.issueDateLabel) {
    els.issueDateLabel.textContent = isQuotation ? "Date of estimate" : "Date of issue";
  }
  if (els.invoiceSpecificFields) {
    els.invoiceSpecificFields.style.display = isQuotation ? "none" : "";
  }
  if (els.quotationSpecificFields) {
    els.quotationSpecificFields.style.display = isQuotation ? "" : "none";
  }
  if (els.fieldAdvanceWrap) {
    els.fieldAdvanceWrap.style.display = isQuotation ? "none" : "";
  }
  if (els.editorGrandTotalLabel) {
    els.editorGrandTotalLabel.textContent = isQuotation ? "Estimate Total" : "Grand Total";
  }
  if (els.editorProfitItem) {
    els.editorProfitItem.style.display = isQuotation ? "none" : "";
  }
  if (els.btnConvertToInvoice) {
    els.btnConvertToInvoice.style.display = isQuotation ? "" : "none";
  }

  // If changing type on a new document, generate corresponding reference number
  if (!preserveRefNo && els.refNo) {
    els.refNo.value = generateRefNo(currentDocType);
  }

  updateValidUntilDisplay();
  updatePreview();
  persistDraft();
}

function updateValidUntilDisplay() {
  if (!els.validUntilDisplay || !els.issueDate) return;
  const days = els.validDays ? parseInt(els.validDays.value, 10) || 15 : 15;
  const validUntil = calcQuotationValidity(els.issueDate.value, days);
  els.validUntilDisplay.textContent = `${validUntil} (${days} days)`;
}

/* ---------- form state ---------- */

function getFormState() {
  const isQuotation = currentDocType === "quotation";
  const validDaysNum = els.validDays ? parseInt(els.validDays.value, 10) || 15 : 15;
  const issueDateVal = els.issueDate ? extractISODate(els.issueDate.value) || todayISO() : todayISO();

  return {
    id: currentId || (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    type: currentDocType,
    customerName: els.customerName ? els.customerName.value.trim() : "",
    customerPhone: els.customerPhone ? els.customerPhone.value.trim() : "",
    refNo: els.refNo ? els.refNo.value.trim() : "",
    issueDate: issueDateVal,
    validDays: validDaysNum,
    validUntil: isQuotation ? calcQuotationValidity(issueDateVal, validDaysNum) : "",
    paymentMode: els.paymentMode ? els.paymentMode.value.trim() : "Paid – UPI / Cash",
    profit: !isQuotation && els.profit && els.profit.value !== "" ? roundPaise(parseNum(els.profit.value)) : 0,
    discount: els.discount && els.discount.value !== "" ? roundPaise(parseNum(els.discount.value)) : 0,
    advance: !isQuotation && els.advance && els.advance.value !== "" ? roundPaise(parseNum(els.advance.value)) : 0,
    notes: els.notes ? els.notes.value.trim() : "",
    items: items.map((it) => ({
      name: (it.name || "").trim(),
      serialNo: (it.serialNo || "").trim(),
      warrantyValue: it.warrantyValue !== undefined ? it.warrantyValue : "",
      warrantyUnit: it.warrantyUnit || "Year",
      warranty: (it.warranty || "").trim(),
      validTill: (it.validTill || "").trim(),
      qty: parseNum(it.qty),
      price: parseNum(it.price),
    })),
    updatedAt: new Date().toISOString(),
  };
}

/* ---------- items UI ---------- */

function addItem(data = { name: "", serialNo: "", warrantyValue: 1, warrantyUnit: "Year", warranty: "1 Year", validTill: "", qty: 1, price: "" }) {
  const issueDate = els.issueDate ? extractISODate(els.issueDate.value) || todayISO() : todayISO();
  let warrantyValue = data.warrantyValue;
  let warrantyUnit = data.warrantyUnit;
  if (warrantyValue === undefined || warrantyUnit === undefined) {
    const parsed = parseWarranty(data.warranty !== undefined ? data.warranty : "1 Year");
    warrantyValue = parsed.value;
    warrantyUnit = parsed.unit;
  }
  const warranty = buildWarrantyText(warrantyValue, warrantyUnit);
  const validTill = data.validTill || calcWarrantyValidity(issueDate, warranty);

  items.push({
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    name: data.name || "",
    serialNo: data.serialNo || "",
    warrantyValue: warrantyValue,
    warrantyUnit: warrantyUnit,
    warranty: warranty,
    validTill: validTill,
    qty: data.qty !== undefined && data.qty !== "" ? parseNum(data.qty) : 1,
    price: data.price !== undefined && data.price !== "" ? parseNum(data.price) : "",
  });

  renderItems();
  updatePreview();
  persistDraft();
}

function removeItem(id) {
  items = items.filter((it) => it.id !== id);
  if (items.length === 0) addItem();
  else {
    renderItems();
    updatePreview();
    persistDraft();
  }
}

function renderItems() {
  if (!els.itemsList) return;
  els.itemsList.innerHTML = "";

  items.forEach((it, index) => {
    const card = document.createElement("div");
    card.className = "item-card";
    card.dataset.id = it.id;
    card.innerHTML = `
      <div class="item-card-top">
        <span>Item ${index + 1}</span>
        <button type="button" class="btn-remove" data-action="remove">Remove</button>
      </div>
      <div class="item-grid">
        <label class="field-name">
          <span>Product name</span>
          <input type="text" data-field="name" value="${escapeAttr(it.name)}" placeholder="e.g. Aqua RO machine" />
        </label>
        <label class="field-serial">
          <span>Serial No (optional)</span>
          <input type="text" data-field="serialNo" value="${escapeAttr(it.serialNo)}" placeholder="e.g. SN-12345" />
        </label>
        <div class="field-warranty">
          <div class="warranty-two-inputs">
            <label>
              <span>Warranty duration</span>
              <input type="number" data-field="warrantyValue" min="0" step="1" inputmode="numeric" value="${escapeAttr(it.warrantyValue)}" placeholder="e.g. 1" />
            </label>
            <label>
              <span>Unit</span>
              <select data-field="warrantyUnit">
                <option value="Year" ${it.warrantyUnit === "Year" ? "selected" : ""}>Year</option>
                <option value="Month" ${it.warrantyUnit === "Month" ? "selected" : ""}>Month</option>
              </select>
            </label>
          </div>
          <span class="valid-till-hint" data-hint>${it.validTill ? `Valid till ${escapeHtml(it.validTill)}` : ""}</span>
        </div>
        <label>
          <span>Qty</span>
          <input type="number" data-field="qty" min="0" step="0.01" inputmode="decimal" value="${escapeAttr(it.qty)}" />
        </label>
        <label>
          <span>Price (₹)</span>
          <input type="number" data-field="price" min="0" step="0.01" inputmode="decimal" value="${escapeAttr(it.price)}" />
        </label>
      </div>
      <div class="item-amount">Amount: ₹ <span data-amount>0.00</span></div>
    `;

    const amountEl = card.querySelector("[data-amount]");
    const hintEl = card.querySelector("[data-hint]");
    const lineTotal = roundPaise(parseNum(it.qty) * parseNum(it.price));
    amountEl.textContent = formatMoney(lineTotal);

    card.querySelector('[data-action="remove"]').addEventListener("click", () => {
      removeItem(it.id);
    });

    const onFieldChange = (el) => {
      const field = el.dataset.field;
      it[field] = el.value;
      if (field === "qty" || field === "price") {
        it[field] = el.value !== "" ? parseNum(el.value) : "";
      }
      if (field === "warrantyValue" || field === "warrantyUnit") {
        it.warranty = buildWarrantyText(it.warrantyValue, it.warrantyUnit);
        it.validTill = calcWarrantyValidity(els.issueDate.value, it.warranty);
        hintEl.textContent = it.validTill ? `Valid till ${it.validTill}` : "";
      }
      const updatedTotal = roundPaise(parseNum(it.qty) * parseNum(it.price));
      amountEl.textContent = formatMoney(updatedTotal);
      updatePreview();
      persistDraft();
    };

    card.querySelectorAll("input, select").forEach((control) => {
      control.addEventListener("input", () => onFieldChange(control));
      control.addEventListener("change", () => onFieldChange(control));
    });

    els.itemsList.appendChild(card);
  });
}

function escapeAttr(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ---------- live sheet preview update ---------- */

function updatePreview() {
  const state = getFormState();
  const totals = calcTotals(state);
  const isQuotation = state.type === "quotation";

  // Summary box updates in editor
  if (els.editorSubtotal) {
    els.editorSubtotal.textContent = `₹ ${formatMoney(totals.subtotal)}`;
  }
  if (els.editorDiscountItem && els.editorDiscountTotal) {
    if (totals.discount > 0) {
      els.editorDiscountItem.style.display = "";
      els.editorDiscountTotal.textContent = `-₹ ${formatMoney(totals.discount)}`;
    } else {
      els.editorDiscountItem.style.display = "none";
    }
  }
  if (els.editorGrandTotal) {
    els.editorGrandTotal.textContent = `₹ ${formatMoney(totals.grandTotal)}`;
  }
  if (els.editorAdvanceItem && els.editorAdvanceTotal) {
    if (!isQuotation && totals.advance > 0) {
      els.editorAdvanceItem.style.display = "";
      els.editorAdvanceTotal.textContent = `₹ ${formatMoney(totals.advance)}`;
    } else {
      els.editorAdvanceItem.style.display = "none";
    }
  }
  if (els.editorBalanceItem && els.editorBalanceTotal) {
    if (!isQuotation && (totals.advance > 0 || String(state.paymentMode || "").includes("Advance") || String(state.paymentMode || "").includes("Pending"))) {
      els.editorBalanceItem.style.display = "";
      els.editorBalanceTotal.textContent = `₹ ${formatMoney(totals.balanceDue)}`;
    } else {
      els.editorBalanceItem.style.display = "none";
    }
  }
  if (els.editorProfitTotal) {
    els.editorProfitTotal.textContent = `₹ ${formatMoney(parseNum(state.profit))}`;
  }

  // Live Sheet Preview Tags & Labels
  if (els.previewDocTag) {
    els.previewDocTag.textContent = isQuotation ? "QUOTATION" : "TAX INVOICE";
    els.previewDocTag.className = isQuotation ? "tag tag-quotation" : "tag";
  }
  if (els.previewCompanyName) els.previewCompanyName.textContent = "Indu Enterprise";
  if (els.previewCustomerName) els.previewCustomerName.textContent = state.customerName || "Customer Name";
  if (els.previewCustomerPhone) els.previewCustomerPhone.textContent = state.customerPhone || "—";

  if (els.previewRefTag) {
    els.previewRefTag.textContent = isQuotation ? "QUOTATION NO" : "INVOICE NO";
  }
  if (els.previewRefNo) els.previewRefNo.textContent = state.refNo || "—";

  if (els.previewDateTag) {
    els.previewDateTag.textContent = isQuotation ? "DATE OF ESTIMATE" : "DATE OF ISSUE";
  }
  if (els.previewDate) els.previewDate.textContent = formatDateDisplay(state.issueDate);

  if (els.previewMetaThirdTag) {
    els.previewMetaThirdTag.textContent = isQuotation ? "VALID UNTIL" : "PAYMENT STATUS";
  }
  if (els.previewPayment) {
    if (isQuotation) {
      const vUntil = state.validUntil || calcQuotationValidity(state.issueDate, state.validDays);
      els.previewPayment.textContent = `${vUntil} (${state.validDays || 15} days)`;
    } else {
      els.previewPayment.textContent = state.paymentMode || "Paid – UPI / Cash";
    }
  }

  // Preview Items Table
  if (els.previewItems) {
    const filled = state.items.filter((it) => it.name || it.qty || it.price);
    if (filled.length === 0) {
      els.previewItems.innerHTML =
        '<tr class="empty-row"><td colspan="6">No products added</td></tr>';
    } else {
      els.previewItems.innerHTML = filled
        .map((it, i) => {
          const lineAmt = roundPaise(parseNum(it.qty) * parseNum(it.price));
          const cleanSerial = String(it.serialNo || "").trim();
          const serialHtml = isValidSerialNo(cleanSerial)
            ? `<span class="sub">Serial no: ${escapeHtml(cleanSerial)}</span>`
            : "";
          const warrantyHtml = it.warranty
            ? `<span class="warr">${escapeHtml(it.warranty)}</span>`
            : "—";
          const validityHtml = it.validTill
            ? `<span class="sub">Valid till ${escapeHtml(it.validTill)}</span>`
            : "";

          return `<tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(it.name) || "—"}${serialHtml}</td>
            <td>${warrantyHtml}${validityHtml}</td>
            <td class="n">${formatQty(it.qty)}</td>
            <td class="n">${formatMoney(it.price)}</td>
            <td class="n">${formatMoney(lineAmt)}</td>
          </tr>`;
        })
        .join("");
    }
  }

  if (els.previewQtyTotal) els.previewQtyTotal.textContent = formatQty(totals.qtyTotal);
  if (els.previewSubtotal) els.previewSubtotal.textContent = `₹ ${formatMoney(totals.subtotal)}`;

  if (els.previewDiscountRow && els.previewDiscount) {
    if (totals.discount > 0) {
      els.previewDiscountRow.style.display = "";
      els.previewDiscount.textContent = `-₹ ${formatMoney(totals.discount)}`;
    } else {
      els.previewDiscountRow.style.display = "none";
    }
  }

  if (els.previewGrandLabel) {
    els.previewGrandLabel.textContent = isQuotation ? "Estimate total" : "Grand total";
  }
  if (els.previewGrandTotal) {
    els.previewGrandTotal.textContent = `₹ ${formatMoney(totals.grandTotal)}`;
  }

  if (els.previewAdvanceRow && els.previewAdvance) {
    if (!isQuotation && totals.advance > 0) {
      els.previewAdvanceRow.style.display = "";
      els.previewAdvance.textContent = `₹ ${formatMoney(totals.advance)}`;
    } else {
      els.previewAdvanceRow.style.display = "none";
    }
  }

  if (els.previewBalanceRow && els.previewBalance) {
    if (!isQuotation && (totals.advance > 0 || String(state.paymentMode || "").includes("Advance") || String(state.paymentMode || "").includes("Pending"))) {
      els.previewBalanceRow.style.display = "";
      els.previewBalance.textContent = `₹ ${formatMoney(totals.balanceDue)}`;
    } else {
      els.previewBalanceRow.style.display = "none";
    }
  }

  if (els.previewWords) {
    els.previewWords.textContent = `Amount in words: ${numberToWordsIndian(totals.grandTotal)}`;
  }

  if (els.previewNotes) {
    if (state.notes) {
      els.previewNotes.hidden = false;
      els.previewNotes.textContent = state.notes;
    } else {
      els.previewNotes.hidden = true;
      els.previewNotes.textContent = "";
    }
  }

  if (els.previewTerms) {
    els.previewTerms.textContent = isQuotation
      ? "Note: This is an estimate quotation and not a tax invoice. Prices are valid until expiry date."
      : "Terms: Warranty covers manufacturing defects only. Physical damage & electrical burnout not covered.";
  }
}

/* ---------- storage ---------- */

function loadInvoices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveInvoices(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn("saveInvoices failed:", e);
  }
}

function persistDraft() {
  try {
    const state = getFormState();
    localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("persistDraft failed:", e);
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch (e) {
    console.warn("clearDraft failed:", e);
  }
}

function applyState(state) {
  currentId = state.id || null;
  currentDocType = state.type === "quotation" ? "quotation" : "invoice";

  if (els.customerName) els.customerName.value = state.customerName || "";
  if (els.customerPhone) els.customerPhone.value = state.customerPhone || "";
  if (els.refNo) els.refNo.value = state.refNo || generateRefNo(currentDocType);
  if (els.issueDate) els.issueDate.value = extractISODate(state.issueDate) || todayISO();
  if (els.validDays) els.validDays.value = state.validDays || 15;
  if (els.paymentMode) els.paymentMode.value = state.paymentMode || "Paid – UPI / Cash";
  if (els.profit) els.profit.value = state.profit !== undefined && state.profit !== null && state.profit !== "" ? state.profit : "";
  if (els.discount) els.discount.value = state.discount !== undefined && state.discount !== null && state.discount !== "" ? state.discount : "";
  if (els.advance) els.advance.value = state.advance !== undefined && state.advance !== null && state.advance !== "" ? state.advance : "";
  if (els.notes) els.notes.value = state.notes || "";

  items = (state.items && state.items.length
    ? state.items
    : [{ name: "", serialNo: "", warrantyValue: 1, warrantyUnit: "Year", warranty: "1 Year", validTill: "", qty: 1, price: "" }]
  ).map((it) => {
    let warrantyValue = it.warrantyValue;
    let warrantyUnit = it.warrantyUnit;
    if (warrantyValue === undefined || warrantyUnit === undefined) {
      const parsed = parseWarranty(it.warranty !== undefined ? it.warranty : "1 Year");
      warrantyValue = parsed.value;
      warrantyUnit = parsed.unit;
    }
    const warranty = buildWarrantyText(warrantyValue, warrantyUnit);
    const validTill = it.validTill || calcWarrantyValidity(state.issueDate || todayISO(), warranty);
    return {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      name: it.name || "",
      serialNo: it.serialNo || "",
      warrantyValue: warrantyValue,
      warrantyUnit: warrantyUnit,
      warranty: warranty,
      validTill: validTill,
      qty: it.qty !== undefined && it.qty !== "" ? parseNum(it.qty) : 1,
      price: it.price !== undefined && it.price !== "" ? parseNum(it.price) : "",
    };
  });

  setDocType(currentDocType, true);
  renderItems();
  updatePreview();
}

function newInvoice(forceType = null) {
  const type = forceType || currentDocType || "invoice";
  currentId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());

  applyState({
    id: currentId,
    type: type,
    customerName: "",
    customerPhone: "",
    refNo: generateRefNo(type),
    issueDate: todayISO(),
    validDays: 15,
    paymentMode: "Paid – UPI / Cash",
    profit: "",
    discount: "",
    advance: "",
    notes: "",
    items: [{ name: "", serialNo: "", warrantyValue: 1, warrantyUnit: "Year", warranty: "1 Year", validTill: "", qty: 1, price: "" }],
  });

  clearDraft();
  if (els.toolbarSubtitle && currentView === "create") {
    els.toolbarSubtitle.textContent = type === "quotation" ? "Create quotation" : "Create invoice";
  }
  showToast(type === "quotation" ? "New quotation ready" : "New invoice ready");
}

/* ---------- "Convert to invoice" action ---------- */

function convertQuotationToInvoice(quotation) {
  if (!quotation) return;

  const newId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  const newRefNo = generateRefNo("invoice");

  const invoiceState = {
    ...quotation,
    id: newId,
    type: "invoice",
    refNo: newRefNo,
    issueDate: todayISO(),
    paymentMode: "Paid – UPI / Cash",
    advance: quotation.advance || "",
    profit: "",
    notes: quotation.notes || "",
  };

  applyState(invoiceState);
  showView("create");
  if (els.toolbarSubtitle) {
    els.toolbarSubtitle.textContent = `New Invoice #${newRefNo} (from ${quotation.refNo})`;
  }
  showToast(`Converted ${quotation.refNo} to new invoice #${newRefNo} — Ready to save!`, 3200);
}

/* ---------- save & delete operations ---------- */

async function saveInvoice() {
  if (isSaving) return;

  const state = getFormState();
  const isQuotation = state.type === "quotation";
  const docTypeLabel = isQuotation ? "quotation" : "invoice";

  if (!state.customerName) {
    showToast("Enter customer name");
    if (els.customerName) els.customerName.focus();
    return;
  }
  if (!state.customerPhone || state.customerPhone.length < 10) {
    showToast("Enter 10-digit customer mobile number");
    if (els.customerPhone) els.customerPhone.focus();
    return;
  }
  const hasItem = state.items.some((it) => it.name && it.qty > 0);
  if (!hasItem) {
    showToast("Add at least one product with name and quantity");
    return;
  }

  isSaving = true;
  if (els.btnSave) {
    els.btnSave.disabled = true;
    els.btnSave.textContent = "Saving…";
  }

  try {
    currentId = state.id;
    state.updatedAt = new Date().toISOString();

    // 1. Save to local storage
    const list = loadInvoices();
    const idx = list.findIndex((inv) => inv.id === state.id);
    if (idx >= 0) list[idx] = state;
    else list.unshift(state);
    saveInvoices(list);

    // 2. Clear draft since changes are successfully saved
    clearDraft();

    // 3. Update dashboard immediately without requiring page reload
    renderDashboard();
    if (els.toolbarSubtitle && currentView === "create") {
      els.toolbarSubtitle.textContent = `Edit ${docTypeLabel} #${state.refNo}`;
    }
    showToast(`${isQuotation ? "Quotation" : "Invoice"} saved successfully`);

    // 4. Persist to Supabase
    if (window.invoiceDb) {
      const res = await window.invoiceDb.saveInvoice(state);
      if (res && res.localOnly === false) {
        showToast("Saved & synced to Cloud");
      } else if (res && res.localOnly === true) {
        showToast("Saved locally (waiting to sync)");
      }
    }
  } catch (err) {
    console.error("Save error:", err);
    showToast("Unable to save. Please try again.");
  } finally {
    isSaving = false;
    if (els.btnSave) {
      els.btnSave.disabled = false;
      els.btnSave.textContent = "Save document";
    }
  }
}

function deleteInvoice(id) {
  if (!id) return;
  const strId = String(id);
  const list = loadInvoices().filter((inv) => String(inv.id) !== strId);
  saveInvoices(list);

  if (window.invoiceDb) {
    window.invoiceDb.deleteInvoice(strId);
  }

  if (String(currentId) === strId) {
    clearDraft();
    newInvoice();
  }

  renderDashboard();
  showToast("Document deleted");
}

function openInvoice(inv) {
  applyState(inv);
  showView("create");
  if (els.toolbarSubtitle) {
    const isQuotation = inv.type === "quotation";
    els.toolbarSubtitle.textContent = `Edit ${isQuotation ? "quotation" : "invoice"} #${inv.refNo || ""}`;
  }
  showToast(`${inv.type === "quotation" ? "Quotation" : "Invoice"} loaded`);
}

/* ---------- dashboard filters (timezone-safe, inclusive calendar bounds) ---------- */

function getPeriodBounds(period, refDate = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  const y = refDate.getFullYear();
  const m = refDate.getMonth();
  const d = refDate.getDate();
  const refIso = `${y}-${pad(m + 1)}-${pad(d)}`;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  if (period === "day") {
    const isToday = refIso === todayISO();
    return {
      start: refIso,
      end: refIso,
      label: isToday ? `Today · ${d} ${months[m]} ${y}` : `${d} ${months[m]} ${y}`,
    };
  }

  if (period === "week") {
    const dayOfWeek = refDate.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(y, m, d + mondayOffset);
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    const start = `${monday.getFullYear()}-${pad(monday.getMonth() + 1)}-${pad(monday.getDate())}`;
    const end = `${sunday.getFullYear()}-${pad(sunday.getMonth() + 1)}-${pad(sunday.getDate())}`;
    const label = `${monday.getDate()} ${months[monday.getMonth()]} – ${sunday.getDate()} ${months[sunday.getMonth()]} ${sunday.getFullYear()}`;
    return { start, end, label };
  }

  if (period === "month") {
    const lastDay = new Date(y, m + 1, 0).getDate();
    const start = `${y}-${pad(m + 1)}-01`;
    const end = `${y}-${pad(m + 1)}-${pad(lastDay)}`;
    return {
      start,
      end,
      label: `${months[m]} ${y}`,
    };
  }

  // Year filter
  return {
    start: `${y}-01-01`,
    end: `${y}-12-31`,
    label: `Year ${y}`,
  };
}

function filterInvoicesByPeriod(invoices, period, refDate = new Date(), docFilter = "all") {
  const { start, end, label } = getPeriodBounds(period, refDate);

  let filtered = (invoices || []).filter((inv) => {
    const iso = extractISODate(inv.issueDate);
    if (!iso) return false;
    return iso >= start && iso <= end;
  });

  if (docFilter === "invoice") {
    filtered = filtered.filter((inv) => inv.type !== "quotation");
  } else if (docFilter === "quotation") {
    filtered = filtered.filter((inv) => inv.type === "quotation");
  }

  filtered.sort((a, b) => {
    const da = extractISODate(a.issueDate);
    const db = extractISODate(b.issueDate);
    if (da !== db) return db.localeCompare(da);
    const ta = String(a.updatedAt || a.created_at || "");
    const tb = String(b.updatedAt || b.created_at || "");
    if (ta !== tb) return tb.localeCompare(ta);
    return String(b.refNo || "").localeCompare(String(a.refNo || ""));
  });

  return { filtered, label, start, end };
}

function renderDashboard() {
  if (!els.dashList) return;

  const allInvoices = loadInvoices();
  const { filtered, label } = filterInvoicesByPeriod(allInvoices, currentPeriod, new Date(), currentDocFilter);

  // Calculate statistics across period
  // NOTE: Quotations are strictly excluded from Revenue and Profit!
  let invoicesCount = 0;
  let quotationsCount = 0;
  let totalRevenuePaise = 0;
  let totalProfitPaise = 0;

  filtered.forEach((inv) => {
    const isQuotation = inv.type === "quotation";
    if (isQuotation) {
      quotationsCount++;
    } else {
      invoicesCount++;
      const totals = calcTotals(inv);
      totalRevenuePaise += Math.round(totals.grandTotal * 100);
      totalProfitPaise += Math.round(roundPaise(parseNum(inv.profit)) * 100);
    }
  });

  const revenue = totalRevenuePaise / 100;
  const totalProfit = totalProfitPaise / 100;
  const isProfitMode = currentDashMode === "profit";

  if (els.dashHeroLabel) {
    els.dashHeroLabel.textContent = isProfitMode ? "Total profit" : "Total revenue";
  }
  if (els.dashHeroAmount) {
    els.dashHeroAmount.textContent = isProfitMode
      ? `₹ ${formatMoney(totalProfit)}`
      : `₹ ${formatMoney(revenue)}`;
  }
  if (els.dashHeroMeta) {
    els.dashHeroMeta.textContent = `${invoicesCount} invoice${invoicesCount === 1 ? "" : "s"}${quotationsCount > 0 ? ` · ${quotationsCount} quotation${quotationsCount === 1 ? "" : "s"}` : ""}`;
  }

  if (els.dashCount) els.dashCount.textContent = String(invoicesCount);
  if (els.dashRevenue) els.dashRevenue.textContent = `₹ ${formatMoneyShort(revenue)}`;
  if (els.dashProfit) els.dashProfit.textContent = `₹ ${formatMoneyShort(totalProfit)}`;
  if (els.dashQuotationsCount) els.dashQuotationsCount.textContent = String(quotationsCount);
  if (els.dashPeriodLabel) els.dashPeriodLabel.textContent = label;

  els.dashList.innerHTML = "";
  if (els.dashEmpty) {
    els.dashEmpty.classList.toggle("show", filtered.length === 0);
  }

  filtered.forEach((inv) => {
    const totals = calcTotals(inv);
    const isQuotation = inv.type === "quotation";
    const profitNum = roundPaise(parseNum(inv.profit));
    const hasProfit = !isQuotation && inv.profit !== undefined && inv.profit !== null && String(inv.profit).trim() !== "";

    const li = document.createElement("li");
    li.className = "dash-item";

    const docTypeBadge = isQuotation
      ? `<span class="badge-doc badge-quotation">Quotation</span>`
      : `<span class="badge-doc badge-invoice">Invoice</span>`;

    let statusBadge = "";
    if (isQuotation) {
      const vUntil = inv.validUntil || calcQuotationValidity(inv.issueDate, inv.validDays);
      statusBadge = `<span class="badge-status">Valid till ${escapeHtml(vUntil)}</span>`;
    } else {
      const mode = inv.paymentMode || "Paid – UPI / Cash";
      const isPaid = mode.toLowerCase().startsWith("paid");
      const isPending = mode.toLowerCase().includes("pending");
      const isAdv = mode.toLowerCase().includes("advance");
      const statusClass = isPaid ? "paid" : (isPending ? "pending" : (isAdv ? "advance" : ""));
      statusBadge = `<span class="badge-status ${statusClass}">${escapeHtml(mode)}</span>`;
    }

    const amountDisplay = isQuotation
      ? `₹ ${formatMoney(totals.grandTotal)}`
      : (isProfitMode && profitNum > 0
          ? `+₹ ${formatMoney(profitNum)}`
          : `₹ ${formatMoney(totals.grandTotal)}`);

    const amountColorStyle = isProfitMode && !isQuotation && profitNum > 0
      ? "color:var(--green)"
      : (isQuotation ? "color:var(--purple)" : "");

    const convertActionBtn = isQuotation
      ? `<button type="button" class="dash-act dash-act-convert" data-act="convert">Convert to invoice</button>`
      : "";

    li.innerHTML = `
      <button type="button" class="dash-item-main">
        <div class="dash-item-top">
          <div class="dash-item-cust">
            <strong>${escapeHtml(inv.customerName) || "Untitled"}</strong>
            ${docTypeBadge}
            ${statusBadge}
          </div>
          <span class="dash-item-amt" style="${amountColorStyle}">${amountDisplay}</span>
        </div>
        <div class="dash-item-meta">
          #${escapeHtml(inv.refNo)} · ${formatDateDisplay(inv.issueDate)}
          ${inv.customerPhone ? ` · ${escapeHtml(inv.customerPhone)}` : ""}
          ${!isQuotation && totals.discount > 0 ? ` · Disc: ₹${formatMoney(totals.discount)}` : ""}
          ${!isQuotation && totals.advance > 0 ? ` · Adv: ₹${formatMoney(totals.advance)} (Bal: ₹${formatMoney(totals.balanceDue)})` : ""}
          ${!isQuotation && hasProfit ? ` · Profit: ₹${formatMoney(profitNum)}` : ""}
        </div>
      </button>
      <div class="dash-item-actions">
        <button type="button" class="dash-act dash-act-wa" data-act="whatsapp">WhatsApp</button>
        <button type="button" class="dash-act" data-act="open">Open</button>
        ${convertActionBtn}
        <button type="button" class="dash-act dash-act-danger" data-act="delete">Delete</button>
      </div>
    `;

    li.querySelector(".dash-item-main").addEventListener("click", () => openInvoice(inv));
    li.querySelector('[data-act="open"]').addEventListener("click", () => openInvoice(inv));
    li.querySelector('[data-act="whatsapp"]').addEventListener("click", () => shareWhatsAppInvoice(inv));

    if (isQuotation) {
      const convertBtn = li.querySelector('[data-act="convert"]');
      if (convertBtn) {
        convertBtn.addEventListener("click", () => convertQuotationToInvoice(inv));
      }
    }

    li.querySelector('[data-act="delete"]').addEventListener("click", () => {
      const docLabel = isQuotation ? "quotation" : "invoice";
      const custText = inv.customerName ? ` for ${inv.customerName}` : "";
      if (confirm(`Delete ${docLabel} #${inv.refNo}${custText}?`)) {
        deleteInvoice(inv.id);
      }
    });

    els.dashList.appendChild(li);
  });
}

function setDashMode(mode) {
  currentDashMode = mode;
  if (typeof document !== "undefined") {
    document.querySelectorAll(".dash-mode-tab").forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }
  renderDashboard();
}

function setPeriod(period) {
  currentPeriod = period;
  if (typeof document !== "undefined") {
    document.querySelectorAll(".period-tab").forEach((tab) => {
      const active = tab.dataset.period === period;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }
  renderDashboard();
}

function setDocFilter(filter) {
  currentDocFilter = filter;
  if (typeof document !== "undefined") {
    document.querySelectorAll(".doc-filter-tab").forEach((tab) => {
      const active = tab.dataset.typeFilter === filter;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }
  renderDashboard();
}

/* ---------- whatsapp share (strictly private profit, re-branded Indu Enterprise) ---------- */

function shareWhatsAppInvoice(targetState = null) {
  const isTargetProvided = !!targetState;
  const state = isTargetProvided ? targetState : getFormState();
  const totals = calcTotals(state);
  const isQuotation = state.type === "quotation";
  const customerName = state.customerName || "Customer";
  const totalStr = `₹ ${formatMoney(totals.grandTotal)}`;

  let rawPhone = (state.customerPhone || "").replace(/\D/g, "");
  let phone = "";
  if (rawPhone.length === 10) {
    phone = "91" + rawPhone;
  } else if (rawPhone.length === 11 && rawPhone.startsWith("0")) {
    phone = "91" + rawPhone.slice(1);
  } else if (rawPhone.length === 12 && rawPhone.startsWith("91")) {
    phone = rawPhone;
  } else if (rawPhone.length > 0) {
    phone = rawPhone;
  }

  if (!phone) {
    showToast("Please enter customer contact number");
    if (!isTargetProvided && els.customerPhone) els.customerPhone.focus();
    return;
  }

  // Build items summary text
  const itemsText = (state.items || [])
    .filter((it) => it.name)
    .map((it, idx) => {
      const lineAmt = formatMoney(roundPaise(parseNum(it.qty) * parseNum(it.price)));
      return `${idx + 1}. ${it.name} (Qty: ${formatQty(it.qty)}) - ₹${lineAmt}`;
    })
    .join("\n");

  let message = "";
  if (isQuotation) {
    const validUntil = state.validUntil || calcQuotationValidity(state.issueDate, state.validDays);
    message = `*Indu Enterprise*
RO Water Purifier Sales & Service
Ph: 7904015662 | 6382182592

Dear ${customerName},
Thank you for your enquiry! Here are the details of your *Quotation* #${state.refNo || "QT"}:
📅 Date: ${formatDateDisplay(state.issueDate)}
⏳ Valid Until: ${validUntil} (${state.validDays || 15} days)

📦 *Items:*
${itemsText || "RO Purifier Products / Service"}

💰 Subtotal: ₹ ${formatMoney(totals.subtotal)}
${totals.discount > 0 ? `🏷️ Discount: -₹ ${formatMoney(totals.discount)}\n` : ""}💵 *Estimate Total: ${totalStr}*

_Note: This is an estimate quotation and not a tax invoice._
Looking forward to doing business with you!
*Indu Enterprise*`;
  } else {
    message = `*Indu Enterprise*
RO Water Purifier Sales & Service
Ph: 7904015662 | 6382182592

Dear ${customerName},
Here are the details of your *Sale Invoice* #${state.refNo || "INV"}:
📅 Date: ${formatDateDisplay(state.issueDate)}

📦 *Items:*
${itemsText || "RO Purifier Products / Service"}

💰 Subtotal: ₹ ${formatMoney(totals.subtotal)}
${totals.discount > 0 ? `🏷️ Discount: -₹ ${formatMoney(totals.discount)}\n` : ""}💵 *Grand Total: ${totalStr}*
💳 Payment Status: ${state.paymentMode || "Paid – UPI / Cash"}
${totals.advance > 0 ? `💵 Advance Paid: ₹ ${formatMoney(totals.advance)}\n` : ""}${totals.balanceDue > 0 ? `⚠️ Balance Due: ₹ ${formatMoney(totals.balanceDue)}\n` : ""}
Thank you for doing business with us!
*Indu Enterprise*`;
  }

  const encodedMsg = encodeURIComponent(message);
  const filename = `Indu-Enterprise-${isQuotation ? "Quotation" : "Invoice"}-${state.refNo || "doc"}.pdf`;

  // 1. Generate PDF and trigger download immediately
  let pdfBlob = null;
  try {
    if (typeof buildInvoicePdfBlob === "function") {
      pdfBlob = buildInvoicePdfBlob(state, totals);
    }
  } catch (err) {
    console.error("PDF generation error:", err);
  }

  if (pdfBlob && typeof triggerBlobDownload === "function") {
    triggerBlobDownload(pdfBlob, filename);
  }

  // 2. Open WhatsApp directly to customer's chat on Android, iPhone & Desktop
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) {
    const appUrl = `whatsapp://send?phone=${phone}&text=${encodedMsg}`;
    const webUrl = `https://wa.me/${phone}?text=${encodedMsg}`;

    const a = document.createElement("a");
    a.href = appUrl;
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => {
      window.location.href = webUrl;
    }, 1000);
  } else {
    const desktopUrl = `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMsg}`;
    window.open(desktopUrl, "_blank");
  }

  showToast("Opening WhatsApp chat… PDF downloaded!");
}

/* ---------- init & event binding ---------- */

function bindEvents() {
  // Theme Toggle Button
  if (els.btnThemeToggle) {
    els.btnThemeToggle.addEventListener("click", toggleTheme);
  }

  // Document Type Toggle (Invoice vs Quotation)
  if (typeof document !== "undefined") {
    document.querySelectorAll(".doc-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setDocType(btn.dataset.type);
      });
    });
  }

  // Inputs change handlers
  [
    "customerName",
    "customerPhone",
    "issueDate",
    "validDays",
    "paymentMode",
    "profit",
    "discount",
    "advance",
    "notes",
  ].forEach((key) => {
    if (els[key]) {
      els[key].addEventListener("input", () => {
        if (key === "issueDate" || key === "validDays") {
          updateValidUntilDisplay();
          items.forEach((it) => {
            it.validTill = calcWarrantyValidity(els.issueDate.value, it.warranty);
          });
          renderItems();
        }
        updatePreview();
        persistDraft();
      });
    }
  });

  const btnAddItem = document.getElementById("btnAddItem");
  if (btnAddItem) btnAddItem.addEventListener("click", () => addItem());

  const btnSave = document.getElementById("btnSave");
  if (btnSave) btnSave.addEventListener("click", saveInvoice);

  const btnNew = document.getElementById("btnNew");
  if (btnNew) {
    btnNew.addEventListener("click", () => {
      newInvoice();
      showView("create");
    });
  }

  const btnDashNew = document.getElementById("btnDashNew");
  if (btnDashNew) {
    btnDashNew.addEventListener("click", () => {
      newInvoice();
      showView("create");
    });
  }

  const btnConvert = document.getElementById("btnConvertToInvoice");
  if (btnConvert) {
    btnConvert.addEventListener("click", () => {
      const state = getFormState();
      convertQuotationToInvoice(state);
    });
  }

  const btnPrint = document.getElementById("btnPrint");
  if (btnPrint) btnPrint.addEventListener("click", printInvoice);

  const btnDownload = document.getElementById("btnDownload");
  if (btnDownload) btnDownload.addEventListener("click", downloadPdf);

  const btnPrintMobile = document.getElementById("btnPrintMobile");
  if (btnPrintMobile) btnPrintMobile.addEventListener("click", printInvoice);

  const btnDownloadMobile = document.getElementById("btnDownloadMobile");
  if (btnDownloadMobile) btnDownloadMobile.addEventListener("click", downloadPdf);

  const btnWA = document.getElementById("btnWhatsApp");
  if (btnWA) btnWA.addEventListener("click", () => shareWhatsAppInvoice());

  const btnWAMobile = document.getElementById("btnWhatsAppMobile");
  if (btnWAMobile) btnWAMobile.addEventListener("click", () => shareWhatsAppInvoice());

  if (els.customerPhone) {
    els.customerPhone.addEventListener("input", () => {
      els.customerPhone.value = els.customerPhone.value.replace(/\D/g, "").slice(0, 10);
    });
  }

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.nav === "create" && !currentId) newInvoice();
      showView(btn.dataset.nav);
    });
  });

  document.querySelectorAll(".period-tab").forEach((tab) => {
    tab.addEventListener("click", () => setPeriod(tab.dataset.period));
  });

  document.querySelectorAll(".dash-mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => setDashMode(tab.dataset.mode));
  });

  document.querySelectorAll(".doc-filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => setDocFilter(tab.dataset.typeFilter));
  });
}

async function init() {
  initTheme();
  bindEvents();

  if (window.invoiceDb) {
    const cloudBadge = document.getElementById("cloudStatus");
    window.invoiceDb.onStatusChange((status) => {
      if (!cloudBadge) return;
      cloudBadge.className = `cloud-badge ${status}`;
      if (status === "online") {
        cloudBadge.textContent = "☁️ Cloud Live";
        cloudBadge.title = "Connected to Supabase PostgreSQL database";
      } else if (status === "local") {
        cloudBadge.textContent = "☁️ Cloud Ready";
        cloudBadge.title = "Connected to Supabase (run supabase-schema.sql to enable cloud sync)";
      } else {
        cloudBadge.textContent = "☁️ Local Cache";
        cloudBadge.title = "Working with local offline storage";
      }
    });

    try {
      // Reconciles remote with local cache without overwriting newer local edits
      const merged = await window.invoiceDb.fetchInvoices();
      if (merged && merged.length > 0) {
        renderDashboard();
      }
    } catch (err) {
      console.warn("Remote document fetch:", err);
    }
  }

  const draft = loadDraft();
  if (draft) {
    applyState(draft);
  } else {
    currentId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    currentDocType = "invoice";
    applyState({
      id: currentId,
      type: "invoice",
      customerName: "Raju",
      customerPhone: "7678904532",
      refNo: "38044",
      issueDate: todayISO(),
      validDays: 15,
      paymentMode: "Paid – UPI / Cash",
      profit: "1500",
      discount: "500",
      advance: "0",
      notes: "Installation and 1st service included.",
      items: [
        {
          name: "Aqua RO machine",
          serialNo: "",
          warranty: "1 Year",
          validTill: calcWarrantyValidity(todayISO(), "1 Year"),
          qty: 1,
          price: 10000,
        },
        {
          name: "Inverter",
          serialNo: "",
          warranty: "1 Year",
          validTill: calcWarrantyValidity(todayISO(), "1 Year"),
          qty: 1,
          price: 4000,
        },
        {
          name: "Battery",
          serialNo: "",
          warranty: "2 Years",
          validTill: calcWarrantyValidity(todayISO(), "2 Years"),
          qty: 1,
          price: 19999.78,
        },
      ],
    });
  }

  if (typeof applyLogoDataUrls === "function") applyLogoDataUrls();
  showView("dashboard");
}

if (typeof window !== "undefined") {
  init();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    roundPaise,
    parseNum,
    calcTotals,
    extractISODate,
    todayISO,
    formatDateDisplay,
    formatMoney,
    formatMoneyShort,
    formatQty,
    parseWarranty,
    buildWarrantyText,
    calcWarrantyValidity,
    calcQuotationValidity,
    generateRefNo,
    convertQuotationToInvoice,
    numberToWordsIndian,
    getPeriodBounds,
    filterInvoicesByPeriod,
    isValidSerialNo,
  };
}
