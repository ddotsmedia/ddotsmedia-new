import { cn } from "@/lib/utils";

type LogoProps = { tone?: "dark" | "light"; size?: "md" | "lg"; className?: string };

/** Brand lockup: SVG mark + live-text wordmark (renders in the site font at any size). */
export function Logo({ tone = "dark", size = "md", className }: LogoProps) {
  const lg = size === "lg";
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-mark.svg"
        alt=""
        aria-hidden="true"
        width={lg ? 44 : 38}
        height={lg ? 44 : 38}
        className="shrink-0 transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
      />
      {/* Brand name is "Ddotsmedia"; the wordmark is uppercased with CSS only (docs/brand-voice.md). */}
      <span className={cn("font-sans uppercase leading-none tracking-tight", lg ? "text-[22px]" : "text-[19px]")}>
        <span className={cn("font-extrabold", tone === "dark" ? "text-white" : "text-ink")}>Ddots</span>
        <span className={cn("font-bold", tone === "dark" ? "text-teal-400" : "text-teal-600")}>media</span>
      </span>
    </span>
  );
}
