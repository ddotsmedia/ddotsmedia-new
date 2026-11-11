/* eslint-disable */
import { getPayload } from "payload";
import configPromise from "@payload-config";

const zero = { totalDocs: 0, docs: [] as any[] };
async function sf(payload: any, args: any) {
  try { return await payload.find(args); } catch { return zero; }
}

export default async function AdminDashboard() {
  try {
    const payload = await getPayload({ config: configPromise });

    const leadsAll       = await sf(payload, { collection: "leads", limit: 0 });
    const leadsNew       = await sf(payload, { collection: "leads", where: { status: { equals: "new" } }, limit: 0 });
    const leadsContacted = await sf(payload, { collection: "leads", where: { status: { equals: "contacted" } }, limit: 0 });
    const leadsQualified = await sf(payload, { collection: "leads", where: { status: { equals: "qualified" } }, limit: 0 });
    const leadsProposal  = await sf(payload, { collection: "leads", where: { status: { equals: "proposal-sent" } }, limit: 0 });
    const leadsWon       = await sf(payload, { collection: "leads", where: { status: { equals: "won" } }, limit: 0 });
    const leadsLost      = await sf(payload, { collection: "leads", where: { status: { equals: "lost" } }, limit: 0 });
    const applications   = await sf(payload, { collection: "career-applications", where: { status: { equals: "new" } }, limit: 0 });
    const testimonials   = await sf(payload, { collection: "testimonials", limit: 0 });
    const posts          = await sf(payload, { collection: "posts", limit: 0 });
    const projects       = await sf(payload, { collection: "projects", limit: 0 });
    const contacts       = await sf(payload, { collection: "contact-submissions", limit: 0 });
    const subscribers    = await sf(payload, { collection: "newsletter-subscribers", limit: 0 });
    const clients        = await sf(payload, { collection: "clients", limit: 0 });
    const jobListings    = await sf(payload, { collection: "job-listings", limit: 0 });
    const recentLeads    = await sf(payload, { collection: "leads", sort: "-createdAt", limit: 6 });

    const totalLeads = leadsAll.totalDocs;
    const wonCount = leadsWon.totalDocs;
    const convRate = totalLeads > 0 ? Math.round((wonCount / totalLeads) * 100) : 0;

    const now = new Date();
    const hour = now.getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    const dateStr = now.toLocaleDateString("en-AE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    const statusColor = (s: string) => ({ new: "#2563eb", contacted: "#7c3aed", qualified: "#0891b2", "proposal-sent": "#d97706", won: "#059669", lost: "#dc2626" } as any)[s] ?? "#6b7280";

    const pipeline = [
      { label: "New", count: leadsNew.totalDocs, color: "#2563eb" },
      { label: "Contacted", count: leadsContacted.totalDocs, color: "#7c3aed" },
      { label: "Qualified", count: leadsQualified.totalDocs, color: "#0891b2" },
      { label: "Proposal Sent", count: leadsProposal.totalDocs, color: "#d97706" },
      { label: "Won", count: leadsWon.totalDocs, color: "#059669" },
      { label: "Lost", count: leadsLost.totalDocs, color: "#dc2626" },
    ];

    const quickLinks = [
      { href: "/admin/collections/leads/create", label: "New Lead", icon: "✚", color: "#2563eb" },
      { href: "/admin/collections/projects/create", label: "Add Project", icon: "🗂", color: "#7c3aed" },
      { href: "/admin/collections/posts/create", label: "New Post", icon: "✍️", color: "#0891b2" },
      { href: "/admin/collections/services", label: "Services", icon: "⚙️", color: "#059669" },
      { href: "/admin/collections/testimonials", label: "Testimonials", icon: "⭐", color: "#d97706" },
      { href: "/admin/collections/job-listings/create", label: "Post Job", icon: "💼", color: "#dc2626" },
      { href: "/admin/globals/company-settings", label: "Company Info", icon: "🏢", color: "#6b7280" },
      { href: "/admin/globals/stats-numbers", label: "Stats", icon: "📊", color: "#9333ea" },
    ];

    return (
      <>
      <style dangerouslySetInnerHTML={{__html: `
        /* ── Collections grid: compact & rich ── */
        .widget-wrapper { border-top: 2px solid #f1f5f9; padding-top: 4px; }
        .collections { padding: 20px 24px 56px !important; max-width: 1280px !important; margin: 0 auto !important; display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
        .collections::before { content: "Collections & Globals"; display: block; grid-column: 1/-1; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase; color: #64748b; padding-bottom: 8px; border-bottom: 2px solid #e5e7eb; margin-bottom: 4px; }
        .collections__wrap {
          background: #fff !important;
          border: 1px solid #e2e8f0 !important;
          border-radius: 12px !important;
          padding: 14px 16px 14px !important;
          margin-bottom: 0 !important;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05) !important;
          border-left-width: 3px !important;
        }
        .collections__wrap:nth-child(1) { border-left-color: #6366f1 !important; }
        .collections__wrap:nth-child(2) { border-left-color: #0891b2 !important; }
        .collections__wrap:nth-child(3) { border-left-color: #dc2626 !important; }
        .collections__wrap:nth-child(4) { border-left-color: #7c3aed !important; }
        .collections__wrap:nth-child(5) { border-left-color: #059669 !important; }
        .collections__wrap:nth-child(6) { border-left-color: #d97706 !important; }
        .collections__wrap:nth-child(7) { border-left-color: #2563eb !important; }
        .collections__wrap:nth-child(8) { border-left-color: #9333ea !important; }
        .collections__wrap:nth-child(9) { border-left-color: #0f172a !important; }
        .collections__wrap:nth-child(10) { border-left-color: #be123c !important; }
        .collections__label {
          font-size: 10px !important;
          font-weight: 800 !important;
          text-transform: uppercase !important;
          letter-spacing: 1.5px !important;
          color: #64748b !important;
          background: transparent !important;
          border-radius: 0 !important;
          padding: 0 0 8px !important;
          display: block !important;
          margin-bottom: 8px !important;
          border-bottom: 1px solid #f1f5f9 !important;
        }
        .collections__group { display: contents !important; }
        .collections__group ul {
          display: flex !important;
          flex-wrap: wrap !important;
          gap: 6px !important;
          list-style: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }
        .collections__group li { margin: 0 !important; }
        .card {
          background: #f8fafc !important;
          border: 1px solid #e5e7eb !important;
          border-radius: 7px !important;
          padding: 7px 10px !important;
          min-height: unset !important;
          height: auto !important;
          display: inline-flex !important;
          flex-direction: row !important;
          align-items: center !important;
          gap: 6px !important;
          transition: all 0.15s !important;
          cursor: pointer !important;
        }
        .card:hover {
          background: #eff6ff !important;
          border-color: #93c5fd !important;
          box-shadow: 0 2px 4px rgba(37,99,235,0.1) !important;
        }
        .card__title {
          font-size: 12px !important;
          font-weight: 600 !important;
          color: #374151 !important;
          margin: 0 !important;
          white-space: nowrap !important;
        }
        .card__actions {
          display: flex !important;
          gap: 2px !important;
        }
        .card__actions .btn {
          width: 18px !important;
          height: 18px !important;
          border-radius: 4px !important;
          border: 1px solid #e2e8f0 !important;
          background: #fff !important;
          color: #9ca3af !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          transition: all 0.12s !important;
          font-size: 10px !important;
        }
        .card__actions .btn:hover {
          background: #2563eb !important;
          border-color: #2563eb !important;
          color: #fff !important;
        }
        .card__actions svg { width: 8px !important; height: 8px !important; }
      `}} />
      <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", maxWidth: 1280, margin: "0 auto", padding: "0 0 48px", color: "#111827" }}>

        {/* Hero */}
        <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #164e63 100%)", borderRadius: "0 0 20px 20px", padding: "36px 40px", marginBottom: 32, position: "relative" as const, overflow: "hidden" }}>
          <div style={{ position: "absolute" as const, top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
          <div style={{ position: "relative" as const }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap" as const, gap: 20 }}>
              <div>
                <p style={{ fontSize: 14, color: "#94a3b8", margin: "0 0 4px", fontWeight: 500 }}>{greeting} 👋 &nbsp;·&nbsp; {dateStr}</p>
                <h1 style={{ fontSize: 28, fontWeight: 800, color: "#fff", margin: "0 0 6px", letterSpacing: -0.5 }}>Ddotsmedia CMS</h1>
                <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>All systems operational</p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" as const }}>
                {([
                  { label: "Total Leads", value: totalLeads, color: "#38bdf8" },
                  { label: "Won", value: wonCount, color: "#34d399" },
                  { label: "Conversion", value: `${convRate}%`, color: "#a78bfa" },
                  { label: "Subscribers", value: subscribers.totalDocs, color: "#fb923c" },
                ] as const).map((s) => (
                  <div key={s.label} style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 20px", textAlign: "center" as const, minWidth: 90 }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: "0 24px" }}>
          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 16, marginBottom: 28 }}>
            {([
              { label: "New Leads", value: leadsNew.totalDocs, sub: "Unactioned", color: "#2563eb", icon: "📥" },
              { label: "Won Deals", value: wonCount, sub: "Total closed", color: "#059669", icon: "🏆" },
              { label: "Lost", value: leadsLost.totalDocs, sub: "", color: "#dc2626", icon: "❌" },
              { label: "Job Applications", value: applications.totalDocs, sub: "Needs review", color: "#7c3aed", icon: "💼" },
              { label: "Testimonials", value: testimonials.totalDocs, sub: "Total", color: "#d97706", icon: "⭐" },
              { label: "Blog Posts", value: posts.totalDocs, sub: "Total", color: "#0891b2", icon: "📝" },
              { label: "Projects", value: projects.totalDocs, sub: "In portfolio", color: "#9333ea", icon: "🗂" },
              { label: "Clients", value: clients.totalDocs, sub: "Total", color: "#059669", icon: "🤝" },
            ] as const).map((c) => (
              <div key={c.label} style={{ background: "#fff", borderRadius: 12, padding: "20px 22px", display: "flex", flexDirection: "column", gap: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.07)", borderLeft: `4px solid ${c.color}` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#6b7280" }}>{c.label}</span>
                  <span style={{ fontSize: 20 }}>{c.icon}</span>
                </div>
                <span style={{ fontSize: 28, fontWeight: 700, color: "#111827", lineHeight: 1 }}>{c.value}</span>
                {c.sub && <span style={{ fontSize: 12, color: "#9ca3af" }}>{c.sub}</span>}
              </div>
            ))}
          </div>

          {/* Alerts */}
          {(leadsNew.totalDocs > 0 || contacts.totalDocs > 0 || applications.totalDocs > 0) && (
            <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" as const }}>
              {leadsNew.totalDocs > 0 && (
                <a href="/admin/collections/leads" style={{ flex: 1, minWidth: 220, display: "flex", alignItems: "center", gap: 12, background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "14px 18px", textDecoration: "none", color: "#1d4ed8", fontWeight: 600, fontSize: 14 }}>
                  <span>🔔</span><span>{leadsNew.totalDocs} new lead{leadsNew.totalDocs !== 1 ? "s" : ""} waiting</span><span style={{ marginLeft: "auto" }}>→</span>
                </a>
              )}
              {contacts.totalDocs > 0 && (
                <a href="/admin/collections/contact-submissions" style={{ flex: 1, minWidth: 220, display: "flex", alignItems: "center", gap: 12, background: "#fefce8", border: "1px solid #fde68a", borderRadius: 10, padding: "14px 18px", textDecoration: "none", color: "#92400e", fontWeight: 600, fontSize: 14 }}>
                  <span>✉️</span><span>{contacts.totalDocs} unread contact{contacts.totalDocs !== 1 ? "s" : ""}</span><span style={{ marginLeft: "auto" }}>→</span>
                </a>
              )}
              {applications.totalDocs > 0 && (
                <a href="/admin/collections/career-applications" style={{ flex: 1, minWidth: 220, display: "flex", alignItems: "center", gap: 12, background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: 10, padding: "14px 18px", textDecoration: "none", color: "#6b21a8", fontWeight: 600, fontSize: 14 }}>
                  <span>👤</span><span>{applications.totalDocs} new application{applications.totalDocs !== 1 ? "s" : ""}</span><span style={{ marginLeft: "auto" }}>→</span>
                </a>
              )}
            </div>
          )}

          {/* Main Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
            {/* Pipeline */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Sales Pipeline</h3>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: "#9ca3af" }}>{totalLeads} total leads</p>
                </div>
                <a href="/admin/collections/leads" style={{ fontSize: 12, color: "#2563eb", textDecoration: "none" }}>View all →</a>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {pipeline.map((p) => {
                  const pct = totalLeads > 0 ? Math.round((p.count / totalLeads) * 100) : 0;
                  return (
                    <div key={p.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>{p.label}</span>
                        <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 600 }}>{p.count}</span>
                      </div>
                      <div style={{ background: "#f3f4f6", borderRadius: 99, height: 6, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: p.color, borderRadius: 99 }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: 20, padding: "14px 16px", background: convRate >= 20 ? "#f0fdf4" : "#fef2f2", borderRadius: 10, display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 22 }}>{convRate >= 20 ? "🚀" : "🌱"}</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>{convRate}% conversion</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>{wonCount} won / {totalLeads} leads</div>
                </div>
              </div>
            </div>

            {/* Recent Leads */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Recent Leads</h3>
                <a href="/admin/collections/leads" style={{ fontSize: 12, color: "#2563eb", textDecoration: "none" }}>View all →</a>
              </div>
              {recentLeads.docs.length === 0 ? (
                <div style={{ textAlign: "center" as const, padding: "40px 20px", color: "#9ca3af", fontSize: 14 }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>📭</div>No leads yet
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {recentLeads.docs.map((lead: any) => {
                    const name = String(lead?.name ?? "?");
                    const initial = name.charAt(0).toUpperCase();
                    const sc = statusColor(lead?.status ?? "new");
                    return (
                      <a key={lead.id} href={`/admin/collections/leads/${lead.id}`} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, textDecoration: "none", color: "inherit" }}>
                        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#e0e7ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#4338ca", flexShrink: 0 }}>{initial}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
                          <div style={{ fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{lead?.email ?? ""}</div>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, background: sc + "18", color: sc, borderRadius: 99, padding: "2px 9px", textTransform: "uppercase" as const }}>{lead?.status ?? "new"}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {/* Quick Actions */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Quick Actions</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {quickLinks.map((link) => (
                  <a key={link.href} href={link.href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", background: "#f8fafc", borderRadius: 10, textDecoration: "none", color: "#374151", fontSize: 13, fontWeight: 500, border: "1px solid #e5e7eb" }}>
                    <span style={{ fontSize: 16, background: link.color + "15", borderRadius: 6, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{link.icon}</span>
                    <span style={{ whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Business Snapshot */}
            <div style={{ background: "#fff", borderRadius: 14, padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700 }}>Business Snapshot</h3>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {([
                  { label: "Portfolio Projects", value: projects.totalDocs, href: "/admin/collections/projects", color: "#7c3aed" },
                  { label: "Published Posts", value: posts.totalDocs, href: "/admin/collections/posts", color: "#0891b2" },
                  { label: "Open Job Listings", value: jobListings.totalDocs, href: "/admin/collections/job-listings", color: "#059669" },
                  { label: "Subscribers", value: subscribers.totalDocs, href: "/admin/collections/newsletter-subscribers", color: "#d97706" },
                  { label: "Total Clients", value: clients.totalDocs, href: "/admin/collections/clients", color: "#2563eb" },
                  { label: "Contacts", value: contacts.totalDocs, href: "/admin/collections/contact-submissions", color: "#dc2626" },
                ] as const).map((row, i, arr) => (
                  <a key={row.label} href={row.href} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 0", borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none", textDecoration: "none", color: "inherit" }}>
                    <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>{row.label}</span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: row.color }}>{row.value}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </>
    );
  } catch (err: any) {
    return (
      <div style={{ background: "#fef2f2", border: "2px solid #dc2626", borderRadius: 12, padding: 24, margin: "0 0 24px", color: "#dc2626", fontFamily: "monospace", fontSize: 13 }}>
        <strong>Dashboard Error:</strong> {String(err?.message ?? err)}
      </div>
    );
  }
}
