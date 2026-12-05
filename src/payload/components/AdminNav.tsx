"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Wrench,
  Users2,
  Star,
  Tag,
  HelpCircle,
  Target,
  Briefcase,
  MessageSquare,
  Mail,
  UserCheck,
  Factory,
  DollarSign,
  ListChecks,
  Trophy,
  Handshake,
  Settings,
  Building2,
  BarChart3,
  Users,
  Image,
  ChevronDown,
  ChevronRight,
  Layers,
  Calculator,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────

type NavItem = {
  label: string;
  href: string;
  icon: React.ElementType;
};

type NavGroup = {
  label: string;
  color: string;          // accent color for the section header
  bgColor: string;        // subtle bg for the dot / icon badge
  icon: React.ElementType;
  items: NavItem[];
};

// ── Nav structure ──────────────────────────────────────────────────────────

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Portfolio",
    color: "#0ea5e9",
    bgColor: "rgba(14,165,233,0.12)",
    icon: FolderKanban,
    items: [
      { label: "Projects", href: "/admin/collections/projects", icon: Layers },
    ],
  },
  {
    label: "Content",
    color: "#8b5cf6",
    bgColor: "rgba(139,92,246,0.12)",
    icon: FileText,
    items: [
      { label: "Posts",           href: "/admin/collections/posts",           icon: FileText },
      { label: "Services",        href: "/admin/collections/services",        icon: Wrench },
      { label: "Team Members",    href: "/admin/collections/team-members",    icon: Users2 },
      { label: "Testimonials",    href: "/admin/collections/testimonials",    icon: Star },
      { label: "Blog Categories", href: "/admin/collections/blog-categories", icon: Tag },
      { label: "FAQ Items",       href: "/admin/collections/faq-items",       icon: HelpCircle },
    ],
  },
  {
    label: "CRM & Leads",
    color: "#f59e0b",
    bgColor: "rgba(245,158,11,0.12)",
    icon: Target,
    items: [
      { label: "Leads",                  href: "/admin/collections/leads",                   icon: Target },
      { label: "Career Applications",    href: "/admin/collections/career-applications",     icon: Briefcase },
      { label: "Contact Submissions",    href: "/admin/collections/contact-submissions",     icon: MessageSquare },
      { label: "Newsletter Subscribers", href: "/admin/collections/newsletter-subscribers",  icon: Mail },
    ],
  },
  {
    label: "Business",
    color: "#10b981",
    bgColor: "rgba(16,185,129,0.12)",
    icon: Building2,
    items: [
      { label: "Clients",       href: "/admin/collections/clients",        icon: UserCheck },
      { label: "Industries",    href: "/admin/collections/industries",     icon: Factory },
      { label: "Pricing Tiers", href: "/admin/collections/pricing-tiers", icon: DollarSign },
      { label: "Job Listings",  href: "/admin/collections/job-listings",  icon: ListChecks },
    ],
  },
  {
    label: "Marketing",
    color: "#ef4444",
    bgColor: "rgba(239,68,68,0.12)",
    icon: Trophy,
    items: [
      { label: "Awards",   href: "/admin/collections/awards",   icon: Trophy },
      { label: "Partners", href: "/admin/collections/partners", icon: Handshake },
    ],
  },
  {
    label: "Settings",
    color: "#6b7280",
    bgColor: "rgba(107,114,128,0.12)",
    icon: Settings,
    items: [
      { label: "Site Settings",    href: "/admin/globals/site-settings",    icon: Settings },
      { label: "Company Settings", href: "/admin/globals/company-settings", icon: Building2 },
      { label: "Stats & Numbers",  href: "/admin/globals/stats-numbers",    icon: BarChart3 },
      { label: "Estimator Rules",   href: "/admin/globals/estimator-rules",   icon: Calculator },
    ],
  },
  {
    label: "Admin",
    color: "#64748b",
    bgColor: "rgba(100,116,139,0.12)",
    icon: Users,
    items: [
      { label: "Users", href: "/admin/collections/users", icon: Users },
      { label: "Media", href: "/admin/collections/media", icon: Image },
    ],
  },
];

// ── Styles (all inline — no CSS file needed) ───────────────────────────────

const styles = {
  sidebar: {
    width: "240px",
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0d1f1e 0%, #0a1a19 100%)",
    borderRight: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    flexDirection: "column" as const,
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    overflowY: "auto" as const,
    scrollbarWidth: "none" as const,
  },
  brand: {
    padding: "20px 16px 16px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
  },
  brandLogo: {
    width: "32px",
    height: "32px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #17A094, #0d6b63)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  brandText: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "1px",
  },
  brandName: {
    fontSize: "13px",
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: "0.01em",
    lineHeight: 1.2,
  },
  brandSub: {
    fontSize: "10px",
    color: "rgba(255,255,255,0.4)",
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
  },
  dashboardLink: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 16px",
    margin: "10px 10px 4px",
    borderRadius: "8px",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: 600,
    color: "rgba(255,255,255,0.75)",
    transition: "all 0.15s ease",
  },
  nav: {
    padding: "4px 0 20px",
    flex: 1,
  },
  groupContainer: {
    marginBottom: "2px",
  },
  groupHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "7px 10px 7px 14px",
    cursor: "pointer",
    userSelect: "none" as const,
    borderRadius: "0",
  },
  groupHeaderLeft: {
    display: "flex",
    alignItems: "center",
    gap: "7px",
  },
  groupLabel: {
    fontSize: "10.5px",
    fontWeight: 700,
    letterSpacing: "0.07em",
    textTransform: "uppercase" as const,
  },
  groupItems: {
    padding: "1px 8px 4px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "9px",
    padding: "7px 10px",
    borderRadius: "7px",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: 450,
    color: "rgba(255,255,255,0.55)",
    transition: "all 0.15s ease",
    marginBottom: "1px",
  },
  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.05)",
    margin: "4px 14px",
  },
};

// ── Group component ────────────────────────────────────────────────────────

function NavGroupSection({
  group,
  defaultOpen = true,
}: {
  group: NavGroup;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const pathname = usePathname();
  const GroupIcon = group.icon;

  return (
    <div style={styles.groupContainer}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          ...styles.groupHeader,
          background: "transparent",
          border: "none",
          width: "100%",
        }}
        aria-expanded={open}
      >
        <div style={styles.groupHeaderLeft}>
          <span
            style={{
              width: "22px",
              height: "22px",
              borderRadius: "5px",
              background: group.bgColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <GroupIcon size={12} color={group.color} strokeWidth={2.2} />
          </span>
          <span style={{ ...styles.groupLabel, color: group.color }}>
            {group.label}
          </span>
        </div>
        {open ? (
          <ChevronDown size={12} color="rgba(255,255,255,0.3)" />
        ) : (
          <ChevronRight size={12} color="rgba(255,255,255,0.3)" />
        )}
      </button>

      {open && (
        <div style={styles.groupItems}>
          {group.items.map((item) => {
            const isActive =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  ...styles.navItem,
                  color: isActive ? "#ffffff" : "rgba(255,255,255,0.55)",
                  background: isActive
                    ? `rgba(${hexToRgb(group.color)}, 0.14)`
                    : "transparent",
                  fontWeight: isActive ? 600 : 450,
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(255,255,255,0.88)";
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "rgba(255,255,255,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "rgba(255,255,255,0.55)";
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "transparent";
                  }
                }}
              >
                <span
                  style={{
                    width: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    size={14}
                    color={isActive ? group.color : "currentColor"}
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />
                </span>
                {item.label}
                {isActive && (
                  <span
                    style={{
                      marginLeft: "auto",
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: group.color,
                      flexShrink: 0,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Helper ─────────────────────────────────────────────────────────────────

function hexToRgb(hex: string): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r},${g},${b}`;
}

// ── Root nav component ─────────────────────────────────────────────────────

export default function AdminNav() {
  const pathname = usePathname();
  const isDashboard = pathname === "/admin" || pathname === "/admin/";

  return (
    <nav style={styles.sidebar} aria-label="Admin navigation">
      {/* Brand */}
      <Link href="/admin" style={styles.brand}>
        <div style={styles.brandLogo}>
          <span style={{ color: "#fff", fontSize: "14px", fontWeight: 800 }}>D</span>
        </div>
        <div style={styles.brandText}>
          <span style={styles.brandName}>Ddotsmedia</span>
          <span style={styles.brandSub}>CMS Admin</span>
        </div>
      </Link>

      {/* Dashboard */}
      <Link
        href="/admin"
        style={{
          ...styles.dashboardLink,
          color: isDashboard ? "#ffffff" : "rgba(255,255,255,0.65)",
          background: isDashboard
            ? "rgba(23,160,148,0.18)"
            : "transparent",
        }}
        onMouseEnter={(e) => {
          if (!isDashboard) {
            (e.currentTarget as HTMLAnchorElement).style.background =
              "rgba(255,255,255,0.05)";
            (e.currentTarget as HTMLAnchorElement).style.color =
              "rgba(255,255,255,0.88)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isDashboard) {
            (e.currentTarget as HTMLAnchorElement).style.background =
              "transparent";
            (e.currentTarget as HTMLAnchorElement).style.color =
              "rgba(255,255,255,0.65)";
          }
        }}
      >
        <LayoutDashboard
          size={15}
          color={isDashboard ? "#17A094" : "currentColor"}
          strokeWidth={isDashboard ? 2.2 : 1.8}
        />
        Dashboard
      </Link>

      <div style={styles.divider} />

      {/* Groups */}
      <div style={styles.nav}>
        {NAV_GROUPS.map((group, i) => (
          <React.Fragment key={group.label}>
            <NavGroupSection
              group={group}
              defaultOpen={i < 3} // Portfolio, Content, CRM open by default
            />
            {i < NAV_GROUPS.length - 1 && (
              <div style={{ ...styles.divider, margin: "2px 14px" }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "12px 16px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            background: "rgba(23,160,148,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Users size={12} color="#17A094" />
        </div>
        <Link
          href="/admin/account"
          style={{
            fontSize: "11.5px",
            color: "rgba(255,255,255,0.4)",
            textDecoration: "none",
            lineHeight: 1.2,
          }}
        >
          My Account
        </Link>
        <span
          style={{
            marginLeft: "auto",
            fontSize: "9px",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          v3
        </span>
      </div>
    </nav>
  );
}
