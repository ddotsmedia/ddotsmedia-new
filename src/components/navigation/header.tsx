"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const linkClass = "block rounded-tile px-3 py-2 text-sm font-medium text-white/80 transition-colors duration-fast ease-soft hover:bg-white/10 hover:text-white";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-base ease-soft",
        scrolled ? "border-b border-white/10 bg-ink/80 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <nav className="container flex h-16 items-center justify-between md:h-18" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2" aria-label="Ddotsmedia home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-dark.svg" alt="Ddotsmedia Technologies" className="h-10 w-auto" />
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
          className="rounded-tile p-2 text-white transition-colors duration-fast hover:bg-white/10 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink/95 backdrop-blur-md lg:hidden">
          <div className="container space-y-1 py-4">
            {siteConfig.nav.main.map((item) => (
              <div key={item.href}>
                <Link href={item.href} className={linkClass} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
                {item.dropdown?.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block rounded-tile px-3 py-2 pl-6 text-sm text-white/60 transition-colors duration-fast hover:bg-white/10 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="border-t border-white/10 pt-3">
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
