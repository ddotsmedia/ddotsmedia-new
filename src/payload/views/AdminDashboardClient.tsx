/* eslint-disable */
"use client";
import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export function LiveRefresh() {
  const router = useRouter();
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const doRefresh = useCallback(() => {
    setRefreshing(true);
    router.refresh();
    setLastRefresh(new Date());
    setTimeout(() => setRefreshing(false), 800);
  }, [router]);

  useEffect(() => {
    setLastRefresh(new Date());
    const id = setInterval(doRefresh, 120_000); // auto-refresh every 2 min
    return () => clearInterval(id);
  }, [doRefresh]);

  const timeStr = lastRefresh
    ? lastRefresh.toLocaleTimeString("en-AE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "—";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span
        style={{
          width: 8, height: 8, borderRadius: "50%",
          background: "#10b981", display: "inline-block", flexShrink: 0,
          boxShadow: "0 0 0 0 rgba(16,185,129,0.4)",
          animation: "ddpulse 2s ease-in-out infinite",
        }}
      />
      <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: 0.3 }}>
        LIVE · {timeStr}
      </span>
      <button
        onClick={doRefresh}
        disabled={refreshing}
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.14)",
          borderRadius: 7, color: refreshing ? "#64748b" : "#cbd5e1",
          fontSize: 11, padding: "4px 10px", cursor: "pointer",
          fontWeight: 600, fontFamily: "inherit",
          transition: "all 0.15s",
        }}
      >
        {refreshing ? "↻ …" : "↻ Refresh"}
      </button>
    </div>
  );
}
