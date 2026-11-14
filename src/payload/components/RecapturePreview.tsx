"use client";

import React, { useState } from "react";
import { useDocumentInfo } from "@payloadcms/ui";

/** Admin sidebar: marks the project's preview capture as pending; the hook/workflow runs the capture. */
export default function RecapturePreview() {
  const { id } = useDocumentInfo();
  const [state, setState] = useState<"idle" | "busy" | "queued" | "error">("idle");

  async function run() {
    setState("busy");
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ captureStatus: "pending" }),
      });
      setState(res.ok ? "queued" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div style={{ fontSize: 13 }}>
      <button
        type="button"
        onClick={run}
        disabled={state === "busy" || !id}
        style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #cbd5e1", background: "#fff", cursor: "pointer" }}
      >
        {state === "busy" ? "Queuing…" : "Recapture preview"}
      </button>
      {state === "queued" && <p style={{ color: "#64748b", marginTop: 6 }}>Queued. Refresh in a few minutes.</p>}
      {state === "error" && <p style={{ color: "#b91c1c", marginTop: 6 }}>Could not queue. Save the project first.</p>}
    </div>
  );
}
