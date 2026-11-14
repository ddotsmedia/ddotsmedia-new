"use client";

import React from "react";
import { useFormFields } from "@payloadcms/ui";

const HIDDEN_STATUSES = ["draft", "internal", "prototype", "archived"];

/** Admin sidebar: whether this project is public on /work, and why not. */
export default function PublicStatus() {
  const approved = useFormFields(([fields]) => Boolean(fields?.clientApproved?.value));
  const status = useFormFields(([fields]) => String(fields?.status?.value ?? ""));

  const isPublic = approved && !HIDDEN_STATUSES.includes(status);
  const reason = !approved
    ? "“Show on website” is off"
    : HIDDEN_STATUSES.includes(status)
      ? `status is “${status}”`
      : "";

  return (
    <div style={{ fontSize: 13, lineHeight: 1.5 }}>
      <strong>Public on /work:</strong> {isPublic ? "YES" : "NO"}
      {reason && <div style={{ color: "#64748b" }}>Reason: {reason}</div>}
    </div>
  );
}
