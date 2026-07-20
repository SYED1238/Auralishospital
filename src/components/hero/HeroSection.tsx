"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ─── Animated Counter Hook ─── */
function useAnimatedCounter(end: number, duration: number = 2000, inView: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = performance.now();
    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [end, duration, inView]);
  return count;
}

/* ─── ECG SVG Component ─── */
function ECGWave() {
  return (
    <div className="ecg-container relative w-full h-16 overflow-hidden">
      <svg
        className="absolute top-0 left-0"
        width="200%"
        height="64"
        viewBox="0 0 800 64"
        style={{ animation: "ecg-scroll 4s linear infinite" }}
      >
        {[0, 400].map((offset) => (
          <polyline
            key={offset}
            fill="none"
            stroke="#D8F200"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={`
              ${offset + 0},32 ${offset + 30},32 ${offset + 40},32 ${offset + 50},28 
              ${offset + 60},36 ${offset + 70},32 ${offset + 90},32 ${offset + 100},32 
              ${offset + 110},32 ${offset + 120},10 ${offset + 125},54 ${offset + 130},22 
              ${offset + 135},32 ${offset + 150},32 ${offset + 160},30 ${offset + 170},34 
              ${offset + 180},32 ${offset + 200},32 ${offset + 220},32 ${offset + 230},28 
              ${offset + 240},36 ${offset + 250},32 ${offset + 270},32 ${offset + 290},32 
              ${offset + 300},32 ${offset + 310},8 ${offset + 315},56 ${offset + 320},20 
              ${offset + 325},32 ${offset + 340},32 ${offset + 350},30 ${offset + 360},34 
              ${offset + 370},32 ${offset + 400},32
            `}
          />
        ))}
      </svg>
      {/* Scan line */}
      <div
        className="absolute top-0 h-full w-16 pointer-events-none"
        style={{
          background: "linear-gradient(to right, transparent, rgba(216,242,0,0.15), transparent)",
          animation: "ecg-scroll 4s linear infinite",
        }}
      />
    </div>
  );
}

/* ─── Progress Ring ─── */
function ProgressRing({
  value,
  max,
  size = 64,
  strokeWidth = 4,
  color = "#D8F200",
  label,
  unit,
  inView,
}: {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label: string;
  unit: string;
  inView: boolean;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const animValue = useAnimatedCounter(value, 1500, inView);
  const progress = inView ? (value / max) * circumference : 0;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(0,0,0,0.05)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            className="progress-ring-circle"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold">{animValue}</span>
        </div>
      </div>
      <span className="text-[11px] text-[#7A7A7A]">{label}</span>
      <span className="text-[10px] text-[#ABABAB]">{unit}</span>
    </div>
  );
}

/* ─── Mini Chart ─── */
function MiniChart({ data, color = "#D8F200", height = 40 }: { data: number[]; color?: string; height?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 100;

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = height - ((v - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `0,${height} ${points} ${w},${height}`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill={`url(#grad-${color.replace("#", "")})`} points={areaPoints} />
      <polyline fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}

/* ─── Main Hero Section ─── */
export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const heartRate = useAnimatedCounter(89, 2000, isInView);
  const oxygenLevel = useAnimatedCounter(98, 2000, isInView);
  const temperature = useAnimatedCounter(37, 1800, isInView);
  const bpSystolic = useAnimatedCounter(120, 2000, isInView);
  const bpDiastolic = useAnimatedCounter(80, 2000, isInView);
  const patientsToday = useAnimatedCounter(47, 2200, isInView);
  const operationsCount = useAnimatedCounter(12, 1800, isInView);
  const bedAvailability = useAnimatedCounter(84, 2000, isInView);

  const heartRateData = [72, 75, 80, 78, 89, 85, 82, 88, 91, 87, 89, 86, 83, 89];
  const bpData = [118, 122, 120, 125, 119, 123, 120, 118, 121, 120];
  const tempData = [36.5, 36.8, 37, 36.9, 37.1, 36.8, 37, 36.7, 36.9, 37];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="hero" className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8" ref={ref}>
      {/* Section Header */}
      <motion.div
        className="text-center mb-10 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
          style={{
            background: "rgba(216, 242, 0, 0.12)",
            border: "1px solid rgba(216, 242, 0, 0.25)",
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <div className="w-2 h-2 rounded-full bg-[#D8F200] animate-pulse-dot" />
          <span className="text-xs font-medium text-[#181818] tracking-wide">LIVE HOSPITAL OS</span>
        </motion.div>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
          style={{ letterSpacing: "-0.03em", lineHeight: 1.1 }}
        >
          The Future of
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #181818 0%, #7A7A7A 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Healthcare
          </span>
        </h1>
        <p className="text-base sm:text-lg text-[#7A7A7A] max-w-xl mx-auto leading-relaxed">
          An intelligent operating system for modern hospitals. Premium diagnostics, AI-powered care, and cinematic patient experiences.
        </p>
      </motion.div>

      {/* ═══ THE OPERATING SYSTEM CANVAS ═══ */}
      <motion.div
        className="max-w-[1400px] mx-auto relative"
        style={{
          background: "#FFFFFF",
          borderRadius: 40,
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.04)",
          padding: "clamp(16px, 3vw, 32px)",
          overflow: "hidden",
        }}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Inner Header Bar */}
        <motion.div
          className="flex items-center justify-between mb-6 px-2"
          variants={cardVariants}
        >
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "#FF8E8E" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#FFD97A" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#7AE582" }} />
            </div>
            <div className="w-px h-4 bg-[rgba(0,0,0,0.08)] ml-2" />
            <span className="text-xs font-medium text-[#7A7A7A]">Auralis Health OS</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50] font-medium">
              Online
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="px-3 py-1.5 rounded-full text-[11px] font-medium text-[#7A7A7A]"
              style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}
            >
              ⌘K Search
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[#ABABAB]">
              <span>●</span> Live
            </div>
          </div>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* ─── LEFT COLUMN: Patient + Doctor ─── */}
          <div className="lg:col-span-4 flex flex-col gap-4 lg:gap-5">
            {/* Patient Profile */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="relative flex-shrink-0"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 18,
                    background: "linear-gradient(135deg, #EFECE8, #E5E2DD)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px solid rgba(216,242,0,0.3)",
                  }}
                >
                  <span className="text-lg">👩</span>
                  <div
                    className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: "#7AE582", border: "2px solid white" }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold truncate">Sarah Mitchell</h3>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(167,216,255,0.2)] text-[#5BA3D9] font-medium flex-shrink-0">
                      VIP
                    </span>
                  </div>
                  <p className="text-xs text-[#7A7A7A] mt-0.5">Female, 34 · Cardiology</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="medical-tag text-[11px] py-1 px-2.5">🩸 A+</span>
                    <span className="medical-tag text-[11px] py-1 px-2.5">📋 ID-4892</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)]">
                <p className="text-[11px] text-[#7A7A7A] font-medium mb-2">DIAGNOSIS</p>
                <div
                  className="px-3 py-2 rounded-xl text-sm font-medium"
                  style={{ background: "#F5F4F1" }}
                >
                  Hypertension Stage I
                </div>
              </div>
            </motion.div>

            {/* Doctor Profile */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">ATTENDING PHYSICIAN</p>
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: "linear-gradient(135deg, #A7D8FF, #7BC4FF)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="text-base">👨‍⚕️</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Dr. James Chen</h4>
                  <p className="text-xs text-[#7A7A7A]">Senior Cardiologist</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                {[
                  { label: "Patients", value: patientsToday },
                  { label: "Operations", value: operationsCount },
                  { label: "Rating", value: "4.9" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center py-2 rounded-xl"
                    style={{ background: "#F5F4F1" }}
                  >
                    <div className="text-sm font-bold">{stat.value}</div>
                    <div className="text-[10px] text-[#7A7A7A]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Medications */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] text-[#7A7A7A] font-medium">MEDICATIONS</p>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(216,242,0,0.15)] text-[#181818] font-medium">
                  3 Active
                </span>
              </div>
              {[
                { name: "Aspirin", dose: "75mg", freq: "1x daily", icon: "💊" },
                { name: "Bisoprolol", dose: "5mg", freq: "2x daily", icon: "💉" },
                { name: "Atorvastatin", dose: "20mg", freq: "1x daily", icon: "💊" },
              ].map((med) => (
                <div
                  key={med.name}
                  className="flex items-center gap-3 py-2.5 border-b border-[rgba(0,0,0,0.04)] last:border-0"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                    style={{ background: "#F5F4F1" }}
                  >
                    {med.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium">{med.name}</p>
                    <p className="text-[10px] text-[#ABABAB]">{med.dose} · {med.freq}</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#7AE582]" />
                </div>
              ))}
            </motion.div>
          </div>

          {/* ─── CENTER COLUMN: Vitals + ECG + Timeline ─── */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-5">
            {/* Vitals Strip */}
            <motion.div
              className="floating-card p-4"
              variants={cardVariants}
              whileHover={{ y: -2 }}
            >
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Heart Rate", value: heartRate, unit: "bpm", color: "#FF8E8E", icon: "❤️" },
                  { label: "Blood Pressure", value: `${bpSystolic}/${bpDiastolic}`, unit: "mmHg", color: "#A7D8FF", icon: "🫀" },
                  { label: "Oxygen", value: oxygenLevel, unit: "%", color: "#7AE582", icon: "🫁" },
                  { label: "Temp", value: `${temperature}.2`, unit: "°C", color: "#FFD97A", icon: "🌡️" },
                ].map((vital) => (
                  <div key={vital.label} className="text-center">
                    <div className="text-lg mb-1">{vital.icon}</div>
                    <div className="text-lg sm:text-xl font-bold tracking-tight">{vital.value}</div>
                    <div className="text-[10px] text-[#ABABAB] mt-0.5">{vital.unit}</div>
                    <div className="text-[10px] text-[#7A7A7A] mt-1">{vital.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ECG Monitor */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#7AE582] animate-pulse-dot" />
                  <p className="text-[11px] text-[#7A7A7A] font-medium">ECG MONITOR</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50] font-medium">
                    Normal Sinus
                  </span>
                  <span className="text-[11px] text-[#ABABAB]">Lead II</span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden" style={{ background: "#FAFAF8" }}>
                <ECGWave />
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[#7A7A7A]">HR: <span className="font-semibold text-[#181818]">{heartRate} bpm</span></span>
                  <span className="text-xs text-[#7A7A7A]">PR: <span className="font-semibold text-[#181818]">0.16s</span></span>
                </div>
                <span className="text-xs text-[#7A7A7A]">QRS: <span className="font-semibold text-[#181818]">0.08s</span></span>
              </div>
            </motion.div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Heart Rate Chart */}
              <motion.div
                className="floating-card p-4"
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
              >
                <p className="text-[11px] text-[#7A7A7A] font-medium mb-1">HEART RATE</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-2xl font-bold">{heartRate}</span>
                  <span className="text-xs text-[#7A7A7A] mb-1">bpm</span>
                </div>
                <MiniChart data={heartRateData} color="#FF8E8E" height={48} />
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-[10px] text-[#7AE582]">↑ 3%</span>
                  <span className="text-[10px] text-[#ABABAB]">vs last week</span>
                </div>
              </motion.div>

              {/* Blood Pressure Chart */}
              <motion.div
                className="floating-card p-4"
                variants={cardVariants}
                whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
              >
                <p className="text-[11px] text-[#7A7A7A] font-medium mb-1">BLOOD PRESSURE</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-2xl font-bold">{bpSystolic}</span>
                  <span className="text-xs text-[#7A7A7A] mb-1">/ {bpDiastolic}</span>
                </div>
                <MiniChart data={bpData} color="#A7D8FF" height={48} />
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-[10px] text-[#FF8E8E]">↓ 5%</span>
                  <span className="text-[10px] text-[#ABABAB]">improved</span>
                </div>
              </motion.div>
            </div>

            {/* Temperature + Bed Availability */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className="floating-card p-4"
                variants={cardVariants}
                whileHover={{ y: -4 }}
              >
                <p className="text-[11px] text-[#7A7A7A] font-medium mb-1">TEMPERATURE</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-2xl font-bold">{temperature}.2</span>
                  <span className="text-xs text-[#7A7A7A] mb-1">°C</span>
                </div>
                <MiniChart data={tempData} color="#FFD97A" height={36} />
              </motion.div>

              <motion.div
                className="floating-card p-4"
                variants={cardVariants}
                whileHover={{ y: -4 }}
              >
                <p className="text-[11px] text-[#7A7A7A] font-medium mb-1">BED AVAILABILITY</p>
                <div className="flex items-center gap-3 mt-2">
                  <ProgressRing value={bedAvailability} max={100} color="#7AE582" label="" unit="" inView={isInView} />
                  <div>
                    <span className="text-2xl font-bold">{bedAvailability}%</span>
                    <p className="text-[10px] text-[#7A7A7A]">168 / 200 beds</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ─── RIGHT COLUMN: Appointments + Lab + Insurance ─── */}
          <div className="lg:col-span-3 flex flex-col gap-4 lg:gap-5">
            {/* Appointments */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] text-[#7A7A7A] font-medium">TODAY&apos;S SCHEDULE</p>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(216,242,0,0.15)] font-medium">
                  4 Appts
                </span>
              </div>
              {[
                { time: "09:00", patient: "Sarah M.", type: "Check-up", color: "#D8F200" },
                { time: "10:30", patient: "John D.", type: "ECG Test", color: "#A7D8FF" },
                { time: "13:00", patient: "Lisa R.", type: "Follow-up", color: "#7AE582" },
                { time: "15:30", patient: "Mike T.", type: "Lab Review", color: "#FFD97A" },
              ].map((appt, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 py-2.5 border-b border-[rgba(0,0,0,0.04)] last:border-0 cursor-pointer"
                  whileHover={{ x: 4, backgroundColor: "rgba(0,0,0,0.02)" }}
                  style={{ borderRadius: 12, padding: "10px 8px", margin: "0 -8px" }}
                >
                  <div
                    className="w-1 h-8 rounded-full flex-shrink-0"
                    style={{ background: appt.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{appt.patient}</p>
                    <p className="text-[10px] text-[#ABABAB]">{appt.type}</p>
                  </div>
                  <span className="text-[11px] text-[#7A7A7A] font-medium flex-shrink-0">{appt.time}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Lab Results */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] text-[#7A7A7A] font-medium">LATEST LAB RESULTS</p>
                <span className="text-xs cursor-pointer text-[#7A7A7A] hover:text-[#181818] transition-colors">→</span>
              </div>
              {[
                { test: "CBC", status: "Normal", icon: "🧪", statusColor: "#7AE582" },
                { test: "Lipid Panel", status: "Review", icon: "📊", statusColor: "#FFD97A" },
                { test: "HbA1c", status: "Normal", icon: "🔬", statusColor: "#7AE582" },
              ].map((lab) => (
                <div
                  key={lab.test}
                  className="flex items-center gap-3 py-2 border-b border-[rgba(0,0,0,0.04)] last:border-0"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                    style={{ background: "#F5F4F1" }}
                  >
                    {lab.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium">{lab.test}</p>
                  </div>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: `${lab.statusColor}20`,
                      color: lab.statusColor === "#7AE582" ? "#4CAF50" : "#D4A017",
                    }}
                  >
                    {lab.status}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Insurance */}
            <motion.div
              className="floating-card p-5"
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 16px 64px rgba(0,0,0,0.08)" }}
            >
              <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">INSURANCE</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
                >
                  <span className="text-base">🛡️</span>
                </div>
                <div>
                  <p className="text-xs font-semibold">Premium Health+</p>
                  <p className="text-[10px] text-[#7A7A7A]">Coverage: 95%</p>
                </div>
              </div>
              <div className="mt-3 p-2.5 rounded-xl" style={{ background: "#F5F4F1" }}>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-[#7A7A7A]">Used</span>
                  <span className="font-medium">$12,450 / $50,000</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-[rgba(0,0,0,0.06)] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, #D8F200, #7AE582)" }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: "25%" } : {}}
                    transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Emergency Status */}
            <motion.div
              className="p-4"
              style={{
                background: "linear-gradient(135deg, rgba(255,142,142,0.08), rgba(255,142,142,0.02))",
                borderRadius: 24,
                border: "1px solid rgba(255,142,142,0.15)",
              }}
              variants={cardVariants}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#FF8E8E] animate-pulse-dot" />
                <p className="text-[11px] font-medium text-[#FF8E8E]">EMERGENCY</p>
              </div>
              <p className="text-xs font-medium">3 Active Alerts</p>
              <p className="text-[10px] text-[#7A7A7A] mt-1">ICU Bed 7 · Trauma Bay 2 · OR 4</p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <motion.div
          className="mt-5 pt-4 border-t border-[rgba(0,0,0,0.06)] flex flex-wrap items-center justify-between gap-3"
          variants={cardVariants}
        >
          <div className="flex items-center gap-4">
            {[
              { label: "Patients Today", value: patientsToday },
              { label: "Surgeries", value: operationsCount },
              { label: "Staff Online", value: "156" },
              { label: "Departments", value: "12" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="text-sm font-bold">{stat.value}</span>
                <span className="text-[10px] text-[#ABABAB]">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[#ABABAB]">
            <div className="w-1.5 h-1.5 rounded-full bg-[#7AE582]" />
            All systems operational · Last sync 2s ago
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
