"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const packages = [
  {
    name: "Essential Health",
    price: 2999,
    period: "year",
    description: "Comprehensive basic health screening for preventive care.",
    features: ["Complete Blood Count", "Lipid Profile", "Blood Sugar", "Thyroid Panel", "Liver Function", "Kidney Function", "Chest X-Ray", "ECG", "Doctor Consultation"],
    color: "#A7D8FF",
    popular: false,
  },
  {
    name: "Premium Wellness",
    price: 7999,
    period: "year",
    description: "Advanced diagnostics with AI-powered health risk assessment.",
    features: ["Everything in Essential", "Full Body MRI Screening", "Cardiac Stress Test", "Bone Density Scan", "Cancer Markers", "Vitamin & Mineral Panel", "AI Health Risk Report", "Specialist Consultation", "Diet Plan", "3-Month Follow-up"],
    color: "#D8F200",
    popular: true,
  },
  {
    name: "Executive Elite",
    price: 14999,
    period: "year",
    description: "The most comprehensive health evaluation with concierge care.",
    features: ["Everything in Premium", "PET-CT Scan", "Genetic Risk Screening", "Cardiac CT Angiography", "Sleep Study", "Mental Health Assessment", "Executive Fitness Plan", "Personal Health Concierge", "Quarterly Reviews", "Family Priority Access", "Global Second Opinion"],
    color: "#7AE582",
    popular: false,
  },
];

export default function HealthPackages() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="packages" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(216,242,0,0.12)", border: "1px solid rgba(216,242,0,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">HEALTH PACKAGES</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>Invest in Your Health</h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">Comprehensive health screening packages designed for proactive wellness at every stage of life.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              className="floating-card relative overflow-hidden"
              style={{
                borderRadius: 32,
                border: pkg.popular ? `2px solid ${pkg.color}40` : undefined,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 py-1.5 text-center text-[10px] font-bold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}>
                  MOST POPULAR
                </div>
              )}
              <div className="p-7" style={{ paddingTop: pkg.popular ? 36 : 28 }}>
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg mb-4" style={{ background: `${pkg.color}15` }}>
                  {i === 0 ? "🩺" : i === 1 ? "✦" : "👑"}
                </div>
                <h3 className="text-base font-bold mb-1">{pkg.name}</h3>
                <p className="text-xs text-[#7A7A7A] mb-4">{pkg.description}</p>
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-3xl font-bold">₹{pkg.price.toLocaleString()}</span>
                  <span className="text-sm text-[#7A7A7A] mb-1">/{pkg.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={pkg.color} strokeWidth="2.5" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <motion.button
                  className="w-full py-3 rounded-2xl text-sm font-semibold transition-all"
                  style={{
                    background: pkg.popular ? "linear-gradient(135deg, #D8F200, #B8D000)" : "#F5F4F1",
                    color: "#181818",
                    border: `1px solid ${pkg.popular ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.06)"}`,
                  }}
                  whileHover={{ scale: 1.02, boxShadow: pkg.popular ? "0 4px 20px rgba(216,242,0,0.3)" : undefined }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
