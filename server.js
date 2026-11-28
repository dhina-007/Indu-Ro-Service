const express = require("express");
const path = require("path");
const fs = require("fs");

// Load .env file automatically
try {
  if (typeof process.loadEnvFile === "function") {
    process.loadEnvFile();
  } else {
    const envPath = path.join(__dirname, ".env");
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, "utf8").split("\n");
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const [k, ...v] = trimmed.split("=");
        if (k && !process.env[k]) {
          process.env[k] = v.join("=").trim().replace(/^["']|["']$/g, "");
        }
      }
    }
  }
} catch (e) {
  // .env is optional when platform env vars are provided
}

const app = express();
const PORT = process.env.PORT || 3000;

const SUPABASE_URL = process.env.SUPABASE_URL || "https://kyakvqoxfyvgpjklhflo.supabase.co";
const SUPABASE_KEY =
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_KEY ||
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  "";
const SUPABASE_PUBLISHABLE_KEY =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_MDedHPa7LQQ-_nAGA5PSEQ_hFf-TakX";

app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname)));

const headers = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  "Content-Type": "application/json",
  Prefer: "return=representation",
};

// Client public configuration endpoint (exposes only publishable key and URL)
app.get("/api/config", (req, res) => {
  res.json({
    supabaseUrl: SUPABASE_URL,
    supabasePublishableKey: SUPABASE_PUBLISHABLE_KEY,
  });
});

// Health check
app.get("/api/health", async (req, res) => {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/`, { headers });
    res.json({
      status: "ok",
      service: "Indu Enterprise Invoice & Quotation Service",
      database: r.status === 200 ? "connected" : "unreachable",
      port: PORT,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
});

// GET all invoices & quotations
app.get("/api/invoices", async (req, res) => {
  try {
    const r = await fetch(
      `${SUPABASE_URL}/rest/v1/invoices?select=*&order=created_at.desc`,
      { headers }
    );
    const data = await r.json();
    if (!r.ok) {
      return res.status(r.status).json(data);
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST / PUT invoice or quotation (upsert)
app.post("/api/invoices", async (req, res) => {
  try {
    const inv = req.body;
    const row = {
      id: inv.id,
      type: inv.type || "invoice",
      ref_no: inv.ref_no || inv.refNo || "",
      customer_name: inv.customer_name || inv.customerName || "",
      customer_phone: inv.customer_phone || inv.customerPhone || "",
      issue_date: inv.issue_date || inv.issueDate || new Date().toISOString().slice(0, 10),
      payment_mode: inv.payment_mode || inv.paymentMode || "Paid – UPI / Cash",
      profit: parseFloat(inv.profit) || 0,
      discount: parseFloat(inv.discount) || 0,
      advance: parseFloat(inv.advance) || 0,
      valid_days: parseInt(inv.valid_days ?? inv.validDays, 10) || 15,
      notes: inv.notes || "",
      items: Array.isArray(inv.items) ? inv.items : [],
      updated_at: new Date().toISOString(),
    };

    const r = await fetch(
      `${SUPABASE_URL}/rest/v1/invoices?on_conflict=id`,
      {
        method: "POST",
        headers: {
          ...headers,
          Prefer: "resolution=merge-duplicates,return=representation",
        },
        body: JSON.stringify(row),
      }
    );
    const data = await r.json();
    if (!r.ok) {
      return res.status(r.status).json(data);
    }
    res.json(Array.isArray(data) ? data[0] : data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE invoice or quotation
app.delete("/api/invoices/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const r = await fetch(`${SUPABASE_URL}/rest/v1/invoices?id=eq.${id}`, {
      method: "DELETE",
      headers,
    });
    if (!r.ok) {
      const data = await r.json();
      return res.status(r.status).json(data);
    }
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Catch-all route to serve index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Indu Enterprise Service running on http://localhost:${PORT}`);
});
