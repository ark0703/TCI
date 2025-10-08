"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * Redesigned Hero Section for Trade Care International (TCI)
 * ---------------------------------------------------------
 * Style: modern, authoritative, clean typography, dark overlay, subtle gradient tint.
 * Tech: React + TailwindCSS
 * Background: YouTube video embed
 */

export default function HeroTCI() {
  return (
    <section className="relative flex h-[90vh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-neutral-900">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/Banner-1080.mp4" type="video/mp4" media="(min-width: 1920px)" />
          <source src="/Banner-720.mp4" type="video/mp4" media="(min-width: 1280px)" />
          <source src="/Banner-360.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Dark + brand tint overlay for better contrast */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.45)_40%,rgba(0,0,0,0.25)_100%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
          Building Success Through TCI
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          Welcome to <span className="bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">Trade Care International</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 sm:text-lg">
          Connecting skilled professionals from Bangladesh with global employers — simply and seamlessly.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#about"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-sm transition hover:shadow md:text-base"
          >
            Discover More <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 md:text-base"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Bottom fade to white */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
