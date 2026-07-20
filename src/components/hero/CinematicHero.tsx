"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

export default function CinematicHero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-20">
        <div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle, #D8F200 0%, rgba(167,216,255,0.4) 50%, transparent 70%)" }} />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Main Header Content */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              background: "rgba(216, 242, 0, 0.12)",
              border: "1px solid rgba(216, 242, 0, 0.3)",
            }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-[#D8F200] animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-[#181818]">
              NEXT-GEN HOSPITAL OPERATING SYSTEM
            </span>
          </motion.div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.08]"
            style={{ letterSpacing: "-0.04em" }}
          >
            The Future of Healthcare,
            <br />
            <span className="text-gradient">Engineered for Life.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-[#7A7A7A] max-w-2xl mx-auto leading-relaxed mb-8">
            Auralis Health unites world-class medical specialists, AI-powered diagnostic precision, and luxury patient care into one seamless hospital ecosystem.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.a
              href="#booking"
              className="px-8 py-4 rounded-2xl text-sm font-bold flex items-center gap-2"
              style={{
                background: "linear-gradient(135deg, #D8F200, #B8D000)",
                color: "#181818",
                boxShadow: "0 8px 32px rgba(216,242,0,0.3)",
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 12px 40px rgba(216,242,0,0.4)" }}
              whileTap={{ scale: 0.96 }}
            >
              <span>📅</span> Book an Appointment
            </motion.a>

            <Link href="/patient">
              <motion.div
                className="px-8 py-4 rounded-2xl text-sm font-semibold flex items-center gap-2"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(0,0,0,0.08)",
                  backdropFilter: "blur(12px)",
                }}
                whileHover={{ scale: 1.04, background: "#FFFFFF" }}
                whileTap={{ scale: 0.96 }}
              >
                <span>🔑</span> Access Portals →
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {[
            { label: "Patient Satisfaction", value: "99.8%", color: "#7AE582" },
            { label: "Expert Physicians", value: "500+", color: "#A7D8FF" },
            { label: "Emergency Response", value: "< 7 min", color: "#FF8E8E" },
            { label: "Specialized Depts", value: "50+", color: "#D8F200" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="floating-card p-5 text-center"
              style={{ borderRadius: 24 }}
              whileHover={{ y: -4 }}
            >
              <div className="text-2xl sm:text-3xl font-bold tracking-tight mb-1" style={{ color: "#181818" }}>
                {stat.value}
              </div>
              <p className="text-[11px] text-[#7A7A7A] font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ═══ ELEGANT PRODUCT SHOWCASE MOCKUP (FRAME ONLY - NOT INTERACTIVE DASHBOARD) ═══ */}
        <motion.div
          className="relative max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {/* Glass Tablet Frame Mockup */}
          <div
            className="floating-card p-3 relative overflow-hidden"
            style={{
              borderRadius: 36,
              background: "linear-gradient(135deg, rgba(255,255,255,0.9), rgba(245,244,241,0.6))",
              border: "1px solid rgba(0,0,0,0.08)",
              boxShadow: "0 32px 96px rgba(0,0,0,0.1), 0 12px 32px rgba(0,0,0,0.04)",
            }}
          >
            {/* Tablet Bezel Bar */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-[rgba(0,0,0,0.06)] bg-[rgba(250,250,248,0.8)] rounded-t-3xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF8E8E]" />
                <div className="w-3 h-3 rounded-full bg-[#FFD97A]" />
                <div className="w-3 h-3 rounded-full bg-[#7AE582]" />
              </div>
              <span className="text-[10px] font-mono font-medium text-[#ABABAB]">Auralis OS v4.2 Preview</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(216,242,0,0.2)] text-[#8B8B00] font-semibold">
                Product Mockup
              </span>
            </div>

            {/* Mockup Preview Visual */}
            <div className="p-8 bg-[#FAFAF8] rounded-b-3xl relative overflow-hidden min-h-[380px] flex flex-col justify-between">
              {/* Mockup Grid Lines Visual */}
              <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-md">
                  <span className="text-[10px] px-3 py-1 rounded-full bg-[rgba(167,216,255,0.15)] text-[#5BA3D9] font-bold uppercase tracking-wider mb-3 inline-block">
                    Unified Healthcare Ecosystem
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight mb-3">
                    One Platform. Four Specialized Experiences.
                  </h3>
                  <p className="text-xs text-[#7A7A7A] leading-relaxed mb-6">
                    Auralis Health seamlessly bridges patient care, physician workflows, and executive operations into role-tailored digital spaces.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <Link href="/patient">
                      <span className="text-xs px-3.5 py-2 rounded-xl font-bold bg-[#FFFFFF] border border-[rgba(0,0,0,0.08)] hover:border-[#D8F200] transition-colors inline-block">
                        👩 Patient Portal →
                      </span>
                    </Link>
                    <Link href="/doctor">
                      <span className="text-xs px-3.5 py-2 rounded-xl font-bold bg-[#FFFFFF] border border-[rgba(0,0,0,0.08)] hover:border-[#FF8E8E] transition-colors inline-block">
                        👨‍⚕️ Doctor Console →
                      </span>
                    </Link>
                    <Link href="/admin">
                      <span className="text-xs px-3.5 py-2 rounded-xl font-bold bg-[#FFFFFF] border border-[rgba(0,0,0,0.08)] hover:border-[#7AE582] transition-colors inline-block">
                        🏛️ Admin Command →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Floating Mockup Cards */}
                <div className="relative w-full md:w-80 h-56">
                  {/* Card 1 */}
                  <motion.div
                    className="absolute top-0 right-0 w-64 p-4 rounded-2xl bg-white shadow-xl border border-[rgba(0,0,0,0.06)]"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-xl bg-[rgba(216,242,0,0.2)] flex items-center justify-center text-sm">✦</div>
                      <div>
                        <p className="text-xs font-bold">AI Diagnostic Assistant</p>
                        <p className="text-[9px] text-[#7A7A7A]">99.2% Diagnostic Accuracy</p>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#F5F4F1] overflow-hidden">
                      <div className="h-full bg-[#D8F200] w-[94%]" />
                    </div>
                  </motion.div>

                  {/* Card 2 */}
                  <motion.div
                    className="absolute bottom-0 left-0 w-64 p-4 rounded-2xl bg-white shadow-xl border border-[rgba(0,0,0,0.06)]"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold">Live Vitals Telemetry</span>
                      <span className="w-2 h-2 rounded-full bg-[#7AE582] animate-pulse" />
                    </div>
                    <p className="text-lg font-bold text-[#181818]">118/76 <span className="text-xs font-normal text-[#7A7A7A]">mmHg</span></p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
