"use client";
import { useEffect, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

export default function ProcessAndStats() {
  const stats = [
    { label: "Years in Business", value: 21, suffix: "+" },
    { label: "Happy Customers", value: 500, suffix: "+" },
    { label: "Licensed Officer", value: 128, suffix: "" },
    { label: "Jobs", value: 10000, suffix: "+" },
  ];

  const [count, setCount] = useState(stats.map(() => 0));

  // Animate numbers counting up
  useEffect(() => {
    stats.forEach((s, i) => {
      let start = 0;
      const end = s.value;
      const duration = 1500;
      const stepTime = Math.abs(Math.floor(duration / end));
      const timer = setInterval(() => {
        start += 1;
        setCount((prev) => {
          const updated = [...prev];
          updated[i] = start;
          return updated;
        });
        if (start >= end) clearInterval(timer);
      }, stepTime);
    });
  }, []);

  return (
    <section className="flex flex-col md:flex-row w-full">
      {/* LEFT: Process */}
      <div className="bg-white text-black flex-1 p-8 md:p-16 relative">
        <h2 className="text-3xl font-bold mb-8 tracking-wide">PROCESS</h2>
        <div className="absolute left-10 top-28 bottom-10 w-[2px] bg-red-600" />

        <div className="space-y-16 pl-16 relative">
          {[
            {
              num: 1,
              title: "SOURCING",
              icon: "🔍",
              items: [
                "TCI Talent Database",
                "Job Portals",
                "Newspaper",
                "Social Media",
              ],
            },
            {
              num: 2,
              title: "SELECTION",
              icon: "👤",
              items: [
                "CV Screening & Shortlisting",
                "Trade Skill Test",
                "Internal Interviews",
                "Background & Reference Checks",
                "Final Client Interviews",
              ],
            },
            {
              num: 3,
              title: "PROCESSING",
              icon: "✈️",
              items: [
                "Pre-Departure Verification",
                "Medical Examination",
                "Visa Assistance",
                "Pre-Departure Training (Language/Culture if required)",
              ],
            },
          ].map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.3 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-16 bg-red-600 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center">
                {step.num}
              </div>
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <span>{step.icon}</span> {step.title}
              </h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                {step.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* RIGHT: Stats */}
      <div className="bg-black text-white flex-1 p-10 md:p-16 grid grid-cols-2 gap-8 place-items-center">
        <h2 className="col-span-2 text-red-600 font-semibold text-lg text-center tracking-wide">
          LET’S NUMBERS TALK
        </h2>

        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-5xl font-bold text-white mb-2">
              {count[i]}
              {stat.suffix}
            </span>
            <span className="text-gray-300 text-base font-medium">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
