import * as React from "react";
import { ArrowRight as ArrowRightIcon } from "lucide-react";

// ===========================
// Our Services — Image Variant (TCI)
// Consistent with Hero/About/Industries (neutral‑900 accents, rounded cards, Unsplash placeholders)
// ===========================

const SERVICES = [
  {
    title: "Recruitment & Talent Acquisition",
    desc: "Role‑specific sourcing from Bangladesh, rigorous screening and competency checks.",
    img: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Job Placement",
    desc: "Matching skilled professionals with verified employers across global markets.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "HR & Workforce Solutions",
    desc: "Workforce planning, training, and development for long‑term performance.",
    img: "https://images.unsplash.com/photo-1573496130407-57329f01f769?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Turnkey Solutions",
    desc: "End‑to‑end mobilization for projects with tight timelines and SLAs.",
    img: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Documentation & Legal Processing",
    desc: "Visa, medical, police clearance, biometrics and smart card — handled with care.",
    img: "https://images.unsplash.com/photo-1657100826312-087872341c6e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Support & Advisory Services",
    desc: "Transparent guidance and ongoing support throughout the hiring lifecycle.",
    img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
  },
];

const ServicesTCI = ({ items = SERVICES }) => {
  return (
    <section id="services" className="relative bg-white py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50 to-white" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">What We Offer</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">Our Services</h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <a
              key={s.title}
              href={s.href || "#enquire"}
              className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <h3 className="absolute bottom-4 left-4 text-base font-semibold text-white drop-shadow">
                  {s.title}
                </h3>
              </div>

              <div className="p-5">
                <p className="text-sm leading-6 text-neutral-700">{s.desc}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 opacity-0 transition group-hover:opacity-100">
                  Learn more <ArrowRightIcon className="h-4 w-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a href="#enquire" className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-90">
            Know More <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export { ServicesTCI };
export default ServicesTCI;
