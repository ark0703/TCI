import React from "react";
import { ArrowRight, Download, CheckCircle2 } from "lucide-react";

/**
 * About Us — Premium Redesign (TCI)
 * -------------------------------------------------------------
 * - Asymmetric collage (1 large + 2 small), floating stat badge
 * - Highlight bullets, metrics strip, and subtle background pattern
 * - Unsplash placeholders; swap with brand assets anytime
 */

const defaultImgs = {
  main: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
  top: "https://images.unsplash.com/photo-1573167243872-43c6433b9d40?auto=format&fit=crop&w=900&q=80",
  bottom: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80",
};

const highlights = [
  "Ethical, compliant recruitment across GCC, Far East & Africa",
  "Rigorous screening, trade testing & documentation support",
  "Domain‑specialized hiring for EPC, Healthcare, IT & more",
  "Transparent SLAs, measurable outcomes, responsive comms",
];

const metrics = [
  { k: "21+", v: "Years of Expertise" },
  { k: "100+", v: "Active Clients" },
  { k: "12+", v: "Industries Served" },
  { k: "50k+", v: "Candidates Screened" },
];

export default function AboutUsTCI({ images = defaultImgs }) {
  const img = { ...defaultImgs, ...images };

  return (
    <section id="about" className="relative overflow-hidden py-24">
      {/* subtle background dots + ribbon */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-neutral-50" />
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-red-500/5 blur-2xl" />
        <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-blue-600/5 blur-2xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Media collage */}
        <div className="relative lg:col-span-6 xl:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {/* Large main */}
            <div className="sm:col-span-2">
              <img src={img.main} alt="TCI — people at work" className="h-80 w-full rounded-3xl object-cover shadow-lg md:h-[420px]" />
            </div>
            {/* Two small */}
            <img src={img.top} alt="Partnership" className="h-44 w-full rounded-2xl object-cover shadow md:h-52" />
            <img src={img.bottom} alt="Workshop" className="h-44 w-full rounded-2xl object-cover shadow md:h-52" />
          </div>

          {/* Floating stat badge */}
          <div className="absolute left-6 top-6 rounded-2xl border border-white/20 bg-neutral-900/80 px-5 py-4 text-white backdrop-blur-md shadow-xl">
            <div className="text-4xl font-bold leading-none">21+</div>
            <div className="mt-1 text-[11px] tracking-[0.18em] text-white/80">YEARS EXPERIENCE</div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-6 xl:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-red-600">About Us</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">What We Stand For</h2>

          <p className="mt-5 text-[15px] leading-7 text-neutral-700">
            At <strong>Trade Care International (TCI)</strong>, people power performance. For over two decades we’ve
            connected skilled professionals from Bangladesh with mission‑critical roles worldwide — delivering
            reliable, compliant mobilization at scale.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-neutral-700">
            Our model blends domain specialization, rigorous vetting and transparent processes to consistently
            meet project timelines while upholding ethical recruitment.
          </p>

          {/* Highlights */}
          <ul className="mt-6 grid gap-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 rounded-2xl border border-neutral-200/80 bg-white p-3 shadow-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900" />
                <span className="text-sm text-neutral-800">{h}</span>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#services" className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
              Explore Services <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/docs/license.pdf" download className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 hover:bg-neutral-50">
              <Download className="h-4 w-4" /> Download License
            </a>
          </div>

          {/* Metrics strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.v} className="rounded-2xl border border-neutral-200 bg-white p-4 text-center shadow-sm">
                <div className="text-2xl font-semibold leading-tight">{m.k}</div>
                <div className="mt-0.5 text-xs text-neutral-600">{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
