"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function AnimCounter({ end, duration = 2000, suffix = "", prefix = "", decimals = 0, inView }: { end: number; duration?: number; suffix?: string; prefix?: string; decimals?: number; inView: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((end * eased).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [end, duration, inView, decimals]);
  return <>{prefix}{count}{suffix}</>;
}

function AreaChart({ data, color, height = 100, label }: { data: number[]; color: string; height?: number; label: string }) {
  const max = Math.max(...data) * 1.1;
  const min = Math.min(...data) * 0.9;
  const range = max - min || 1;
  const w = 300;

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = height - ((v - min) / range) * (height - 16) - 8;
    return { x, y };
  });

  const pathD = points.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = points[i - 1];
    const cpx1 = prev.x + (p.x - prev.x) / 3;
    const cpx2 = prev.x + (2 * (p.x - prev.x)) / 3;
    return `${acc} C ${cpx1} ${prev.y}, ${cpx2} ${p.y}, ${p.x} ${p.y}`;
  }, "");

  const areaD = `${pathD} L ${w} ${height} L 0 ${height} Z`;

  return (
    <div className="relative">
      <p className="text-[10px] text-[#7A7A7A] font-medium mb-2">{label}</p>
      <svg width="100%" height={height} viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`area-${label.replace(/\s/g, "")}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={areaD}
          fill={`url(#area-${label.replace(/\s/g, "")})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
        <motion.path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Last point dot */}
        <circle cx={points[points.length - 1]?.x} cy={points[points.length - 1]?.y} r="4" fill={color} />
        <circle cx={points[points.length - 1]?.x} cy={points[points.length - 1]?.y} r="8" fill={color} opacity="0.2">
          <animate attributeName="r" values="8;16;8" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0;0.2" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

const heartRateHourly = [72, 75, 80, 78, 85, 82, 88, 91, 87, 89, 86, 83, 89, 85, 82, 80, 78, 75, 77, 80, 82, 84, 81, 79];
const temperatureData = [36.5, 36.8, 37, 36.9, 37.1, 36.8, 37, 36.7, 36.9, 37, 36.8, 36.6, 36.7, 36.8, 37, 36.9, 36.8, 37.1, 36.9, 36.7, 36.8, 36.9, 37, 36.8];
const bmiData = [24.5, 24.3, 24.1, 24.0, 23.8, 23.7, 23.5, 23.6, 23.4, 23.3, 23.5, 23.2];
const bloodSugarData = [110, 105, 118, 102, 108, 95, 112, 98, 105, 100, 97, 103, 99, 102, 95, 108, 103, 98, 100, 96, 102, 99, 97, 101];
const appointmentsData = [12, 15, 18, 14, 22, 19, 25, 20, 28, 24, 30, 27];
const revenueMonthly = [180, 195, 210, 225, 240, 265, 255, 280, 275, 295, 310, 284];
const deptPatients = [
  { name: "Cardiology", count: 245, color: "#FF8E8E" },
  { name: "Neurology", count: 189, color: "#A7D8FF" },
  { name: "Orthopedics", count: 167, color: "#D8F200" },
  { name: "Pediatrics", count: 203, color: "#7AE582" },
  { name: "ENT", count: 134, color: "#FFD97A" },
  { name: "Dental", count: 156, color: "#A7D8FF" },
];

export default function AnalyticsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="analytics" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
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
            style={{ background: "rgba(255,217,122,0.12)", border: "1px solid rgba(255,217,122,0.25)" }}
          >
            <span className="text-xs font-medium tracking-wide">REAL-TIME INTELLIGENCE</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Hospital Analytics
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">
            Live health metrics, operational performance, and predictive insights powering data-driven care decisions.
          </p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Patients", value: 1247, suffix: "", color: "#A7D8FF", change: "+12%" },
            { label: "Avg Heart Rate", value: 82, suffix: " bpm", color: "#FF8E8E", change: "Normal" },
            { label: "Bed Occupancy", value: 84, suffix: "%", color: "#D8F200", change: "+3%" },
            { label: "Monthly Revenue", value: 284, suffix: "K", color: "#7AE582", change: "+23%", prefix: "$" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="floating-card p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <p className="text-[10px] text-[#7A7A7A] font-medium mb-2">{stat.label.toUpperCase()}</p>
              <div className="flex items-end gap-1">
                <span className="text-3xl font-bold tracking-tight">
                  <AnimCounter end={stat.value} prefix={stat.prefix || ""} suffix="" inView={isInView} />
                </span>
                <span className="text-sm text-[#7A7A7A] mb-1">{stat.suffix}</span>
              </div>
              <span className="text-[10px] font-medium mt-1 inline-block px-1.5 py-0.5 rounded-full" style={{
                background: `${stat.color}15`,
                color: stat.color,
              }}>
                {stat.change}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Heart Rate Monitoring */}
          <motion.div
            className="lg:col-span-6 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,142,142,0.12)" }}>
                  <span className="text-sm">❤️</span>
                </div>
                <h4 className="text-sm font-semibold">Heart Rate Monitoring</h4>
              </div>
              <span className="text-xs text-[#7A7A7A]">24h</span>
            </div>
            <AreaChart data={heartRateHourly} color="#FF8E8E" height={120} label="Patient Average (bpm)" />
          </motion.div>

          {/* Blood Sugar */}
          <motion.div
            className="lg:col-span-6 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(167,216,255,0.12)" }}>
                  <span className="text-sm">🩸</span>
                </div>
                <h4 className="text-sm font-semibold">Blood Sugar Levels</h4>
              </div>
              <span className="text-xs text-[#7A7A7A]">24h</span>
            </div>
            <AreaChart data={bloodSugarData} color="#A7D8FF" height={120} label="mg/dL" />
          </motion.div>

          {/* Temperature */}
          <motion.div
            className="lg:col-span-4 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,217,122,0.12)" }}>
                <span className="text-sm">🌡️</span>
              </div>
              <h4 className="text-sm font-semibold">Temperature</h4>
            </div>
            <AreaChart data={temperatureData} color="#FFD97A" height={100} label="°C (24h)" />
          </motion.div>

          {/* Appointments */}
          <motion.div
            className="lg:col-span-4 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(216,242,0,0.12)" }}>
                <span className="text-sm">📅</span>
              </div>
              <h4 className="text-sm font-semibold">Appointments</h4>
            </div>
            <div className="flex items-end gap-1 h-20">
              {appointmentsData.map((v, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-md"
                  style={{
                    background: i === appointmentsData.length - 1 ? "#D8F200" : "rgba(216,242,0,0.25)",
                  }}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(v / Math.max(...appointmentsData)) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[9px] text-[#ABABAB]">Jan</span>
              <span className="text-[9px] text-[#ABABAB]">Dec</span>
            </div>
          </motion.div>

          {/* Department Distribution */}
          <motion.div
            className="lg:col-span-4 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(122,229,130,0.12)" }}>
                <span className="text-sm">🏥</span>
              </div>
              <h4 className="text-sm font-semibold">By Department</h4>
            </div>
            {deptPatients.map((dept, i) => (
              <div key={dept.name} className="mb-2.5 last:mb-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium">{dept.name}</span>
                  <span className="text-[10px] text-[#7A7A7A]">{dept.count}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[rgba(0,0,0,0.04)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: dept.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(dept.count / 250) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Revenue */}
          <motion.div
            className="lg:col-span-8 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(122,229,130,0.12)" }}>
                  <span className="text-sm">💰</span>
                </div>
                <h4 className="text-sm font-semibold">Revenue Trend</h4>
              </div>
              <span className="text-xs text-[#7AE582] font-medium">↑ 23% YoY</span>
            </div>
            <AreaChart data={revenueMonthly} color="#7AE582" height={120} label="$K / Month" />
          </motion.div>

          {/* BMI Tracking */}
          <motion.div
            className="lg:col-span-4 floating-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(216,242,0,0.12)" }}>
                <span className="text-sm">📊</span>
              </div>
              <h4 className="text-sm font-semibold">BMI Trend</h4>
            </div>
            <AreaChart data={bmiData} color="#D8F200" height={100} label="Patient Average (12mo)" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
