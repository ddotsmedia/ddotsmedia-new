/* eslint-disable */
"use client";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";

/* ── Projects Carousel ───────────────────────────────────────────────── */
interface ProjectItem {
  id: string;
  title: string;
  projectEmoji?: string;
  status?: string;
  category?: string;
  liveUrl?: string;
  summary?: string;
  featured?: boolean;
  accentColor?: string;
}

export function ProjectsCarousel({ projects }: { projects: ProjectItem[] }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number, dir: "next" | "prev" = "next") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setAnimating(false);
    }, 320);
  }, [animating]);

  const next = useCallback(() => goTo((current + 1) % projects.length, "next"), [current, projects.length, goTo]);
  const prev = useCallback(() => goTo((current - 1 + projects.length) % projects.length, "prev"), [current, projects.length, goTo]);

  useEffect(() => {
    if (projects.length < 2) return;
    timerRef.current = setInterval(next, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next, projects.length]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (projects.length >= 2) timerRef.current = setInterval(next, 4000);
  };

  if (!projects.length) return null;

  const proj = projects[current];

  const statusColors: Record<string, { bg: string; color: string }> = {
    live:          { bg: "#ecfdf5", color: "#059669" },
    completed:     { bg: "#eff6ff", color: "#2563eb" },
    "in-progress": { bg: "#fff7ed", color: "#c2410c" },
    internal:      { bg: "#f5f3ff", color: "#7c3aed" },
    prototype:     { bg: "#fef9c3", color: "#854d0e" },
    archived:      { bg: "#f8fafc", color: "#64748b" },
  };
  const catLabels: Record<string, string> = {
    "web-application": "Web App", "mobile-app": "Mobile", "ecommerce": "E-Commerce",
    "job-portal": "Job Portal", "healthcare": "Healthcare", "education": "EdTech",
    "community": "Community", "corporate-website": "Corporate",
    "internal-product": "Internal", "saas": "SaaS",
    "whatsapp-crm": "WA CRM", "dashboard": "Dashboard", "api-backend": "API",
  };
  const sc = statusColors[proj.status ?? "archived"] ?? statusColors.archived;
  const accent = proj.accentColor ?? "#10b981";

  const slideStyle: React.CSSProperties = {
    opacity: animating ? 0 : 1,
    transform: animating
      ? direction === "next" ? "translateX(18px)" : "translateX(-18px)"
      : "translateX(0)",
    transition: "opacity 0.3s ease, transform 0.3s ease",
  };

  return (
    <div style={{ position: "relative" as const }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .dd-proj-dot { width:7px; height:7px; borderRadius:50%; border:none; cursor:pointer; transition:all 0.2s; padding:0; }
        .dd-proj-dot:hover { transform:scale(1.3); }
      ` }} />

      {/* Animated slide */}
      <div style={{ ...slideStyle, border: "1px solid #f1f5f9", borderRadius: 12, padding: "16px 18px", background: "#fff", borderLeft: `4px solid ${accent}` }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: accent + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
              {proj.projectEmoji || "🗂️"}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>
                {proj.title}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                <span style={{ fontSize: 10, fontWeight: 700, background: sc.bg, color: sc.color, borderRadius: 20, padding: "2px 8px" }}>{proj.status ?? "draft"}</span>
                {proj.category && <span style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>{catLabels[proj.category] ?? proj.category}</span>}
                {proj.featured && <span style={{ fontSize: 10, color: "#854d0e", fontWeight: 700 }}>⭐</span>}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            <a href={`/admin/collections/projects/${proj.id}`}
               style={{ fontSize: 11, fontWeight: 600, color: "#2563eb", background: "#eff6ff", borderRadius: 7, padding: "5px 11px", textDecoration: "none" }}>
              ✏️ Edit
            </a>
            {proj.liveUrl && (
              <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer"
                 style={{ fontSize: 11, fontWeight: 600, color: "#16a34a", background: "#f0fdf4", borderRadius: 7, padding: "5px 11px", textDecoration: "none" }}>
                🌐 Live
              </a>
            )}
          </div>
        </div>

        {proj.summary && (
          <p style={{ margin: "0 0 10px", fontSize: 12, color: "#64748b", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any, overflow: "hidden" }}>
            {proj.summary}
          </p>
        )}

        {proj.liveUrl && (
          <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>
            🔗 {proj.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </div>
        )}
      </div>

      {/* Controls */}
      {projects.length > 1 && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          {/* Dots */}
          <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
            {projects.map((_, i) => (
              <button key={i} className="dd-proj-dot"
                onClick={() => { goTo(i, i > current ? "next" : "prev"); resetTimer(); }}
                style={{ background: i === current ? accent : "#e2e8f0", width: i === current ? 20 : 7, height: 7, borderRadius: 99 }}
              />
            ))}
          </div>
          {/* Prev / Next */}
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => { prev(); resetTimer(); }}
              style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid #f1f5f9", background: "#fff", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>‹</button>
            <span style={{ fontSize: 11, color: "#94a3b8", alignSelf: "center", fontWeight: 600, minWidth: 42, textAlign: "center" as const }}>
              {current + 1} / {projects.length}
            </span>
            <button onClick={() => { next(); resetTimer(); }}
              style={{ width: 28, height: 28, borderRadius: 8, border: "1px solid #f1f5f9", background: "#fff", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>›</button>
          </div>
        </div>
      )}
    </div>
  );
}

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
