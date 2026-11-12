/* eslint-disable */
import React from "react";
import { getPayload } from "payload";
import configPromise from "@payload-config";

const zero = { totalDocs: 0, docs: [] as any[] };
async function sf(payload: any, args: any) {
  try { return await payload.find(args); } catch { return zero; }
}

export default async function AdminDashboard(): Promise<React.ReactElement> {
  try {
    const payload = await getPayload({ config: configPromise });

    const [
      leadsAll, leadsNew, leadsContacted, leadsQualified,
      leadsProposal, leadsWon, leadsLost,
      applications, testimonials, posts, projects,
      contacts, subscribers, clients, jobListings, services,
      recentLeads, recentContacts, recentApps,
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
      sf(payload, { collection: "contact-submissions", limit: 0 }),
      sf(payload, { collection: "newsletter-subscribers", limit: 0 }),
      sf(payload, { collection: "clients", limit: 0 }),
      sf(payload, { collection: "job-listings", limit: 0 }),
      sf(payload, { collection: "services", limit: 0 }),
      sf(payload, { collection: "leads", sort: "-createdAt", limit: 5 }),
      sf(payload, { collection: "contact-submissions", sort: "-createdAt", limit: 4 }),
      sf(payload, { collection: "career-applications", sort: "-createdAt", limit: 4 }),
    ]);

    const totalLeads = leadsAll.totalDocs;
    const wonCount = leadsWon.totalDocs;
    const convRate = totalLeads > 0 ? Math.round((wonCount / totalLeads) * 100) : 0;
    const activeLeads = totalLeads - leadsWon.totalDocs - leadsLost.totalDocs;

    const now = new Date();
    const hour = now.getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const dateStr = now.toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    const statusMeta: Record<string, { color: string; bg: string; label: string }> = {
      new:            { color: "#2563eb", bg: "#eff6ff", label: "New" },
      contacted:      { color: "#7c3aed", bg: "#faf5ff", label: "Contacted" },
      qualified:      { color: "#0891b2", bg: "#ecfeff", label: "Qualified" },
      "proposal-sent":{ color: "#d97706", bg: "#fffbeb", label: "Proposal" },
      won:            { color: "#059669", bg: "#ecfdf5", label: "Won" },
      lost:           { color: "#dc2626", bg: "#fef2f2", label: "Lost" },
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
      { label: "Total Leads",     value: totalLeads,              color: "#6366f1", icon: "⚡", sub: `${activeLeads} active` },
      { label: "Won Deals",       value: wonCount,                color: "#10b981", icon: "🏆", sub: `${convRate}% conversion` },
      { label: "New Leads",       value: leadsNew.totalDocs,      color: "#3b82f6", icon: "📥", sub: "Need action" },
      { label: "Applications",    value: applications.totalDocs,  color: "#8b5cf6", icon: "💼", sub: "Awaiting review" },
      { label: "Blog Posts",      value: posts.totalDocs,         color: "#0ea5e9", icon: "✍️", sub: "Published" },
      { label: "Portfolio",       value: projects.totalDocs,      color: "#f59e0b", icon: "🗂️", sub: "Projects" },
      { label: "Subscribers",     value: subscribers.totalDocs,   color: "#ec4899", icon: "📧", sub: "Newsletter" },
      { label: "Clients",         value: clients.totalDocs,       color: "#14b8a6", icon: "🤝", sub: "Total clients" },
    ];

    const contentStats = [
      { label: "Services",   value: services.totalDocs,     href: "/admin/collections/services",    color: "#6366f1" },
      { label: "Testimonials", value: testimonials.totalDocs, href: "/admin/collections/testimonials", color: "#f59e0b" },
      { label: "Job Listings", value: jobListings.totalDocs, href: "/admin/collections/job-listings", color: "#10b981" },
      { label: "Contacts",   value: contacts.totalDocs,     href: "/admin/collections/contact-submissions", color: "#ef4444" },
    ];

    const quickActions = [
      { href: "/admin/collections/leads/create",     label: "New Lead",        icon: "⚡", color: "#6366f1" },
      { href: "/admin/collections/projects/create",  label: "Add Project",     icon: "🗂️", color: "#8b5cf6" },
      { href: "/admin/collections/posts/create",     label: "Write Post",      icon: "✍️", color: "#0ea5e9" },
      { href: "/admin/collections/services",         label: "Edit Services",   icon: "⚙️", color: "#10b981" },
      { href: "/admin/collections/testimonials/create", label: "Add Review",   icon: "⭐", color: "#f59e0b" },
      { href: "/admin/collections/job-listings/create", label: "Post Job",     icon: "💼", color: "#ec4899" },
      { href: "/admin/globals/company-settings",     label: "Company Info",    icon: "🏢", color: "#64748b" },
      { href: "/admin/globals/stats-numbers",        label: "Update Stats",    icon: "📊", color: "#14b8a6" },
    ];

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
        /* Payload collections list — compact grid */
        .widget-wrapper { border-top: 2px solid #f1f5f9; padding-top: 4px; }
        .collections {
          padding: 20px 24px 56px !important;
          max-width: 1280px !important;
          margin: 0 auto !important;
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          gap: 10px !important;
        }
        .collections::before {
          content: "Collections & Globals";
          display: block; grid-column: 1/-1;
          font-size: 10px; font-weight: 800; letter-spacing: 1.5px;
          text-transform: uppercase; color: #64748b;
          padding-bottom: 10px; border-bottom: 2px solid #e5e7eb; margin-bottom: 2px;
        }
        .collections__wrap {
          background: #fff !important; border: 1px solid #e2e8f0 !important;
          border-radius: 10px !important; padding: 12px 14px !important;
          margin-bottom: 0 !important; box-shadow: 0 1px 2px rgba(0,0,0,0.04) !important;
          border-left-width: 3px !important;
        }
        .collections__wrap:nth-child(2n+1) { border-left-color: #6366f1 !important; }
        .collections__wrap:nth-child(2n+2) { border-left-color: #0ea5e9 !important; }
        .collections__label {
          font-size: 10px !important; font-weight: 800 !important;
          text-transform: uppercase !important; letter-spacing: 1.5px !important;
          color: #64748b !important; background: transparent !important;
          padding: 0 0 8px !important; display: block !important;
          margin-bottom: 6px !important; border-bottom: 1px solid #f1f5f9 !important;
        }
        .collections__group { display: contents !important; }
        .collections__group ul { display: flex !important; flex-wrap: wrap !important; gap: 5px !important; list-style: none !important; padding: 0 !important; margin: 0 !important; }
        .collections__group li { margin: 0 !important; }
        .card {
          background: #f8fafc !important; border: 1px solid #e5e7eb !important;
          border-radius: 6px !important; padding: 6px 10px !important;
          min-height: unset !important; height: auto !important;
          display: inline-flex !important; flex-direction: row !important;
          align-items: center !important; gap: 6px !important;
          transition: all 0.15s !important; cursor: pointer !important;
        }
        .card:hover { background: #eff6ff !important; border-color: #93c5fd !important; }
        .card__title { font-size: 12px !important; font-weight: 600 !important; color: #374151 !important; margin: 0 !important; white-space: nowrap !important; }
        .card__actions { display: flex !important; gap: 2px !important; }
        .card__actions .btn { width: 18px !important; height: 18px !important; border-radius: 4px !important; border: 1px solid #e2e8f0 !important; background: #fff !important; color: #9ca3af !important; display: flex !important; align-items: center !important; justify-content: center !important; font-size: 10px !important; transition: all 0.12s !important; }
        .card__actions .btn:hover { background: #6366f1 !important; border-color: #6366f1 !important; color: #fff !important; }
        .card__actions svg { width: 8px !important; height: 8px !important; }
      `}} />

      <div className="dd-dash" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Inter', sans-serif", maxWidth: 1280, margin: "0 auto", padding: "0 0 56px", color: "#0f172a" }}>

        {/* ── HERO BANNER ── */}
        <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #0c4a6e 100%)", borderRadius: "0 0 24px 24px", padding: "32px 36px 36px", marginBottom: 28, position: "relative" as const, overflow: "hidden" }}>
          {/* Decorative circles */}
          <div style={{ position: "absolute" as const, top: -80, right: -80, width: 280, height: 280, borderRadius: "50%", background: "rgba(99,102,241,0.08)", pointerEvents: "none" }} />
          <div style={{ position: "absolute" as const, bottom: -40, right: 160, width: 160, height: 160, borderRadius: "50%", background: "rgba(14,165,233,0.06)", pointerEvents: "none" }} />
          <div style={{ position: "absolute" as const, top: 20, left: "40%", width: 80, height: 80, borderRadius: "50%", background: "rgba(236,72,153,0.05)", pointerEvents: "none" }} />

          <div style={{ position: "relative" as const, display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 20 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📊</div>
                <div>
                  <p style={{ fontSize: 12, color: "#94a3b8", margin: 0, fontWeight: 500, letterSpacing: 0.3 }}>{greeting} · {dateStr}</p>
                </div>
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 800, color: "#f8fafc", margin: "0 0 4px", letterSpacing: -0.5 }}>Ddotsmedia Analytics</h1>
              <p style={{ fontSize: 13, color: "#64748b", margin: 0, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", display: "inline-block", boxShadow: "0 0 0 2px rgba(16,185,129,0.3)" }} />
                All systems operational
              </p>
            </div>

            {/* Hero KPIs */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" as const }}>
              {([
                { label: "Total Leads",   value: totalLeads,              accent: "#818cf8" },
                { label: "Won",           value: wonCount,                accent: "#34d399" },
                { label: "Conversion",    value: `${convRate}%`,          accent: "#a78bfa" },
                { label: "Subscribers",   value: subscribers.totalDocs,   accent: "#fb923c" },
              ] as const).map((s) => (
                <div key={s.label} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: 14, padding: "14px 20px", textAlign: "center" as const, minWidth: 88, backdropFilter: "blur(4px)" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: s.accent, lineHeight: 1.1 }}>{s.value}</div>
                  <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 3, fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: 0.5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ padding: "0 20px" }}>

          {/* ── ALERT BANNERS ── */}
          {alerts.length > 0 && (
            <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" as const }}>
              {alerts.map((a) => {
                const s = alertStyle(a.type);
                return (
                  <a key={a.href} href={a.href} style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 10, background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: "12px 16px", textDecoration: "none", color: s.color, fontWeight: 600, fontSize: 13 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
                    <span style={{ flex: 1 }}>{a.text}</span>
                    <span style={{ opacity: 0.6 }}>→</span>
                  </a>
                );
              })}
            </div>
          )}

          {/* ── KPI CARDS ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 14, marginBottom: 24 }}>
            {kpis.map((k) => (
              <div key={k.label} style={{ background: "#fff", borderRadius: 14, padding: "18px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)", border: "1px solid #f1f5f9", position: "relative" as const, overflow: "hidden" }}>
                <div style={{ position: "absolute" as const, top: 0, right: 0, width: 60, height: 60, borderRadius: "0 14px 0 60px", background: k.color + "0d", display: "flex", alignItems: "flex-start", justifyContent: "flex-end", padding: "10px 10px 0 0", fontSize: 18 }}>{k.icon}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: 0.6, marginBottom: 6 }}>{k.label}</div>
                <div style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", lineHeight: 1, marginBottom: 4 }}>{k.value}</div>
                <div style={{ fontSize: 11, color: k.color, fontWeight: 600 }}>{k.sub}</div>
                <div style={{ position: "absolute" as const, bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${k.color}80, ${k.color}20)`, borderRadius: "0 0 14px 14px" }} />
              </div>
            ))}
          </div>

          {/* ── MAIN 2-COL GRID ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 20, marginBottom: 20, alignItems: "start" }}>

            {/* Sales Pipeline */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Sales Pipeline</h3>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94a3b8" }}>{totalLeads} total · {activeLeads} active</p>
                </div>
                <a href="/admin/collections/leads" style={{ fontSize: 12, color: "#6366f1", textDecoration: "none", fontWeight: 600, background: "#eef2ff", padding: "5px 12px", borderRadius: 20 }}>View all →</a>
              </div>

              {/* Funnel bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
                {pipeline.map((p) => (
                  <div key={p.label}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontSize: 12, color: "#475569", fontWeight: 600, display: "flex", alignItems: "center", gap: 7 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color, display: "inline-block" }} />
                        {p.label}
                      </span>
                      <span style={{ fontSize: 12, color: "#0f172a", fontWeight: 700 }}>{p.count}</span>
                    </div>
                    <div style={{ background: "#f1f5f9", borderRadius: 99, height: 7, overflow: "hidden" }}>
                      <div style={{ width: `${Math.max(p.pct, p.count > 0 ? 3 : 0)}%`, height: "100%", background: `linear-gradient(90deg, ${p.color}, ${p.color}cc)`, borderRadius: 99, transition: "width 0.6s ease" }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Conversion summary */}
              <div style={{ background: convRate >= 15 ? "linear-gradient(135deg, #ecfdf5, #d1fae5)" : "linear-gradient(135deg, #fef9f0, #fef3c7)", borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: convRate >= 15 ? "#10b981" : "#f59e0b", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                  {convRate >= 15 ? "🚀" : convRate > 0 ? "📈" : "🌱"}
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#0f172a" }}>{convRate}% <span style={{ fontSize: 12, fontWeight: 500, color: "#64748b" }}>conversion rate</span></div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 1 }}>{wonCount} won · {leadsLost.totalDocs} lost · {activeLeads} in pipeline</div>
                </div>
              </div>
            </div>

            {/* Recent Leads */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Recent Leads</h3>
                <a href="/admin/collections/leads" style={{ fontSize: 12, color: "#6366f1", textDecoration: "none", fontWeight: 600 }}>All leads →</a>
              </div>
              {recentLeads.docs.length === 0 ? (
                <div style={{ textAlign: "center" as const, padding: "36px 20px", color: "#94a3b8" }}>
                  <div style={{ fontSize: 40, marginBottom: 10 }}>📭</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>No leads yet</div>
                  <a href="/admin/collections/leads/create" style={{ display: "inline-block", marginTop: 12, fontSize: 12, background: "#eef2ff", color: "#6366f1", padding: "7px 16px", borderRadius: 20, textDecoration: "none", fontWeight: 600 }}>Add first lead</a>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {recentLeads.docs.map((lead: any) => {
                    const name = String(lead?.name ?? "Unknown");
                    const initial = name.charAt(0).toUpperCase();
                    const sm = statusMeta[lead?.status ?? "new"] ?? { color: "#64748b", bg: "#f1f5f9", label: "—" };
                    return (
                      <a key={lead.id} href={`/admin/collections/leads/${lead.id}`} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 10, textDecoration: "none", color: "inherit", transition: "background 0.15s" }}
                         onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                         onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0 }}>{initial}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis", color: "#0f172a" }}>{name}</div>
                          <div style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{lead?.email ?? lead?.company ?? "—"}</div>
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 700, background: sm.bg, color: sm.color, borderRadius: 20, padding: "3px 9px", textTransform: "uppercase" as const, letterSpacing: 0.5, whiteSpace: "nowrap" as const }}>{sm.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* ── BOTTOM 3-COL GRID ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 20 }}>

            {/* Quick Actions */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Quick Actions</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {quickActions.map((a) => (
                  <a key={a.href} href={a.href} style={{ display: "flex", alignItems: "center", gap: 9, padding: "10px 12px", background: "#f8fafc", borderRadius: 10, textDecoration: "none", color: "#334155", fontSize: 12, fontWeight: 600, border: "1px solid #f1f5f9", transition: "all 0.15s" }}
                     onMouseEnter={(e) => { e.currentTarget.style.background = a.color + "12"; e.currentTarget.style.borderColor = a.color + "40"; }}
                     onMouseLeave={(e) => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#f1f5f9"; }}>
                    <span style={{ fontSize: 16, width: 28, height: 28, borderRadius: 7, background: a.color + "15", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{a.icon}</span>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{a.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Recent Contact Submissions */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Contact Forms</h3>
                <a href="/admin/collections/contact-submissions" style={{ fontSize: 11, color: "#6366f1", textDecoration: "none", fontWeight: 600, background: "#eef2ff", padding: "4px 10px", borderRadius: 20 }}>{contacts.totalDocs} total</a>
              </div>
              {recentContacts.docs.length === 0 ? (
                <div style={{ textAlign: "center" as const, padding: "24px 20px", color: "#94a3b8", fontSize: 13 }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>✉️</div>No submissions yet
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {recentContacts.docs.map((c: any) => (
                    <a key={c.id} href={`/admin/collections/contact-submissions/${c.id}`} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, textDecoration: "none", color: "inherit", background: "#fafafa", border: "1px solid #f1f5f9" }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #f59e0b, #fbbf24)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                        {String(c?.name ?? "?").charAt(0).toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis", color: "#0f172a" }}>{c?.name ?? "—"}</div>
                        <div style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{c?.email ?? c?.subject ?? "—"}</div>
                      </div>
                      <span style={{ fontSize: 14 }}>→</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Applications */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Applications</h3>
                <a href="/admin/collections/career-applications" style={{ fontSize: 11, color: "#8b5cf6", textDecoration: "none", fontWeight: 600, background: "#faf5ff", padding: "4px 10px", borderRadius: 20 }}>{applications.totalDocs} new</a>
              </div>
              {recentApps.docs.length === 0 ? (
                <div style={{ textAlign: "center" as const, padding: "24px 20px", color: "#94a3b8", fontSize: 13 }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>💼</div>No applications yet
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {recentApps.docs.map((a: any) => (
                    <a key={a.id} href={`/admin/collections/career-applications/${a.id}`} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, textDecoration: "none", color: "inherit", background: "#fafafa", border: "1px solid #f1f5f9" }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #8b5cf6, #a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>
                        {String(a?.applicantName ?? a?.name ?? "?").charAt(0).toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis", color: "#0f172a" }}>{a?.applicantName ?? a?.name ?? "—"}</div>
                        <div style={{ fontSize: 11, color: "#94a3b8", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{a?.position ?? a?.jobTitle ?? "Application"}</div>
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, background: "#faf5ff", color: "#7c3aed", borderRadius: 20, padding: "3px 8px" }}>NEW</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── CONTENT STATS ROW ── */}
          <div style={{ background: "#fff", borderRadius: 16, padding: "20px 24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Content & Business Overview</h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
              {contentStats.map((s) => (
                <a key={s.label} href={s.href} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 10, background: "#f8fafc", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit", transition: "all 0.15s" }}
                   onMouseEnter={(e) => { e.currentTarget.style.background = s.color + "0a"; e.currentTarget.style.borderColor = s.color + "30"; }}
                   onMouseLeave={(e) => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#f1f5f9"; }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: s.color + "15", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#334155" }}>{s.label}</span>
                </a>
              ))}
              {/* Globals quick links */}
              {([
                { href: "/admin/globals/site-settings",    label: "Site Settings",   color: "#0ea5e9" },
                { href: "/admin/globals/company-settings", label: "Company Settings", color: "#64748b" },
                { href: "/admin/globals/stats-numbers",    label: "Stats / Numbers",  color: "#14b8a6" },
              ]).map((g) => (
                <a key={g.href} href={g.href} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 10, background: "#f8fafc", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}
                   onMouseEnter={(e) => { e.currentTarget.style.background = g.color + "0a"; e.currentTarget.style.borderColor = g.color + "30"; }}
                   onMouseLeave={(e) => { e.currentTarget.style.background = "#f8fafc"; e.currentTarget.style.borderColor = "#f1f5f9"; }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: g.color + "15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚙️</div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#334155" }}>{g.label}</span>
                </a>
              ))}
            </div>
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
