import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center bg-mesh-teal overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Glow orbs — logo accent colours */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-teal-500/15 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-yellow/8 blur-3xl" aria-hidden="true" />
      <div className="absolute top-2/3 left-2/3 w-64 h-64 rounded-full bg-brand-green/8 blur-3xl" aria-hidden="true" />

      <div className="container relative z-10 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300 text-sm font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" aria-hidden="true" />
            UAE-Based Technology Partner
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="text-display font-bold text-white leading-tight mb-6"
          >
            We Build Technology That{" "}
            <span className="bg-gradient-to-r from-teal-300 to-teal-400 bg-clip-text text-transparent">
              Moves Businesses Forward
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Software development, digital transformation and IT solutions for ambitious businesses in the UAE and beyond.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="xl" variant="default" className="shadow-teal-glow">
              <Link href="/request-a-quote">
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline-white">
              <Link href="/portfolio">
                View Our Work
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Trust signals */}
          <div className="mt-16 pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-white/50 text-sm">
            {[
              "Software Development",
              "Mobile & Web Apps",
              "IT Infrastructure",
              "Digital Marketing",
              "HR Consultancy",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-teal-400" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
