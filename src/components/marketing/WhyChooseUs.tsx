"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const pillars = [
  {
    title: "24/7 Level-1 Trauma Care",
    desc: "Round-the-clock emergency response with dedicated trauma bays, life-support fleet, and instant specialist dispatch.",
    icon: "🚨",
    color: "#FF8E8E",
    badge: "Sub-7 Min Response",
  },
  {
    title: "AI-Powered Precision",
    desc: "Neural network diagnostic overlays analyzing imaging and blood panels to detect anomalies with 99.2% accuracy.",
    icon: "🤖",
    color: "#D8F200",
    badge: "Real-Time Intelligence",
  },
  {
    title: "Robotic Surgery",
    desc: "3D guided minimally invasive surgical systems offering faster recovery times and minimal surgical trauma.",
    icon: "🦾",
    color: "#A7D8FF",
    badge: "5,000+ Surgeries",
  },
  {
    title: "World-Class Doctors",
    desc: "Physicians trained at Harvard, Johns Hopkins, and Stanford, delivering personalized care across 50+ specialties.",
    icon: "👨‍⚕️",
    color: "#7AE582",
    badge: "Top 1% Physicians",
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-choose-us" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(167,216,255,0.12)", border: "1px solid rgba(167,216,255,0.25)" }}
          >
            <span className="text-xs font-medium tracking-wide">WHY AURALIS HEALTH</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            The Standard for Modern Medicine
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-xl mx-auto leading-relaxed">
            Four pillars of clinical excellence engineered to deliver safer treatments, faster recoveries, and compassionate care.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className="floating-card p-7 group cursor-pointer"
              style={{ borderRadius: 32 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ y: -8, boxShadow: `0 20px 60px ${p.color}15, 0 4px 16px rgba(0,0,0,0.04)` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: `${p.color}15`, border: `1px solid ${p.color}25` }}
                >
                  {p.icon}
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: `${p.color}15`, color: p.color === "#D8F200" ? "#8B8B00" : p.color }}>
                  {p.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-xs text-[#7A7A7A] leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
