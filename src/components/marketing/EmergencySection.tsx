"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function LiveCounter({ end, label, inView }: { end: number; label: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 2000;
    const start = performance.now();
    function step(now: number) {
      const p = Math.min((now - start) / dur, 1);
      setCount(Math.floor(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [end, inView]);
  return (
    <div className="text-center">
      <div className="text-3xl sm:text-4xl font-bold tracking-tight">{count}</div>
      <p className="text-[11px] text-[#7A7A7A] mt-1">{label}</p>
    </div>
  );
}

export default function EmergencySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="emergency" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="relative overflow-hidden shimmer-border"
          style={{
            background: "linear-gradient(135deg, rgba(255,142,142,0.06), rgba(255,142,142,0.02))",
            borderRadius: 40,
            border: "1px solid rgba(255,142,142,0.15)",
            padding: "clamp(24px, 4vw, 48px)",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Pulse Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="w-[300px] h-[300px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, #FF8E8E, transparent 70%)", animation: "pulse-ring 3s ease-out infinite" }} />
          </div>

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-[#FF8E8E]"
                    animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-xs font-semibold text-[#FF8E8E] tracking-wide">24/7 EMERGENCY SERVICES</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
                  Every Second<br /><span className="text-gradient-vivid">Counts</span>
                </h2>
                <p className="text-base text-[#7A7A7A] max-w-md leading-relaxed mb-8">
                  Our Level-1 Trauma Center operates around the clock with a dedicated emergency team, advanced life support ambulances, and helicopter evacuation capabilities.
                </p>

                {/* Emergency Contact */}
                <div className="flex flex-wrap gap-3">
                  <motion.button
                    className="px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2"
                    style={{ background: "#FF8E8E", color: "white" }}
                    whileHover={{ scale: 1.03, boxShadow: "0 8px 32px rgba(255,142,142,0.4)" }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <span>📞</span> Call Emergency: 108
                  </motion.button>
                  <motion.button
                    className="px-6 py-3 rounded-2xl text-sm font-semibold"
                    style={{ background: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,142,142,0.2)" }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    🚑 Track Ambulance
                  </motion.button>
                </div>
              </div>

              {/* Live Counters */}
              <div className="grid grid-cols-2 gap-5 w-full lg:w-auto">
                {[
                  { icon: "🚑", label: "Ambulances Active", value: 12, bg: "rgba(255,142,142,0.08)" },
                  { icon: "🏥", label: "ER Beds Available", value: 18, bg: "rgba(122,229,130,0.08)" },
                  { icon: "👨‍⚕️", label: "Doctors On Call", value: 34, bg: "rgba(167,216,255,0.08)" },
                  { icon: "⚡", label: "Avg Response (min)", value: 7, bg: "rgba(255,217,122,0.08)" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="floating-card stat-card-glow p-5 text-center"
                    style={{ borderRadius: 24, background: item.bg }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    whileHover={{ y: -4 }}
                  >
                    <span className="text-2xl mb-2 block">{item.icon}</span>
                    <LiveCounter end={item.value} label={item.label} inView={isInView} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Capabilities */}
            <div className="mt-10 pt-8 border-t border-[rgba(255,142,142,0.1)] grid grid-cols-2 sm:grid-cols-4 gap-4">
              {["Level-1 Trauma Center", "Helicopter Evacuation", "Cardiac Emergency", "Stroke Response Team", "Burns Unit", "Poison Control", "Pediatric Emergency", "Neonatal ICU"].map((cap, i) => (
                <motion.div
                  key={cap}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,142,142,0.08)" }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.05 }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FF8E8E]" />
                  <span className="text-[11px] font-medium">{cap}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
