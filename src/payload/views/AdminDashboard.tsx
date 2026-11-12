/* eslint-disable */
import React from "react";
import { getPayload } from "payload";
import configPromise from "@payload-config";
import { LiveRefresh } from "./AdminDashboardClient";

const zero = { totalDocs: 0, docs: [] as any[] };
async function sf(payload: any, args: any) {
  try { return await payload.find(args); } catch { return zero; }
}

function trend(curr: number, prev: number) {
  if (prev === 0 && curr === 0) return { pct: 0, up: true, label: "—" };
  if (prev === 0) return { pct: 100, up: true, label: "+100%" };
  const p = Math.round(((curr - prev) / prev) * 100);
  return { pct: Math.abs(p), up: p >= 0, label: (p >= 0 ? "+" : "") + p + "%" };
}

function PipelineBar({ pct, color }: { pct: number; color: string }) {
  const w = Math.max(pct, 0);
  return (
    <div style={{ background: "#f1f5f9", borderRadius: 99, height: 8, overflow: "hidden", flex: 1 }}>
      <div style={{ width: `${w}%`, height: "100%", background: `linear-gradient(90deg,${color},${color}99)`, borderRadius: 99, minWidth: w > 0 ? 6 : 0 }} />
    </div>
  );
}

function MiniDonut({ pct, color }: { pct: number; color: string }) {
  const r = 14, cx = 18, cy = 18, stroke = 4;
  const circumference = 2 * Math.PI * r;
  const dash = (pct / 100) * circumference;
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" style={{ transform: "rotate(-90deg)" }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={`${dash} ${circumference}`} strokeLinecap="round" />
    </svg>
  );
}

export default async function AdminDashboard(): Promise<React.ReactElement> {
  try {
    const payload = await getPayload({ config: configPromise });

    const now = new Date();
    const startOfMonth   = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfPrevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfPrevMonth   = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    const startOfWeek    = new Date(now.getTime() - 7 * 86400_000);
    const startOfPrevWeek = new Date(now.getTime() - 14 * 86400_000);

    const [
      leadsAll, leadsNew, leadsContacted, leadsQualified,
      leadsProposal, leadsWon, leadsLost,
      applications, testimonials, posts, projects,
      contacts, subscribers, clients, jobListings, services,
      recentLeads, recentContacts, recentApps, projectsList,
      // trend data
      leadsThisMonth, leadsLastMonth,
      contactsThisWeek, contactsLastWeek,
      appsThisWeek, appsLastWeek,
      leadsThisWeek, leadsLastWeek,
    ] = await Promise.all([
      sf(payload, { collection: "leads", limit: 0 }),
      sf(payload, { collection: "leads", where: { status: { equals: "new" } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { status: { equals: "contacted" } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { status: { equals: "qualified" } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { status: { equals: "proposal-sent" } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { status: { equals: "won" } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { status: { equals: "lost" } }, limit: 0 }),
      sf(payload, { collection: "career-applications", where: { status: { equals: "new" } }, limit: 0 }),
      sf(payload, { collection: "testimonials", limit: 0 }),
      sf(payload, { collection: "posts", limit: 0 }),
      sf(payload, { collection: "projects", limit: 0 }),
      // projects full list for manager
      sf(payload, { collection: "projects", sort: "-updatedAt", limit: 100, depth: 0 }),
      sf(payload, { collection: "contact-submissions", limit: 0 }),
      sf(payload, { collection: "newsletter-subscribers", limit: 0 }),
      sf(payload, { collection: "clients", limit: 0 }),
      sf(payload, { collection: "job-listings", limit: 0 }),
      sf(payload, { collection: "services", limit: 0 }),
      sf(payload, { collection: "leads", sort: "-createdAt", limit: 6 }),
      sf(payload, { collection: "contact-submissions", sort: "-createdAt", limit: 5 }),
      sf(payload, { collection: "career-applications", sort: "-createdAt", limit: 5 }),
      // trends
      sf(payload, { collection: "leads", where: { createdAt: { greater_than: startOfMonth.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { createdAt: { greater_than: startOfPrevMonth.toISOString(), less_than: endOfPrevMonth.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "contact-submissions", where: { createdAt: { greater_than: startOfWeek.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "contact-submissions", where: { createdAt: { greater_than: startOfPrevWeek.toISOString(), less_than: startOfWeek.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "career-applications", where: { createdAt: { greater_than: startOfWeek.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "career-applications", where: { createdAt: { greater_than: startOfPrevWeek.toISOString(), less_than: startOfWeek.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { createdAt: { greater_than: startOfWeek.toISOString() } }, limit: 0 }),
      sf(payload, { collection: "leads", where: { createdAt: { greater_than: startOfPrevWeek.toISOString(), less_than: startOfWeek.toISOString() } }, limit: 0 }),
    ]);

    const totalLeads = leadsAll.totalDocs;
    const wonCount   = leadsWon.totalDocs;
    const convRate   = totalLeads > 0 ? Math.round((wonCount / totalLeads) * 100) : 0;
    const activeLeads = totalLeads - wonCount - leadsLost.totalDocs;

    const hour = now.getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const dateStr  = now.toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    // Trends
    const leadsMoM    = trend(leadsThisMonth.totalDocs, leadsLastMonth.totalDocs);
    const leadsWoW    = trend(leadsThisWeek.totalDocs, leadsLastWeek.totalDocs);
    const contactsWoW = trend(contactsThisWeek.totalDocs, contactsLastWeek.totalDocs);
    const appsWoW     = trend(appsThisWeek.totalDocs, appsLastWeek.totalDocs);

    const statusMeta: Record<string, { color: string; bg: string; label: string }> = {
      new:             { color: "#2563eb", bg: "#eff6ff", label: "New" },
      contacted:       { color: "#7c3aed", bg: "#faf5ff", label: "Contacted" },
      qualified:       { color: "#0891b2", bg: "#ecfeff", label: "Qualified" },
      "proposal-sent": { color: "#d97706", bg: "#fffbeb", label: "Proposal" },
      won:             { color: "#059669", bg: "#ecfdf5", label: "Won" },
      lost:            { color: "#dc2626", bg: "#fef2f2", label: "Lost" },
    };

    const pipeline = [
      { label: "New",           count: leadsNew.totalDocs,       color: "#2563eb", pct: totalLeads > 0 ? (leadsNew.totalDocs / totalLeads) * 100 : 0 },
      { label: "Contacted",     count: leadsContacted.totalDocs, color: "#7c3aed", pct: totalLeads > 0 ? (leadsContacted.totalDocs / totalLeads) * 100 : 0 },
      { label: "Qualified",     count: leadsQualified.totalDocs, color: "#0891b2", pct: totalLeads > 0 ? (leadsQualified.totalDocs / totalLeads) * 100 : 0 },
      { label: "Proposal Sent", count: leadsProposal.totalDocs,  color: "#d97706", pct: totalLeads > 0 ? (leadsProposal.totalDocs / totalLeads) * 100 : 0 },
      { label: "Won ✓",         count: leadsWon.totalDocs,       color: "#059669", pct: totalLeads > 0 ? (leadsWon.totalDocs / totalLeads) * 100 : 0 },
      { label: "Lost",          count: leadsLost.totalDocs,      color: "#ef4444", pct: totalLeads > 0 ? (leadsLost.totalDocs / totalLeads) * 100 : 0 },
    ];

    const kpis = [
      { label: "Total Leads",  value: totalLeads,             color: "#6366f1", icon: "⚡", sub: `${activeLeads} active`, trd: leadsMoM,    trdLabel: "vs last mo" },
      { label: "Won Deals",    value: wonCount,               color: "#10b981", icon: "🏆", sub: `${convRate}% conversion`, trd: null,       trdLabel: "" },
      { label: "New This Week", value: leadsThisWeek.totalDocs, color: "#3b82f6", icon: "📥", sub: "New leads",          trd: leadsWoW,    trdLabel: "vs last wk" },
      { label: "Applications", value: applications.totalDocs, color: "#8b5cf6", icon: "💼", sub: "Awaiting review",      trd: appsWoW,     trdLabel: "vs last wk" },
      { label: "Blog Posts",   value: posts.totalDocs,        color: "#0ea5e9", icon: "✍️", sub: "Published",           trd: null,         trdLabel: "" },
      { label: "Portfolio",    value: projects.totalDocs,     color: "#f59e0b", icon: "🗂️", sub: "Projects",           trd: null,         trdLabel: "" },
      { label: "Subscribers",  value: subscribers.totalDocs,  color: "#ec4899", icon: "📧", sub: "Newsletter",          trd: null,         trdLabel: "" },
      { label: "Clients",      value: clients.totalDocs,      color: "#14b8a6", icon: "🤝", sub: "Total clients",       trd: null,         trdLabel: "" },
    ];

    const quickActions = [
      { href: "/admin/collections/leads/create",        label: "New Lead",     icon: "⚡", color: "#6366f1" },
      { href: "/admin/collections/projects/create",     label: "Add Project",  icon: "🗂️", color: "#8b5cf6" },
      { href: "/admin/collections/posts/create",        label: "Write Post",   icon: "✍️", color: "#0ea5e9" },
      { href: "/admin/collections/testimonials/create", label: "Add Review",   icon: "⭐", color: "#f59e0b" },
      { href: "/admin/collections/job-listings/create", label: "Post Job",     icon: "💼", color: "#ec4899" },
      { href: "/admin/globals/company-settings",        label: "Company Info", icon: "🏢", color: "#64748b" },
    ];

    // Merged activity feed — most recent 10 across all 3 collections
    const activityFeed = [
      ...recentLeads.docs.map((d: any) => ({
        type: "Lead", doc: d,
        name: String(d?.name ?? "Unknown"),
        sub: d?.email ?? d?.company ?? "—",
        date: d?.createdAt ? new Date(d.createdAt) : new Date(0),
        href: `/admin/collections/leads/${d.id}`,
        icon: "⚡", color: "#6366f1",
        badge: statusMeta[d?.status ?? "new"]?.label ?? "New",
        badgeBg: statusMeta[d?.status ?? "new"]?.bg ?? "#eff6ff",
        badgeColor: statusMeta[d?.status ?? "new"]?.color ?? "#2563eb",
      })),
      ...recentContacts.docs.map((d: any) => ({
        type: "Contact", doc: d,
        name: String(d?.name ?? "Contact"),
        sub: d?.email ?? d?.subject ?? "—",
        date: d?.createdAt ? new Date(d.createdAt) : new Date(0),
        href: `/admin/collections/contact-submissions/${d.id}`,
        icon: "✉️", color: "#f59e0b",
        badge: "Form", badgeBg: "#fffbeb", badgeColor: "#d97706",
      })),
      ...recentApps.docs.map((d: any) => ({
        type: "Application", doc: d,
        name: String(d?.applicantName ?? d?.name ?? "Applicant"),
        sub: d?.position ?? d?.jobTitle ?? "Application",
        date: d?.createdAt ? new Date(d.createdAt) : new Date(0),
        href: `/admin/collections/career-applications/${d.id}`,
        icon: "💼", color: "#8b5cf6",
        badge: "New", badgeBg: "#faf5ff", badgeColor: "#7c3aed",
      })),
    ]
      .filter(x => x.date.getTime() > 0)
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 10);

    function timeAgo(d: Date) {
      const diff = Date.now() - d.getTime();
      const mins  = Math.floor(diff / 60000);
      const hrs   = Math.floor(diff / 3600000);
      const days  = Math.floor(diff / 86400000);
      if (mins < 1)  return "just now";
      if (mins < 60) return `${mins}m ago`;
      if (hrs  < 24) return `${hrs}h ago`;
      return `${days}d ago`;
    }

    const alerts = [
      leadsNew.totalDocs > 0 && { href: "/admin/collections/leads?status=new", text: `${leadsNew.totalDocs} new lead${leadsNew.totalDocs !== 1 ? "s" : ""} need attention`, type: "blue" },
      contacts.totalDocs > 0 && { href: "/admin/collections/contact-submissions", text: `${contacts.totalDocs} contact form submission${contacts.totalDocs !== 1 ? "s" : ""}`, type: "amber" },
      applications.totalDocs > 0 && { href: "/admin/collections/career-applications", text: `${applications.totalDocs} new job application${applications.totalDocs !== 1 ? "s" : ""}`, type: "purple" },
    ].filter(Boolean) as { href: string; text: string; type: string }[];

    const alertStyle = (type: string) => ({
      blue:   { bg: "#eff6ff", border: "#93c5fd", color: "#1d4ed8", dot: "#3b82f6" },
      amber:  { bg: "#fffbeb", border: "#fcd34d", color: "#92400e", dot: "#f59e0b" },
      purple: { bg: "#faf5ff", border: "#c4b5fd", color: "#5b21b6", dot: "#8b5cf6" },
    }[type] ?? { bg: "#f8fafc", border: "#e2e8f0", color: "#374151", dot: "#64748b" });

    return (
      <>
      <style dangerouslySetInnerHTML={{__html: `
        .dd-dash * { box-sizing: border-box; }
        @keyframes ddpulse { 0%,100% { box-shadow:0 0 0 0 rgba(16,185,129,0.5); } 70% { box-shadow:0 0 0 6px rgba(16,185,129,0); } }
        /* Hover helpers */
        .dd-row-link  { transition: background 0.15s; }
        .dd-row-link:hover  { background: #f8fafc !important; }
        .dd-qa-link   { transition: all 0.15s; }
        .dd-qa-link:hover   { background: var(--qa-hover-bg,#f8fafc) !important; border-color: var(--qa-hover-border,#f1f5f9) !important; }
        .dd-stat-link { transition: all 0.15s; }
        .dd-stat-link:hover { background: var(--stat-hover-bg,#f8fafc) !important; border-color: var(--stat-hover-border,#f1f5f9) !important; }
        /* Hide default Payload dashboard — our custom nav replaces it */
        .widget-wrapper { display: none !important; }
      `}} />

      <div className="dd-dash" style={{ fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Inter',sans-serif", maxWidth: 1280, margin: "0 auto", padding: "0 0 56px", color: "#0f172a" }}>

        {/* ── HERO BANNER ── */}
        <div style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e293b 45%,#0c4a6e 100%)", borderRadius: "0 0 24px 24px", padding: "28px 36px 32px", marginBottom: 24, position: "relative" as const, overflow: "hidden" }}>
          <div style={{ position: "absolute" as const, top: -80, right: -80, width: 280, height: 280, borderRadius: "50%", background: "rgba(99,102,241,0.08)", pointerEvents: "none" }} />
          <div style={{ position: "absolute" as const, bottom: -40, right: 160, width: 160, height: 160, borderRadius: "50%", background: "rgba(14,165,233,0.06)", pointerEvents: "none" }} />

          <div style={{ position: "relative" as const, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📊</div>
                <div>
                  <p style={{ fontSize: 12, color: "#94a3b8", margin: 0, fontWeight: 500 }}>{greeting} · {dateStr}</p>
                </div>
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f8fafc", margin: "0 0 10px", letterSpacing: -0.5 }}>Ddotsmedia Analytics</h1>
              <LiveRefresh />
            </div>

            {/* Hero KPI chips */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" as const }}>
              {([
                { label: "Total Leads",  value: totalLeads,             accent: "#818cf8", trd: leadsMoM },
                { label: "Won",          value: wonCount,               accent: "#34d399", trd: null },
                { label: "Conversion",   value: `${convRate}%`,         accent: "#a78bfa", trd: null },
                { label: "Subscribers",  value: subscribers.totalDocs,  accent: "#fb923c", trd: null },
                { label: "This Month",   value: leadsThisMonth.totalDocs, accent: "#38bdf8", trd: leadsMoM },
              ] as const).map((s) => (
                <div key={s.label} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 14, padding: "12px 18px", textAlign: "center" as const, minWidth: 84, backdropFilter: "blur(4px)" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: s.accent, lineHeight: 1.1 }}>{s.value}</div>
                  {s.trd && s.trd.label !== "—" && (
                    <div style={{ fontSize: 10, color: s.trd.up ? "#34d399" : "#f87171", fontWeight: 700, marginTop: 1 }}>{s.trd.label}</div>
                  )}
                  <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2, fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: 0.5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: "0 20px" }}>

          {/* ── ALERT BANNERS ── */}
          {alerts.length > 0 && (
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" as const }}>
              {alerts.map((a) => {
                const s = alertStyle(a.type);
                return (
                  <a key={a.href} href={a.href} style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 10, background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: "11px 16px", textDecoration: "none", color: s.color, fontWeight: 600, fontSize: 13 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
                    <span style={{ flex: 1 }}>{a.text}</span>
                    <span style={{ opacity: 0.6 }}>→</span>
                  </a>
                );
              })}
            </div>
          )}

          {/* ── KPI CARDS (with trend indicators) ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 12, marginBottom: 20 }}>
            {kpis.map((k) => (
              <div key={k.label} style={{ background: "#fff", borderRadius: 14, padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", position: "relative" as const, overflow: "hidden" }}>
                <div style={{ position: "absolute" as const, top: 0, right: 0, width: 56, height: 56, borderRadius: "0 14px 0 56px", background: k.color + "0d", display: "flex", alignItems: "flex-start", justifyContent: "flex-end", padding: "9px 9px 0 0", fontSize: 16 }}>{k.icon}</div>
                <div style={{ fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: 0.6, marginBottom: 5 }}>{k.label}</div>
                <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a", lineHeight: 1, marginBottom: 4 }}>{k.value}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: k.color, fontWeight: 600 }}>{k.sub}</span>
                  {k.trd && k.trd.label !== "—" && (
                    <span style={{ fontSize: 10, fontWeight: 700, color: k.trd.up ? "#10b981" : "#ef4444", background: k.trd.up ? "#ecfdf5" : "#fef2f2", borderRadius: 20, padding: "2px 7px" }}>
                      {k.trd.up ? "▲" : "▼"} {k.trd.label}
                    </span>
                  )}
                </div>
                <div style={{ position: "absolute" as const, bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${k.color}80,${k.color}20)`, borderRadius: "0 0 14px 14px" }} />
              </div>
            ))}
          </div>

          {/* ── ANALYTICS ROW: Pipeline + Conversion + This Month ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: 16, marginBottom: 16 }}>

            {/* Sales Pipeline with mini donut */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "22px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Sales Pipeline</h3>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94a3b8" }}>{totalLeads} total · {activeLeads} active · {convRate}% won</p>
                </div>
                <a href="/admin/collections/leads" style={{ fontSize: 12, color: "#6366f1", textDecoration: "none", fontWeight: 600, background: "#eef2ff", padding: "5px 12px", borderRadius: 20 }}>View all →</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: 10 }}>
                {pipeline.map((p) => (
                  <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 11, color: "#475569", fontWeight: 600, minWidth: 110, display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color, display: "inline-block", flexShrink: 0 }} />
                      {p.label}
                    </span>
                    <PipelineBar pct={p.pct} color={p.color} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", minWidth: 28, textAlign: "right" as const }}>{p.count}</span>
                    <span style={{ fontSize: 10, color: "#94a3b8", minWidth: 36, textAlign: "right" as const }}>{p.pct > 0 ? p.pct.toFixed(0) + "%" : "0%"}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats column: Conversion + Month Trend */}
            <div style={{ display: "flex", flexDirection: "column" as const, gap: 16 }}>
              {/* Conversion donut */}
              <div style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", flex: 1 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: 0.6, marginBottom: 12 }}>Conversion Rate</div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ position: "relative" as const, width: 72, height: 72, flexShrink: 0 }}>
                    <svg width="72" height="72" viewBox="0 0 72 72">
                      <circle cx="36" cy="36" r="28" fill="none" stroke="#f1f5f9" strokeWidth="8" />
                      <circle cx="36" cy="36" r="28" fill="none" stroke={convRate >= 15 ? "#10b981" : "#f59e0b"} strokeWidth="8"
                        strokeDasharray={`${(convRate / 100) * 2 * Math.PI * 28} ${2 * Math.PI * 28}`}
                        strokeLinecap="round" strokeDashoffset={2 * Math.PI * 28 * 0.25}
                        style={{ transform: "rotate(-90deg)", transformOrigin: "36px 36px" }} />
                    </svg>
                    <div style={{ position: "absolute" as const, inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#0f172a" }}>{convRate}%</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#334155", marginBottom: 4 }}>{wonCount} deals won</div>
                    <div style={{ fontSize: 11, color: "#94a3b8" }}>{leadsLost.totalDocs} lost · {activeLeads} active</div>
                    <div style={{ fontSize: 11, color: convRate >= 15 ? "#10b981" : "#f59e0b", fontWeight: 700, marginTop: 4 }}>
                      {convRate >= 15 ? "🚀 Excellent" : convRate > 5 ? "📈 Growing" : "🌱 Early stage"}
                    </div>
                  </div>
                </div>
              </div>

              {/* This month vs last month */}
              <div style={{ background: "#fff", borderRadius: 16, padding: "20px 22px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
                <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: 0.6, marginBottom: 12 }}>This Month</div>
                {[
                  { label: "New Leads",   curr: leadsThisMonth.totalDocs,   trd: leadsMoM,    color: "#6366f1" },
                  { label: "Contacts",    curr: contactsThisWeek.totalDocs,  trd: contactsWoW, color: "#f59e0b" },
                  { label: "Applications", curr: appsThisWeek.totalDocs,    trd: appsWoW,     color: "#8b5cf6" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, color: "#475569", fontWeight: 600 }}>{item.label}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 14, fontWeight: 800, color: item.color }}>{item.curr}</span>
                      {item.trd.label !== "—" && (
                        <span style={{ fontSize: 10, fontWeight: 700, color: item.trd.up ? "#10b981" : "#ef4444" }}>
                          {item.trd.up ? "▲" : "▼"} {item.trd.label}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── ACTIVITY TIMELINE + QUICK ACTIONS ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, marginBottom: 16 }}>

            {/* Activity timeline */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "22px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Live Activity Feed</h3>
                <span style={{ fontSize: 11, color: "#94a3b8", background: "#f8fafc", padding: "3px 10px", borderRadius: 20, border: "1px solid #f1f5f9" }}>All sources</span>
              </div>
              {activityFeed.length === 0 ? (
                <div style={{ textAlign: "center" as const, padding: "40px 20px", color: "#94a3b8" }}>
                  <div style={{ fontSize: 40, marginBottom: 10 }}>📭</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>No activity yet — data will appear here as leads, contacts and applications come in</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" as const, gap: 1 }}>
                  {activityFeed.map((item, i) => (
                    <a key={`${item.type}-${item.doc.id}`} href={item.href} className="dd-row-link"
                       style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 10px", borderRadius: 10, textDecoration: "none", color: "inherit", borderLeft: i === 0 ? `3px solid ${item.color}` : "3px solid transparent" }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: item.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{item.icon}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis", color: "#0f172a" }}>{item.name}</div>
                        <div style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{item.sub}</div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, background: item.badgeBg, color: item.badgeColor, borderRadius: 20, padding: "2px 8px" }}>{item.badge}</span>
                        <span style={{ fontSize: 10, color: "#cbd5e1" }}>{timeAgo(item.date)}</span>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Quick actions */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "22px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Quick Actions</h3>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: 8 }}>
                {quickActions.map((a) => (
                  <a key={a.href} href={a.href} className="dd-qa-link"
                     style={{ "--qa-hover-bg": a.color + "10", "--qa-hover-border": a.color + "40", display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", background: "#f8fafc", borderRadius: 12, textDecoration: "none", color: "#334155", fontSize: 13, fontWeight: 600, border: "1px solid #f1f5f9" } as React.CSSProperties}>
                    <span style={{ width: 32, height: 32, borderRadius: 9, background: a.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{a.icon}</span>
                    {a.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── COLLECTIONS NAVIGATOR (compact 2-col grid) ── */}
          {(() => {
            const sections = [
              {
                label: "CRM & Leads", color: "#6366f1", icon: "⚡",
                items: [
                  { href: "/admin/collections/leads",                  label: "Leads",               count: totalLeads },
                  { href: "/admin/collections/career-applications",    label: "Career Applications", count: applications.totalDocs },
                  { href: "/admin/collections/contact-submissions",    label: "Contact Submissions", count: contacts.totalDocs },
                  { href: "/admin/collections/newsletter-subscribers", label: "Newsletter",          count: subscribers.totalDocs },
                ],
              },
              {
                label: "Content", color: "#0ea5e9", icon: "✍️",
                items: [
                  { href: "/admin/collections/posts",           label: "Blog Posts",      count: posts.totalDocs },
                  { href: "/admin/collections/services",        label: "Services",        count: services.totalDocs },
                  { href: "/admin/collections/testimonials",    label: "Testimonials",    count: testimonials.totalDocs },
                  { href: "/admin/collections/blog-categories", label: "Blog Categories", count: null },
                  { href: "/admin/collections/faq-items",       label: "FAQ Items",       count: null },
                ],
              },
              {
                label: "Portfolio & People", color: "#10b981", icon: "🗂️",
                items: [
                  { href: "/admin/collections/projects",     label: "Projects",     count: projects.totalDocs },
                  { href: "/admin/collections/team-members", label: "Team Members", count: null },
                  { href: "/admin/collections/clients",      label: "Clients",      count: clients.totalDocs },
                  { href: "/admin/collections/media",        label: "Media",        count: null },
                ],
              },
              {
                label: "Business", color: "#f59e0b", icon: "💼",
                items: [
                  { href: "/admin/collections/job-listings",  label: "Job Listings",  count: jobListings.totalDocs },
                  { href: "/admin/collections/industries",    label: "Industries",    count: null },
                  { href: "/admin/collections/pricing-tiers", label: "Pricing Tiers", count: null },
                  { href: "/admin/collections/awards",        label: "Awards",        count: null },
                  { href: "/admin/collections/partners",      label: "Partners",      count: null },
                ],
              },
              {
                label: "Settings & Globals", color: "#64748b", icon: "⚙️",
                items: [
                  { href: "/admin/globals/site-settings",    label: "Site Settings",    count: null },
                  { href: "/admin/globals/company-settings", label: "Company Settings", count: null },
                  { href: "/admin/globals/stats-numbers",    label: "Stats & Numbers",  count: null },
                  { href: "/admin/collections/users",        label: "Users",            count: null },
                ],
              },
            ];
            return (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                {sections.map((section) => (
                  <div key={section.label} style={{ background: "#fff", borderRadius: 12, padding: "14px 16px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", border: "1px solid #f1f5f9" }}>
                    {/* Section header */}
                    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 10, paddingBottom: 8, borderBottom: `2px solid ${section.color}18` }}>
                      <span style={{ width: 22, height: 22, borderRadius: 6, background: section.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>{section.icon}</span>
                      <span style={{ fontSize: 10, fontWeight: 800, color: section.color, textTransform: "uppercase" as const, letterSpacing: "0.8px" }}>{section.label}</span>
                    </div>
                    {/* Items — 2 per row */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
                      {section.items.map((item) => (
                        <a key={item.href} href={item.href} className="dd-stat-link"
                           style={{ "--stat-hover-bg": section.color + "0d", "--stat-hover-border": section.color + "50", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 4, padding: "7px 10px", borderRadius: 7, background: "#f8fafc", border: "1px solid #f1f5f9", textDecoration: "none" } as React.CSSProperties}>
                          <span style={{ fontSize: 11.5, fontWeight: 600, color: "#334155", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{item.label}</span>
                          {item.count !== null && (
                            <span style={{ fontSize: 10, fontWeight: 700, color: section.color, background: section.color + "12", borderRadius: 20, padding: "1px 6px", flexShrink: 0 }}>{item.count}</span>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}

          {/* ── PROJECTS MANAGER ── */}
          <div style={{ background: "#fff", borderRadius: 16, padding: "22px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, background: "#10b98115", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>🗂️</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: 14, fontWeight: 800, color: "#0f172a" }}>Projects Manager</h3>
                  <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>{projects.totalDocs} project{projects.totalDocs !== 1 ? "s" : ""} · manage, edit, delete</p>
                </div>
              </div>
              <a href="/admin/collections/projects/create" style={{ display: "flex", alignItems: "center", gap: 6, background: "linear-gradient(135deg,#10b981,#059669)", color: "#fff", textDecoration: "none", padding: "9px 16px", borderRadius: 10, fontSize: 13, fontWeight: 700, boxShadow: "0 2px 8px rgba(16,185,129,0.3)" }}>
                <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> Add New Project
              </a>
            </div>

            {projectsList.docs.length === 0 ? (
              <div style={{ textAlign: "center" as const, padding: "40px 20px", color: "#94a3b8" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📁</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>No projects yet</div>
                <a href="/admin/collections/projects/create" style={{ color: "#10b981", fontWeight: 700, textDecoration: "none" }}>+ Add your first project →</a>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 10 }}>
                {projectsList.docs.map((proj: any) => {
                  const statusColors: Record<string, { bg: string; color: string }> = {
                    live:         { bg: "#ecfdf5", color: "#059669" },
                    completed:    { bg: "#eff6ff", color: "#2563eb" },
                    "in-progress":{ bg: "#fff7ed", color: "#c2410c" },
                    internal:     { bg: "#f5f3ff", color: "#7c3aed" },
                    prototype:    { bg: "#fef9c3", color: "#854d0e" },
                    archived:     { bg: "#f8fafc", color: "#64748b" },
                  };
                  const sc = statusColors[proj.status ?? "draft"] ?? statusColors.draft;
                  const catLabels: Record<string, string> = {
                    "web-application":  "Web App",
                    "mobile-app":       "Mobile",
                    "ecommerce":        "E-Commerce",
                    "job-portal":       "Job Portal",
                    "healthcare":       "Healthcare",
                    "education":        "EdTech",
                    "community":        "Community",
                    "corporate-website":"Corporate",
                    "internal-product": "Internal",
                    "saas":             "SaaS",
                    "whatsapp-crm":     "WA CRM",
                    "dashboard":        "Dashboard",
                    "api-backend":      "API/Backend",
                  };
                  return (
                    <div key={proj.id} style={{ border: "1px solid #f1f5f9", borderRadius: 12, padding: "14px 16px", background: "#fafafa", position: "relative" as const }}>
                      {proj.featured && (
                        <span style={{ position: "absolute" as const, top: 10, right: 10, fontSize: 10, fontWeight: 700, background: "#fef9c3", color: "#854d0e", borderRadius: 20, padding: "2px 7px" }}>⭐ Featured</span>
                      )}
                      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                        <div style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg,#10b98120,#059669)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>🗂️</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis", paddingRight: proj.featured ? 70 : 0 }}>{proj.title}</div>
                          <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 3 }}>
                            <span style={{ fontSize: 10, fontWeight: 700, background: sc.bg, color: sc.color, borderRadius: 20, padding: "2px 7px" }}>{proj.status ?? "draft"}</span>
                            {proj.category && <span style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>{catLabels[proj.category] ?? proj.category}</span>}
                          </div>
                        </div>
                      </div>
                      {proj.summary && (
                        <p style={{ margin: "0 0 10px", fontSize: 12, color: "#64748b", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as any, overflow: "hidden" }}>{proj.summary}</p>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: "#0ea5e9", textDecoration: "none", fontWeight: 600, marginBottom: 10, background: "#f0f9ff", padding: "3px 9px", borderRadius: 6 }}>
                          🔗 {proj.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        </a>
                      )}
                      <div style={{ display: "flex", gap: 6, borderTop: "1px solid #f1f5f9", paddingTop: 10, marginTop: proj.liveUrl ? 0 : 2 }}>
                        <a href={`/admin/collections/projects/${proj.id}`} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5, background: "#eff6ff", color: "#2563eb", textDecoration: "none", borderRadius: 8, padding: "7px 10px", fontSize: 12, fontWeight: 700 }}>
                          ✏️ Edit
                        </a>
                        {proj.liveUrl && (
                          <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 5, background: "#f0fdf4", color: "#16a34a", textDecoration: "none", borderRadius: 8, padding: "7px 10px", fontSize: 12, fontWeight: 700 }}>
                            🌐 Visit
                          </a>
                        )}
                        <a href={`/admin/collections/projects/${proj.id}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "#fef2f2", color: "#ef4444", textDecoration: "none", borderRadius: 8, padding: "7px 12px", fontSize: 14, fontWeight: 700 }} title="Delete (opens project, use the Delete button at top)">
                          🗑
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
      </>
    );
  } catch (err: any) {
    return (
      <div style={{ background: "#fef2f2", border: "2px solid #ef4444", borderRadius: 14, padding: "20px 24px", margin: "0 0 24px", color: "#dc2626", fontFamily: "monospace", fontSize: 13 }}>
        <strong>⚠ Dashboard Error:</strong> {String(err?.message ?? err)}
      </div>
    );
  }
}
