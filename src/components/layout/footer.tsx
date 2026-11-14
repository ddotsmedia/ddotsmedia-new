import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";

export async function Footer() {
  const year = 2026; // Updated via CI/CD build
  const settings = await getSiteSettings();
  const socialLinks = [
    { label: "LinkedIn", url: settings?.social?.linkedin },
    { label: "X", url: settings?.social?.twitter },
    { label: "Instagram", url: settings?.social?.instagram },
    { label: "YouTube", url: settings?.social?.youtube },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  return (
    <footer className="bg-teal-950 text-white" role="contentinfo">
      {/* Main footer */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-dark.svg" alt="Ddotsmedia Technologies" className="h-9 w-auto" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-xs">
              Technology partner for digital transformation. UAE-based software & IT solutions.
            </p>
            {/* Contact — populated from CMS in production; placeholder shown */}
            <div className="space-y-2 text-sm text-white/50">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-teal-400" />
                <span>United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-teal-400" />
                <a href="mailto:info@ddotsmedia.com" className="hover:text-white transition-colors">
                  info@ddotsmedia.com
                </a>
              </div>
              {settings?.contact?.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <a href={`tel:${settings.contact.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors">
                    {settings.contact.phone}
                  </a>
                </div>
              )}
              {settings?.contact?.whatsapp && (
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <a href={`https://wa.me/${settings.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp
                  </a>
                </div>
              )}
              {settings?.contact?.officeEmirate && <div>Office: {settings.contact.officeEmirate}, UAE</div>}
              {settings?.company?.tradeLicenceNo && <div>Trade licence: {settings.company.tradeLicenceNo}</div>}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5">
              {siteConfig.footer.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5">
              {siteConfig.footer.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Get in Touch</h3>
            <ul className="space-y-2.5">
              {siteConfig.footer.contact.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2.5">
              {siteConfig.footer.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {year} Ddotsmedia Technologies LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="text-white/40 hover:text-white transition-colors text-xs font-medium">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
