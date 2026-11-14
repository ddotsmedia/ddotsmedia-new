"use client";

import React, { useState } from "react";

/** Admin-only: runs a seed endpoint as the signed-in admin and shows the JSON result. Idempotent. */
export default function SeedButton({ endpoint, label }: { endpoint: string; label: string }) {
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    try {
      const res = await fetch(endpoint, { method: "POST", credentials: "include" });
      const json = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
      setOutput(JSON.stringify(json, null, 2));
    } catch (err) {
      setOutput(String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", border: "1px solid #f1f5f9", gridColumn: "1 / -1" }}>
      <button
        type="button"
        onClick={run}
        disabled={busy}
        style={{ fontSize: 12, fontWeight: 700, padding: "8px 14px", borderRadius: 8, border: "none", background: "#17A094", color: "#fff", cursor: busy ? "wait" : "pointer" }}
      >
        {busy ? "Seeding…" : label}
      </button>
      {output && (
        <pre style={{ marginTop: 10, maxHeight: 240, overflow: "auto", fontSize: 11, background: "#f8fafc", padding: 10, borderRadius: 8 }}>{output}</pre>
      )}
    </div>
  );
}
