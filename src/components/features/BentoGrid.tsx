"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    title: "Patient Management",
    description: "Complete digital health records with AI-powered insights and seamless care coordination.",
    icon: "♡",
    color: "#FF8E8E",
    gradient: "linear-gradient(135deg, rgba(255,142,142,0.08), rgba(255,142,142,0.02))",
    span: "col-span-1 md:col-span-2",
    visual: "patients",
  },
  {
    title: "AI Diagnosis",
    description: "Neural network-powered diagnostics with 99.2% accuracy across 1400+ conditions.",
    icon: "✦",
    color: "#D8F200",
    gradient: "linear-gradient(135deg, rgba(216,242,0,0.1), rgba(216,242,0,0.02))",
    span: "col-span-1",
    visual: "ai",
  },
  {
    title: "Appointments",
    description: "Intelligent scheduling with conflict resolution and patient preferences.",
    icon: "◎",
    color: "#A7D8FF",
    gradient: "linear-gradient(135deg, rgba(167,216,255,0.1), rgba(167,216,255,0.02))",
    span: "col-span-1",
    visual: "calendar",
  },
  {
    title: "Telemedicine",
    description: "HD video consultations with real-time vitals monitoring and screen sharing.",
    icon: "◈",
    color: "#7AE582",
    gradient: "linear-gradient(135deg, rgba(122,229,130,0.08), rgba(122,229,130,0.02))",
    span: "col-span-1 md:col-span-2",
    visual: "video",
  },
  {
    title: "Medical Reports",
    description: "Beautiful automated reports with charts, imaging, and AI summaries.",
    icon: "⊞",
    color: "#FFD97A",
    gradient: "linear-gradient(135deg, rgba(255,217,122,0.1), rgba(255,217,122,0.02))",
    span: "col-span-1",
    visual: "reports",
  },
  {
    title: "Laboratory",
    description: "Real-time lab tracking with automated result interpretation and alerts.",
    icon: "◇",
    color: "#A7D8FF",
    gradient: "linear-gradient(135deg, rgba(167,216,255,0.08), rgba(167,216,255,0.02))",
    span: "col-span-1",
    visual: "lab",
  },
  {
    title: "Emergency",
    description: "Instant triage with GPS ambulance tracking and trauma team activation.",
    icon: "⚡",
    color: "#FF8E8E",
    gradient: "linear-gradient(135deg, rgba(255,142,142,0.08), rgba(255,142,142,0.02))",
    span: "col-span-1",
    visual: "emergency",
  },
  {
    title: "Insurance",
    description: "Automated claim processing with real-time eligibility verification.",
    icon: "◆",
    color: "#D8F200",
    gradient: "linear-gradient(135deg, rgba(216,242,0,0.08), rgba(216,242,0,0.02))",
    span: "col-span-1",
    visual: "insurance",
  },
  {
    title: "Billing",
    description: "Transparent billing with payment plans and automated coding.",
    icon: "⬡",
    color: "#7AE582",
    gradient: "linear-gradient(135deg, rgba(122,229,130,0.08), rgba(122,229,130,0.02))",
    span: "col-span-1",
    visual: "billing",
  },
  {
    title: "Analytics",
    description: "Real-time hospital intelligence with predictive modeling and trend analysis.",
    icon: "◎",
    color: "#FFD97A",
    gradient: "linear-gradient(135deg, rgba(255,217,122,0.08), rgba(255,217,122,0.02))",
    span: "col-span-1 md:col-span-2",
    visual: "analytics",
  },
];

/* ─── Mini Visualizations ─── */
function FeatureVisual({ type, color }: { type: string; color: string }) {
  switch (type) {
    case "patients":
      return (
        <div className="flex items-end gap-1.5 mt-4">
          {[36, 52, 44, 64, 48, 72, 56, 80, 60].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-full"
              style={{ background: `${color}30`, height: h * 0.6 }}
              initial={{ height: 0 }}
              whileInView={{ height: h * 0.6 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </div>
      );
    case "ai":
      return (
        <div className="mt-4 flex items-center justify-center">
          <div className="relative">
            <motion.div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{ background: `${color}20`, border: `1px solid ${color}30` }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-2xl">🧠</span>
            </motion.div>
            {[0, 120, 240].map((deg) => (
              <motion.div
                key={deg}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  background: color,
                  top: "50%",
                  left: "50%",
                }}
                animate={{
                  x: [0, Math.cos((deg * Math.PI) / 180) * 35],
                  y: [0, Math.sin((deg * Math.PI) / 180) * 35],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: deg / 360, ease: "easeInOut" }}
              />
            ))}
          </div>
        </div>
      );
    case "calendar":
      return (
        <div className="mt-4 grid grid-cols-7 gap-1">
          {Array.from({ length: 14 }, (_, i) => (
            <motion.div
              key={i}
              className="aspect-square rounded-lg"
              style={{
                background: i === 5 || i === 11 ? color : "rgba(0,0,0,0.04)",
                opacity: i === 5 || i === 11 ? 0.5 : 0.3,
              }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
            />
          ))}
        </div>
      );
    case "video":
      return (
        <div className="mt-4 flex items-center gap-3">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="flex-1 aspect-video rounded-xl flex items-center justify-center"
              style={{ background: "rgba(0,0,0,0.04)" }}
              whileHover={{ scale: 1.05 }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: `${color}30` }}
              >
                <div className="w-0 h-0 border-l-[6px] border-y-[4px] border-l-current border-y-transparent ml-0.5" style={{ color }} />
              </div>
            </motion.div>
          ))}
        </div>
      );
    case "analytics":
      return (
        <div className="mt-4 flex items-end gap-1">
          {[20, 35, 25, 45, 30, 55, 40, 65, 50, 75, 60, 80].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-md"
              style={{ background: i > 8 ? color : `${color}40` }}
              initial={{ height: 0 }}
              whileInView={{ height: h * 0.5 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </div>
      );
    default:
      return (
        <div className="mt-4 flex items-center gap-2">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="h-1.5 rounded-full"
              style={{
                background: i === 1 ? color : "rgba(0,0,0,0.06)",
                flex: i === 1 ? 3 : 1,
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            />
          ))}
        </div>
      );
  }
}

export default function BentoGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: "rgba(167, 216, 255, 0.12)",
              border: "1px solid rgba(167, 216, 255, 0.25)",
            }}
          >
            <span className="text-xs font-medium text-[#181818] tracking-wide">PLATFORM CAPABILITIES</span>
          </motion.div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            style={{ letterSpacing: "-0.03em" }}
          >
            Everything a Modern
            <br />
            <span className="text-gradient-vivid">Hospital Needs</span>
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">
            Ten integrated modules powering the future of patient care, from AI diagnostics to real-time analytics.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={`floating-card-premium stat-card-glow p-6 cursor-pointer group ${feature.span}`}
              style={{
                background: feature.gradient,
                borderColor: `${feature.color}15`,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: i * 0.06,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -6,
                boxShadow: `0 16px 64px ${feature.color}15`,
                borderColor: `${feature.color}25`,
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg mb-4"
                    style={{
                      background: `${feature.color}18`,
                      border: `1px solid ${feature.color}20`,
                    }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-semibold mb-1">{feature.title}</h3>
                  <p className="text-xs text-[#7A7A7A] leading-relaxed max-w-xs">
                    {feature.description}
                  </p>
                </div>
                <motion.div
                  className="w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `${feature.color}15` }}
                  whileHover={{ scale: 1.1 }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={feature.color} strokeWidth="2" strokeLinecap="round">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </motion.div>
              </div>
              <FeatureVisual type={feature.visual} color={feature.color} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
