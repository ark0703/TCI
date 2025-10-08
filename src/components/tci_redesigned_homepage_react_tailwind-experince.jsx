import React from "react";
import { ArrowRight, HardHat, Stethoscope, Cpu, Building2, Plane, FlaskConical, Plug, Banknote, Truck, Car, Ship, Shield, Utensils, Factory, Sprout } from "lucide-react";

/**
 * Industries We Cover — Redesigned (TCI)
 * ------------------------------------
 * Consistent with hero/about styling: dark accent, rounded cards, Unsplash placeholders.
 * Clean grid layout with hover transitions and global CTA.
 */

const INDUSTRIES = [
  { title: "Oil & Gas Industry", icon: <HardHat />, img: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80" },
  { title: "Medical & Healthcare", icon: <Stethoscope />, img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80" },
  { title: "Information Technology", icon: <Cpu />, img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80" },
  { title: "Engineering & Construction", icon: <Building2 />, img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80" },
  { title: "Travel & Hospitality", icon: <Plane />, img: "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80" },
  { title: "Mining & Chemical", icon: <FlaskConical />, img: "https://images.unsplash.com/photo-1662251773377-104e93441427?auto=format&fit=crop&w=1200&q=80" },
  { title: "Power & Electronics", icon: <Plug />, img: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80" },
  { title: "Finance & Insurance", icon: <Banknote />, img: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=1200&q=80" },
  { title: "Logistics & Distribution", icon: <Truck />, img: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=1200&q=80" },
  { title: "Automotive", icon: <Car />, img: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80" },
  { title: "Ports & Shipping", icon: <Ship />, img: "https://images.unsplash.com/photo-1527314392553-2c7bded21b23?auto=format&fit=crop&w=1200&q=80" },
  { title: "Fire & Safety", icon: <Shield />, img: "https://images.unsplash.com/photo-1690973692388-239878450c7b?auto=format&fit=crop&w=1200&q=80" },
  { title: "Catering & Hospitality", icon: <Utensils />, img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=80" },
  { title: "Industrial Manufacturing", icon: <Factory />, img: "https://images.unsplash.com/photo-1518186233392-c232efbf2373?auto=format&fit=crop&w=1200&q=80" },
  { title: "Agriculture", icon: <Sprout />, img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80" },
];

export default function IndustriesTCI() {
  return (
    <section id="industries" className="relative bg-white py-24">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50 to-white" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            When You Need Experience, We Have It Covered.
          </h2>
          <p className="mt-3 text-neutral-700">
            Specialized recruitment expertise across diverse, mission-critical industries.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md"
            >
              {/* Icon and title */}
              <div className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 text-white transition group-hover:bg-neutral-800">
                  {item.icon}
                </div>
                <h3 className="text-sm font-medium text-neutral-900">{item.title}</h3>
              </div>

              {/* Image */}
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-70 transition group-hover:opacity-60" />
              </div>

              {/* Hover indicator */}
              <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-neutral-900 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition">
                Explore
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            Know More <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
