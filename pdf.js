/**
 * Indu Enterprise — Vector A4 PDF Generator
 * Pixel-perfect, high-precision layout on standard A4 (595.28 x 841.89 pt)
 * Supports both TAX INVOICE and QUOTATION with Discount, Advance & Signatures
 */

function pdfEscape(text) {
  const sanitized = String(text ?? "")
    .replace(/[\u2010\u2011\u2012\u2013\u2014\u2015\u2212]/g, "-")
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u20B9]/g, "Rs ")
    .replace(/[^\x20-\x7E]/g, " ");
  return sanitized
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.target = "_blank";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function dataUrlToUint8Array(dataUrl) {
  const base64 = (dataUrl || "").split(",")[1] || "";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function readJpegSize(bytes) {
  let i = 2;
  while (i + 9 < bytes.length) {
    if (bytes[i] !== 0xff) break;
    const marker = bytes[i + 1];
    const len = (bytes[i + 2] << 8) | bytes[i + 3];
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: (bytes[i + 5] << 8) | bytes[i + 6],
        width: (bytes[i + 7] << 8) | bytes[i + 8],
      };
    }
    i += 2 + len;
  }
  return { width: 200, height: 200 };
}

function rgb(r, g, b) {
  return `${(r / 255).toFixed(3)} ${(g / 255).toFixed(3)} ${(b / 255).toFixed(3)}`;
}

function applyLogoDataUrls() {
  const data = typeof window !== "undefined" ? window.INDU_LOGO_DATA : null;
  if (!data || !data.dataUrl) return;
  document.querySelectorAll(".inv-logo, .toolbar-logo").forEach((img) => {
    img.setAttribute("src", data.dataUrl);
    img.src = data.dataUrl;
  });
}

function printInvoice() {
  if (typeof updatePreview === "function") updatePreview();
  applyLogoDataUrls();
  window.print();
}

async function downloadPdf() {
  if (typeof updatePreview === "function") updatePreview();
  applyLogoDataUrls();

  const state = typeof getFormState === "function" ? getFormState() : {};
  const totals = typeof calcTotals === "function" ? calcTotals(state) : { subtotal: 0, discount: 0, grandTotal: 0, advance: 0, balanceDue: 0, qtyTotal: 0 };
  const isQuotation = state.type === "quotation";
  const docTypeLabel = isQuotation ? "Quotation" : "Invoice";
  const filename = `Indu-Enterprise-${docTypeLabel}-${state.refNo || "doc"}.pdf`;

  if (typeof showToast === "function") showToast("Preparing PDF…");

  try {
    const blob = buildInvoicePdfBlob(state, totals);
    triggerBlobDownload(blob, filename);
    if (typeof showToast === "function") showToast("PDF downloaded successfully");
  } catch (err) {
    console.error("Vector PDF failed:", err);
    if (typeof showToast === "function") showToast("PDF failed — use Print instead");
  }
}

const HELVETICA_CHAR_WIDTHS = {
  " ": 278, "!": 278, '"': 355, "#": 556, "$": 556, "%": 889, "&": 667, "'": 191,
  "(": 333, ")": 333, "*": 389, "+": 584, ",": 278, "-": 333, ".": 278, "/": 278,
  "0": 556, "1": 556, "2": 556, "3": 556, "4": 556, "5": 556, "6": 556, "7": 556, "8": 556, "9": 556,
  ":": 278, ";": 278, "<": 584, "=": 584, ">": 584, "?": 556, "@": 1015,
  "A": 667, "B": 667, "C": 722, "D": 722, "E": 667, "F": 611, "G": 778, "H": 722, "I": 278,
  "J": 500, "K": 667, "L": 556, "M": 833, "N": 722, "O": 722, "P": 667, "Q": 722, "R": 667,
  "S": 667, "T": 611, "U": 722, "V": 667, "W": 944, "X": 667, "Y": 667, "Z": 611,
  "[": 278, "\\": 278, "]": 278, "^": 469, "_": 556, "`": 222,
  "a": 556, "b": 556, "c": 500, "d": 556, "e": 556, "f": 278, "g": 556, "h": 556, "i": 222,
  "j": 222, "k": 500, "l": 222, "m": 833, "n": 556, "o": 556, "p": 556, "q": 556, "r": 333,
  "s": 500, "t": 278, "u": 556, "v": 500, "w": 722, "x": 500, "y": 500, "z": 500,
  "{": 334, "|": 260, "}": 334, "~": 584
};

function getPdfTextWidth(str, size) {
  let w = 0;
  for (let ch of String(str)) {
    w += (HELVETICA_CHAR_WIDTHS[ch] || 550);
  }
  return (w / 1000) * size;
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

/**
 * Exact Tax Invoice / Quotation vector layout on standard A4 (595.28 x 841.89 pt).
 * Immune to mobile screen width constraints, ensuring pixel-perfect alignment.
 */
function buildInvoicePdfBlob(state, totals) {
  const pageW = 595.28;
  const pageH = 841.89;
  const m = 36;
  const L = m;
  const R = pageW - m;
  const W = R - L;
  const isQuotation = state.type === "quotation";
  const filled = (state.items || []).filter((it) => it.name || it.qty || it.price);
  const ops = [];

  let logoBytes = null;
  let logoPixelW = 0;
  let logoPixelH = 0;
  let drawLogoW = 0;
  let drawLogoH = 0;
  const logoData = typeof window !== "undefined" ? window.INDU_LOGO_DATA : null;

  if (logoData && logoData.dataUrl && String(logoData.mime || "").includes("jpeg")) {
    try {
      logoBytes = dataUrlToUint8Array(logoData.dataUrl);
      const size = readJpegSize(logoBytes);
      logoPixelW = size.width;
      logoPixelH = size.height;
      const max = 68;
      const scale = Math.min(max / size.width, max / size.height);
      drawLogoW = Math.round(size.width * scale);
      drawLogoH = Math.round(size.height * scale);
    } catch (e) {
      logoBytes = null;
    }
  }

  // 1. Top gradient accent bars (#0a4f86 & #0b6fb8)
  ops.push(`${rgb(10, 79, 134)} rg`);
  ops.push(`0 ${pageH - 6} ${pageW * 0.55} 6 re f`);
  ops.push(`${rgb(11, 111, 184)} rg`);
  ops.push(`${pageW * 0.55} ${pageH - 6} ${pageW * 0.45} 6 re f`);

  // 2. Left Header Text
  let y = pageH - 32;

  // Document Badge (TAX INVOICE or QUOTATION)
  const docBadgeText = isQuotation ? "QUOTATION" : "TAX INVOICE";
  ops.push("BT");
  ops.push(`/F2 8.5 Tf ${isQuotation ? rgb(123, 31, 162) : rgb(10, 79, 134)} rg`);
  ops.push(`1 0 0 1 ${L} ${y} Tm (${pdfEscape(docBadgeText)}) Tj`);
  ops.push("ET");

  // Company Name: Indu Enterprise
  y -= 18;
  ops.push("BT");
  ops.push(`/F2 16.5 Tf ${rgb(10, 79, 134)} rg`);
  ops.push(`1 0 0 1 ${L} ${y} Tm (${pdfEscape("Indu Enterprise")}) Tj`);
  ops.push("ET");

  // Tagline
  y -= 14;
  ops.push("BT");
  ops.push(`/F1 9 Tf ${rgb(80, 95, 110)} rg`);
  ops.push(`1 0 0 1 ${L} ${y} Tm (${pdfEscape("RO Water Purifier Sales & Service")}) Tj`);
  ops.push("ET");

  // Phone numbers
  y -= 14;
  ops.push("BT");
  ops.push(`/F2 9.5 Tf ${rgb(11, 111, 184)} rg`);
  ops.push(`1 0 0 1 ${L} ${y} Tm (${pdfEscape("Ph: 7904015662 | 6382182592")}) Tj`);
  ops.push("ET");

  // Logo on Top-Right Corner
  if (logoBytes) {
    const lx = R - drawLogoW;
    const logoTop = pageH - 28;
    const ly = logoTop - drawLogoH;
    ops.push(`q ${drawLogoW} 0 0 ${drawLogoH} ${lx.toFixed(2)} ${ly.toFixed(2)} cm /Im1 Do Q`);
  }

  // 3. Meta Section Box
  const metaBoxH = 84;
  const boxTop = 718;
  const boxBottom = boxTop - metaBoxH;

  // Background & Border
  ops.push(`${rgb(246, 250, 254)} rg`);
  ops.push(`${L} ${boxBottom} ${W} ${metaBoxH} re f`);
  ops.push(`${rgb(205, 222, 235)} RG 0.8 w`);
  ops.push(`${L} ${boxBottom} ${W} ${metaBoxH} re S`);

  const metaL = L + 14;
  const metaR = R - 150;
  let my = boxTop - 15;

  // Row 1: BILL TO & DOC NO
  ops.push("BT");
  ops.push(`/F2 7.5 Tf ${rgb(10, 79, 134)} rg`);
  ops.push(`1 0 0 1 ${metaL} ${my} Tm (${pdfEscape("BILL TO")}) Tj`);
  ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape(isQuotation ? "QUOTATION NO" : "INVOICE NO")}) Tj`);
  ops.push("ET");

  // Customer Name & Ref No
  my -= 13;
  ops.push("BT");
  ops.push(`/F2 11 Tf ${rgb(20, 32, 45)} rg`);
  ops.push(`1 0 0 1 ${metaL} ${my} Tm (${pdfEscape(state.customerName || "-")}) Tj`);
  ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape(String(state.refNo || "-"))}) Tj`);
  ops.push("ET");

  // Row 2: Customer Phone & Date Label
  my -= 13;
  ops.push("BT");
  ops.push(`/F2 9.5 Tf ${rgb(11, 111, 184)} rg`);
  ops.push(`1 0 0 1 ${metaL} ${my} Tm (${pdfEscape(state.customerPhone || "-")}) Tj`);
  ops.push(`/F2 7.5 Tf ${rgb(10, 79, 134)} rg`);
  ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape(isQuotation ? "DATE OF ESTIMATE" : "DATE OF ISSUE")}) Tj`);
  ops.push("ET");

  // Date Value
  my -= 12;
  const dateStr = typeof formatDateDisplay === "function" ? formatDateDisplay(state.issueDate) : (state.issueDate || "-");
  ops.push("BT");
  ops.push(`/F2 9.5 Tf ${rgb(20, 32, 45)} rg`);
  ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape(dateStr)}) Tj`);
  ops.push("ET");

  // Row 3: Payment status (for invoice) or Validity (for quotation)
  my -= 12;
  ops.push("BT");
  ops.push(`/F2 7.5 Tf ${rgb(10, 79, 134)} rg`);
  if (isQuotation) {
    ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape("VALID UNTIL")}) Tj`);
  } else {
    ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape("PAYMENT STATUS")}) Tj`);
  }
  ops.push("ET");

  my -= 10;
  ops.push("BT");
  ops.push(`/F1 8.5 Tf ${rgb(20, 32, 45)} rg`);
  if (isQuotation) {
    const validUntilStr = state.validUntil || (typeof calcQuotationValidity === "function" ? calcQuotationValidity(state.issueDate, state.validDays || 15) : `${state.validDays || 15} Days`);
    ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape(`${validUntilStr} (${state.validDays || 15} days)`)}) Tj`);
  } else {
    ops.push(`1 0 0 1 ${metaR} ${my} Tm (${pdfEscape(state.paymentMode || "Paid - UPI / Cash")}) Tj`);
  }
  ops.push("ET");

  // 4. Products Table Setup
  y = boxBottom - 16;
  const colSr = L + 8;
  const colName = L + 28;
  const colWarr = L + 195;
  const colQty = R - 150;
  const colPrice = R - 75;
  const colAmt = R - 8;

  const rightText = (xRight, ty, text, size, bold, colorRgb) => {
    const w = getPdfTextWidth(text, size);
    ops.push("BT");
    ops.push(`${bold ? "/F2" : "/F1"} ${size} Tf ${colorRgb || rgb(20, 32, 45)} rg`);
    ops.push(`1 0 0 1 ${(xRight - w).toFixed(1)} ${ty} Tm (${pdfEscape(text)}) Tj`);
    ops.push("ET");
  };

  // Table Header Bar
  ops.push(`${rgb(232, 243, 251)} rg`);
  ops.push(`${L} ${y - 6} ${W} 20 re f`);
  ops.push("BT /F2 8 Tf");
  ops.push(`${rgb(55, 75, 95)} rg`);
  ops.push(`1 0 0 1 ${colSr} ${y} Tm (#) Tj`);
  ops.push(`1 0 0 1 ${colName} ${y} Tm (Item Description) Tj`);
  ops.push(`1 0 0 1 ${colWarr} ${y} Tm (Warranty) Tj`);
  ops.push("ET");
  rightText(colQty, y, "Qty", 8, true, rgb(55, 75, 95));
  rightText(colPrice, y, "Price (Rs)", 8, true, rgb(55, 75, 95));
  rightText(colAmt, y, "Amount (Rs)", 8, true, rgb(55, 75, 95));

  y -= 22;

  if (!filled.length) {
    ops.push("BT /F1 9.5 Tf");
    ops.push(`${rgb(107, 122, 136)} rg`);
    ops.push(`1 0 0 1 ${colName} ${y} Tm (No products added) Tj`);
    ops.push("ET");
    y -= 18;
  } else {
    filled.forEach((it, i) => {
      if (y < 170) return;
      const q = typeof parseNum === "function" ? parseNum(it.qty) : (parseFloat(it.qty) || 0);
      const p = typeof parseNum === "function" ? parseNum(it.price) : (parseFloat(it.price) || 0);
      const rowAmt = typeof roundPaise === "function" ? roundPaise(q * p) : (q * p);
      const name = String(it.name || "-").substring(0, 34);
      const warr = String(it.warranty || "-").substring(0, 16);

      ops.push("BT /F1 9.5 Tf");
      ops.push(`${rgb(20, 32, 45)} rg`);
      ops.push(`1 0 0 1 ${colSr} ${y} Tm (${pdfEscape(String(i + 1))}) Tj`);
      ops.push(`1 0 0 1 ${colName} ${y} Tm (${pdfEscape(name)}) Tj`);
      ops.push("ET");

      ops.push("BT /F2 8.5 Tf");
      ops.push(`${rgb(10, 122, 70)} rg`);
      ops.push(`1 0 0 1 ${colWarr} ${y} Tm (${pdfEscape(warr)}) Tj`);
      ops.push("ET");

      rightText(colQty, y, typeof formatQty === "function" ? formatQty(q) : String(q), 9.5, false);
      rightText(colPrice, y, typeof formatMoney === "function" ? formatMoney(p) : String(p), 9.5, false);
      rightText(colAmt, y, typeof formatMoney === "function" ? formatMoney(rowAmt) : String(rowAmt), 9.5, false);

      // Sublines (Serial no / Valid till)
      const showSerial = isValidSerialNo(it.serialNo);
      const hasValidTill = Boolean(it.validTill && String(it.validTill).trim());

      if (showSerial || hasValidTill) {
        y -= 11;
        ops.push("BT /F1 7.5 Tf");
        ops.push(`${rgb(107, 122, 136)} rg`);
        if (showSerial) {
          const sText = String(it.serialNo).trim();
          ops.push(`1 0 0 1 ${colName} ${y} Tm (${pdfEscape("Serial no: " + sText)}) Tj`);
        }
        if (hasValidTill) {
          ops.push(`1 0 0 1 ${colWarr} ${y} Tm (${pdfEscape("Valid till " + it.validTill)}) Tj`);
        }
        ops.push("ET");
      }

      ops.push(`${rgb(222, 233, 242)} RG 0.5 w`);
      ops.push(`${L} ${y - 4} m ${R} ${y - 4} l S`);

      y -= 16;
    });
  }

  // 5. Totals Section
  const subtotalVal = totals.subtotal !== undefined ? totals.subtotal : (totals.total || 0);
  const discountVal = totals.discount || 0;
  const grandTotalVal = totals.grandTotal !== undefined ? totals.grandTotal : (totals.total || 0);
  const advanceVal = totals.advance || 0;
  const balanceVal = totals.balanceDue !== undefined ? totals.balanceDue : Math.max(0, grandTotalVal - advanceVal);

  // Subtotal row
  ops.push(`${rgb(246, 250, 254)} rg`);
  ops.push(`${L} ${y - 5} ${W} 17 re f`);
  ops.push("BT /F2 8.5 Tf");
  ops.push(`${rgb(60, 75, 90)} rg`);
  ops.push(`1 0 0 1 ${colName} ${y} Tm (Subtotal) Tj`);
  ops.push("ET");
  rightText(colQty, y, typeof formatQty === "function" ? formatQty(totals.qtyTotal) : String(totals.qtyTotal || 0), 8.5, true);
  rightText(colAmt, y, "Rs " + (typeof formatMoney === "function" ? formatMoney(subtotalVal) : String(subtotalVal)), 8.5, true);

  // Discount row (if discount > 0)
  if (discountVal > 0) {
    y -= 15;
    ops.push(`${rgb(255, 245, 245)} rg`);
    ops.push(`${L} ${y - 4} ${W} 15 re f`);
    ops.push("BT /F2 8 Tf");
    ops.push(`${rgb(198, 40, 40)} rg`);
    ops.push(`1 0 0 1 ${colPrice - 40} ${y} Tm (Discount) Tj`);
    ops.push("ET");
    rightText(colAmt, y, "-Rs " + (typeof formatMoney === "function" ? formatMoney(discountVal) : String(discountVal)), 8.5, true, rgb(198, 40, 40));
  }

  // Grand Total / Estimate Total row
  y -= 18;
  ops.push(`${rgb(232, 243, 251)} rg`);
  ops.push(`${L} ${y - 5} ${W} 20 re f`);
  ops.push(`${rgb(10, 79, 134)} RG 0.8 w`);
  ops.push(`${L} ${y - 5} ${W} 20 re S`);

  const grandLabel = isQuotation ? "Estimate total" : "Grand total";
  rightText(colPrice - 10, y, grandLabel, 10.5, true, rgb(10, 79, 134));
  rightText(colAmt, y, "Rs " + (typeof formatMoney === "function" ? formatMoney(grandTotalVal) : String(grandTotalVal)), 11, true, rgb(10, 79, 134));

  // Advance Paid & Balance Due (for invoices when advance > 0 or payment status is Advance paid / Pending)
  if (!isQuotation && (advanceVal > 0 || String(state.paymentMode || "").includes("Advance") || String(state.paymentMode || "").includes("Pending"))) {
    y -= 16;
    ops.push("BT /F2 8 Tf");
    ops.push(`${rgb(70, 85, 100)} rg`);
    ops.push(`1 0 0 1 ${colPrice - 40} ${y} Tm (Advance paid:) Tj`);
    ops.push("ET");
    rightText(colAmt, y, "Rs " + (typeof formatMoney === "function" ? formatMoney(advanceVal) : "0.00"), 8, true);

    y -= 13;
    ops.push("BT /F2 8 Tf");
    ops.push(`${balanceVal > 0 ? rgb(198, 40, 40) : rgb(10, 122, 70)} rg`);
    ops.push(`1 0 0 1 ${colPrice - 40} ${y} Tm (Balance due:) Tj`);
    ops.push("ET");
    rightText(colAmt, y, "Rs " + (typeof formatMoney === "function" ? formatMoney(balanceVal) : "0.00"), 8.5, true, balanceVal > 0 ? rgb(198, 40, 40) : rgb(10, 122, 70));
  }

  // 6. Amount in words
  y -= 18;
  const wordsText = typeof numberToWordsIndian === "function" ? numberToWordsIndian(grandTotalVal) : "";
  ops.push("BT /F1 8 Tf");
  ops.push(`${rgb(80, 95, 110)} rg`);
  ops.push(`1 0 0 1 ${L} ${y} Tm (${pdfEscape("Amount in words: " + wordsText)}) Tj`);
  ops.push("ET");

  // 7. Notes & Terms line
  if (state.notes) {
    y -= 13;
    ops.push("BT /F1 8 Tf");
    ops.push(`${rgb(70, 85, 100)} rg`);
    ops.push(
      `1 0 0 1 ${L} ${y} Tm (${pdfEscape("Notes: " + String(state.notes).substring(0, 95))}) Tj`
    );
    ops.push("ET");
  }

  y -= 13;
  const termsText = isQuotation
    ? "Note: This is an estimate quotation and not a tax invoice. Prices are valid until expiry date."
    : "Terms: Warranty covers manufacturing defects only. Physical damage & electrical burnout not covered.";
  ops.push("BT /F1 7.5 Tf");
  ops.push(`${rgb(110, 125, 140)} rg`);
  ops.push(`1 0 0 1 ${L} ${y} Tm (${pdfEscape(termsText)}) Tj`);
  ops.push("ET");

  // 8. Signatures Block (Customer & Indu Enterprise)
  const sigY = 74;
  ops.push(`${rgb(180, 195, 210)} RG 0.6 w`);
  // Customer signature line (left)
  ops.push(`${L + 10} ${sigY + 14} m ${L + 150} ${sigY + 14} l S`);
  // Company signature line (right)
  ops.push(`${R - 150} ${sigY + 14} m ${R - 10} ${sigY + 14} l S`);

  ops.push("BT /F1 7.5 Tf");
  ops.push(`${rgb(80, 95, 110)} rg`);
  ops.push(`1 0 0 1 ${L + 25} ${sigY} Tm (${pdfEscape("Customer Signature")}) Tj`);
  ops.push("ET");

  ops.push("BT /F2 8 Tf");
  ops.push(`${rgb(10, 79, 134)} rg`);
  ops.push(`1 0 0 1 ${R - 145} ${sigY + 1} Tm (${pdfEscape("For Indu Enterprise")}) Tj`);
  ops.push("ET");
  ops.push("BT /F1 7 Tf");
  ops.push(`${rgb(110, 125, 140)} rg`);
  ops.push(`1 0 0 1 ${R - 142} ${sigY - 9} Tm (${pdfEscape("Authorized Signatory")}) Tj`);
  ops.push("ET");

  // 9. Footer
  ops.push(`${rgb(215, 228, 238)} RG 0.6 w`);
  ops.push("[2.5 2] 0 d");
  ops.push(`${L} 44 m ${R} 44 l S`);
  ops.push("[] 0 d");

  const thanks = "Thanks for doing business with us!";
  const tw = getPdfTextWidth(thanks, 9);
  const tx = ((pageW - tw) / 2).toFixed(1);
  ops.push("BT /F2 9 Tf");
  ops.push(`${rgb(10, 79, 134)} rg`);
  ops.push(`1 0 0 1 ${tx} 28 Tm (${pdfEscape(thanks)}) Tj`);
  ops.push("ET");

  return assembleDesignPdf(ops.join("\n"), logoBytes, logoPixelW, logoPixelH, pageW, pageH);
}

function assembleDesignPdf(stream, logoBytes, logoPixelW, logoPixelH, pageW, pageH) {
  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [0];

  function push(data) {
    chunks.push(typeof data === "string" ? enc.encode(data) : data);
  }
  function off() {
    return chunks.reduce((n, c) => n + c.length, 0);
  }
  function obj(text) {
    offsets.push(off());
    push(text);
  }

  push("%PDF-1.4\n");
  obj("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  obj("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

  const resources = logoBytes
    ? "<< /Font << /F1 5 0 R /F2 6 0 R >> /XObject << /Im1 7 0 R >> >>"
    : "<< /Font << /F1 5 0 R /F2 6 0 R >> >>";

  obj(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Contents 4 0 R /Resources ${resources} >>\nendobj\n`
  );

  const streamBytes = enc.encode(stream);
  offsets.push(off());
  push(`4 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
  push(streamBytes);
  push("\nendstream\nendobj\n");

  obj("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n");
  obj("6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n");

  if (logoBytes) {
    offsets.push(off());
    push(
      `7 0 obj\n<< /Type /XObject /Subtype /Image /Width ${logoPixelW} /Height ${logoPixelH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoBytes.length} >>\nstream\n`
    );
    push(logoBytes);
    push("\nendstream\nendobj\n");
  }

  const xrefPos = off();
  let xref = `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  push(xref);
  push(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
  return new Blob(chunks, { type: "application/pdf" });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    pdfEscape,
    getPdfTextWidth,
    isValidSerialNo,
    buildInvoicePdfBlob,
  };
}
