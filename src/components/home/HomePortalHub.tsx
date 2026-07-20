"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const portalCenters = [
  {
    title: "World-Class Physicians",
    badge: "Clinical Faculty",
    description: "Meet our board-certified surgeons and specialists across cardiology, neurosurgery, and orthopedics.",
    icon: "👨‍⚕️",
    href: "/doctors",
    color: "#FF8E8E",
    stats: "8+ Department Leads",
  },
  {
    title: "Advanced Treatments",
    badge: "Surgical Suites",
    description: "Explore AI-guided robotic procedures with industry-leading 99.2% success and rapid recovery.",
    icon: "🔬",
    href: "/treatments",
    color: "#7AE582",
    stats: "99%+ Protocol Success",
  },
  {
    title: "Clinical Wings",
    badge: "9 Centers of Excellence",
    description: "Discover our Level-1 Trauma Emergency, ICU telemetry units, and 3T/7T MRI Diagnostic Radiology.",
    icon: "🏥",
    href: "/departments",
    color: "#A7D8FF",
    stats: "24/7 Specialized Bays",
  },
  {
    title: "Level-1 Emergency",
    badge: "Trauma Response",
    description: "Immediate critical resuscitation bays with helipad access and average 7-minute ambulance response.",
    icon: "🚨",
    href: "/emergency",
    color: "#FF8E8E",
    stats: "Immediate Triage",
  },
  {
    title: "Preventive Packages",
    badge: "Executive Checkups",
    description: "Comprehensive whole-body diagnostic panels with neural network biomarker modeling.",
    icon: "📦",
    href: "/packages",
    color: "#FFD97A",
    stats: "Tailored Panels",
  },
  {
    title: "Patient Concierge",
    badge: "Contact & Support",
    description: "Get in touch with our international patient coordinators or book priority consultations.",
    icon: "💬",
    href: "/contact",
    color: "#D8F200",
    stats: "Priority Support",
  },
];

export default function HomePortalHub() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-6 shimmer-border"
            style={{ background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(12px)" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#D8F200] glow-dot" />
            <span className="text-xs font-bold tracking-[0.15em] text-[#181818] uppercase">AURALIS HOSPITAL PORTAL HUB</span>
          </motion.div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Explore Specialized <span className="text-gradient-vivid">Centers</span>
          </h2>
          <p className="text-base sm:text-lg text-[#7A7A7A] max-w-xl mx-auto leading-relaxed">
            Select a dedicated clinical wing below to explore faculty specialists, surgical procedures, and facility metrics.
          </p>
        </motion.div>

        {/* Bento Portal Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {portalCenters.map((center, i) => (
            <Link key={center.title} href={center.href} className="block group">
              <motion.div
                className="floating-card-premium stat-card-glow h-full p-6 sm:p-8 rounded-[32px] flex flex-col justify-between relative overflow-hidden shimmer-border transition-all bg-white"
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
              >
                {/* Upper Luminous Glow */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity blur-2xl"
                  style={{ background: `radial-gradient(circle, ${center.color} 0%, transparent 70%)` }}
                />

                <div>
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md transition-transform group-hover:scale-110 duration-500"
                      style={{ background: `${center.color}18`, border: `2px solid ${center.color}35` }}
                    >
                      {center.icon}
                    </div>
                    <span
                      className="text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider"
                      style={{ background: `${center.color}20`, color: center.color === "#D8F200" ? "#8B8B00" : center.color }}
                    >
                      {center.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#181818] tracking-tight mb-2 group-hover:text-black">
                    {center.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#686868] leading-relaxed font-medium mb-6">
                    {center.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/[0.04] flex items-center justify-between relative z-10">
                  <span className="text-xs font-bold text-[#181818] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7AE582]" />
                    {center.stats}
                  </span>
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1 duration-300 shadow-2xs"
                    style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
                  >
                    →
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
