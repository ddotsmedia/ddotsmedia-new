"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";

// Pages with a white top section: the header is solid there so its white text stays visible.
const LIGHT_PAGES = ["/privacy-policy", "/terms-and-conditions", "/cookie-policy"];

const linkClass = "block rounded-tile px-3 py-2 text-sm font-medium text-white/80 transition-colors duration-fast ease-soft hover:bg-white/10 hover:text-white";

export interface HeaderContact {
  phone: string;
  whatsapp: string;
  email: string;
}

/** "+971509379212" -> "+971 50 937 9212" for display; links use the raw digits. */
function prettyUae(n: string) {
  const d = n.replace(/\D/g, "");
  const m = d.match(/^971(\d{2})(\d{3})(\d{4})$/);
  return m ? `+971 ${m[1]} ${m[2]} ${m[3]}` : n;
}

export function Header({ contact }: { contact: HeaderContact }) {
  const tel = contact.phone.replace(/[^\d+]/g, "");
  const wa = contact.whatsapp.replace(/\D/g, "");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const solid = scrolled || LIGHT_PAGES.includes(pathname ?? "");

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Mobile menu: Esc closes it and the page behind doesn't scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-base ease-soft",
        solid ? "border-b border-white/10 bg-ink/95 backdrop-blur-md" : "bg-transparent"
      )}
    >
      {/* Contact bar: folds away once the page is scrolled */}
      <div className={cn("overflow-hidden border-b border-white/10 bg-deep/90 text-xs transition-[max-height,opacity] duration-base ease-soft", scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-10 opacity-100")}>
        <div className="container flex h-9 items-center justify-between gap-4">
          <a href={`mailto:${contact.email}`} className="hidden min-h-8 items-center gap-1.5 text-white/60 transition-colors duration-fast hover:text-white sm:inline-flex">
            <Mail className="size-3.5" aria-hidden="true" /> {contact.email}
          </a>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            {tel && (
              <a href={`tel:${tel}`} className="inline-flex min-h-8 items-center gap-1.5 font-semibold text-white/85 transition-colors duration-fast hover:text-white" aria-label={`Call ${prettyUae(contact.phone)}`}>
                <Phone className="size-3.5 text-teal-300" aria-hidden="true" /> {prettyUae(contact.phone)}
              </a>
            )}
            {wa && (
              <a
                href={`https://wa.me/${wa}?text=${encodeURIComponent("Hello Ddotsmedia, I'd like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp/15 px-3 py-1.5 font-semibold text-[#4ade80] transition-colors duration-fast hover:bg-whatsapp/25"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      <nav className="container flex h-16 items-center justify-between md:h-18" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2" aria-label="Ddotsmedia home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex" role="list">
          {siteConfig.nav.main.map((item) => (
            <li key={item.href} className="relative">
              {item.dropdown ? (
                <div
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={cn(linkClass, "flex items-center gap-1")}
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className="size-3.5" aria-hidden="true" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full z-50 mt-1 w-56 rounded-card border border-white/10 bg-elevated py-1 shadow-2xl">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-white/75 transition-colors duration-fast ease-soft hover:bg-white/10 hover:text-white"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex lg:items-center lg:gap-3">
          <Button asChild size="default">
            <Link href={siteConfig.nav.cta.href}>{siteConfig.nav.cta.label}</Link>
          </Button>
        </div>

        <button
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-tile text-white transition-colors duration-fast hover:bg-white/10 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 -z-10 bg-ink/70 backdrop-blur-sm lg:hidden" aria-hidden="true" onClick={() => setOpen(false)} />
      )}
      {open && (
        <div className="border-t border-white/10 bg-ink/95 backdrop-blur-md lg:hidden">
          <div className="container space-y-1 py-4">
            {siteConfig.nav.main.map((item) => (
              <div key={item.href}>
                <Link href={item.href} className={cn(linkClass, "py-3 text-base")} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {item.dropdown?.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block rounded-tile px-3 py-3 pl-6 text-sm text-white/60 transition-colors duration-fast hover:bg-white/10 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="border-t border-white/10 pt-3">
              <Button asChild className="h-12 w-full">
                <Link href={siteConfig.nav.cta.href} onClick={() => setOpen(false)}>
                  {siteConfig.nav.cta.label}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
