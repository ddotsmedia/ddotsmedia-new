"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
          : "bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between h-16 md:h-18" aria-label="Main navigation">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl" aria-label="Ddotsmedia home">
          <span className={cn("transition-colors", scrolled ? "text-navy-900" : "text-white")}>
            Ddotsmedia
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {siteConfig.nav.main.map((item) => (
            <li key={item.href} className="relative">
              {item.dropdown ? (
                <div
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      scrolled
                        ? "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {openDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-56 rounded-xl bg-white border border-slate-200 shadow-card-hover py-1 z-50">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "block px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    scrolled
                      ? "text-slate-700 hover:text-blue-600 hover:bg-slate-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild size="default" variant={scrolled ? "default" : "outline-white"}>
            <Link href={siteConfig.nav.cta.href}>{siteConfig.nav.cta.label}</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className={cn(
            "lg:hidden p-2 rounded-lg transition-colors",
            scrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
          )}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
          <div className="container py-4 space-y-1">
            {siteConfig.nav.main.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {item.dropdown?.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block pl-6 px-3 py-2 text-sm text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="pt-3 border-t border-slate-100">
              <Button asChild className="w-full">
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
