import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

// Rendered inside the (website) layout, so the site header and footer wrap this page.
export default function NotFound() {
  const links = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] bg-teal-950 text-white px-4 py-24 text-center">
      <div className="max-w-lg">
        <span className="text-[8rem] font-black leading-none text-teal-600/20 select-none" aria-hidden="true">404</span>
        <h1 className="text-3xl font-bold text-white mt-2 mb-4">Page not found</h1>
        <p className="text-white/60 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Try one of the links below.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
          <Button asChild variant="default" size="lg">
            <Link href="/"><ArrowLeft className="h-4 w-4" /> Back to Homepage</Link>
          </Button>
        </div>
        <nav aria-label="Helpful links" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          {links.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className="text-white/70 hover:text-white underline underline-offset-4">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
