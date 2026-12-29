"use client";

import React, { useState } from "react";

/** Admin-only: paste website addresses, one per line, to add them as projects with previews queued. */
export default function AddProjectsBox() {
  const [urls, setUrls] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  async function run() {
    setBusy(true);
    try {
      const res = await fetch("/api/admin/add-projects", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls, show }),
      });
      const json = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
      setOutput(JSON.stringify(json, null, 2));
      if (res.ok && Array.isArray(json.created) && json.created.length > 0) setUrls("");
    } catch (err) {
      setOutput(String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", border: "1px solid #f1f5f9", gridColumn: "1 / -1" }}>
      <label htmlFor="add-projects-urls" style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
        Add projects by website address
      </label>
      <p style={{ fontSize: 12, color: "#64748b", margin: "0 0 8px" }}>
        One address per line. Only live websites are added; the title and full preview are fetched automatically.
      </p>
      <textarea
        id="add-projects-urls"
        value={urls}
        onChange={(e) => setUrls(e.target.value)}
        rows={5}
        placeholder={"example.ae\nexample.com"}
        style={{ width: "100%", fontSize: 13, fontFamily: "monospace", padding: 10, borderRadius: 8, border: "1px solid #cbd5e1", boxSizing: "border-box" }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 8, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={run}
          disabled={busy || !urls.trim()}
          style={{ fontSize: 12, fontWeight: 700, padding: "8px 14px", borderRadius: 8, border: "none", background: "#17A094", color: "#fff", opacity: !urls.trim() ? 0.5 : 1, cursor: busy ? "wait" : "pointer" }}
        >
          {busy ? "Adding…" : "Add projects"}
        </button>
        <label style={{ fontSize: 12, color: "#334155", display: "inline-flex", alignItems: "center", gap: 6 }}>
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
          Show on website straight away
        </label>
      </div>
      {output && (
        <pre style={{ marginTop: 10, maxHeight: 240, overflow: "auto", fontSize: 11, background: "#f8fafc", padding: 10, borderRadius: 8 }}>{output}</pre>
      )}
    </div>
  );
}
