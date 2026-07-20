"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function AnimCounter({ end, duration = 2000, suffix = "", prefix = "", inView }: { end: number; duration?: number; suffix?: string; prefix?: string; inView: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(end * eased));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [end, duration, inView]);
  return <>{prefix}{count}{suffix}</>;
}

function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1 h-14">
      {data.map((v, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-md"
          style={{ background: i === data.length - 1 ? color : `${color}40` }}
          initial={{ height: 0 }}
          whileInView={{ height: `${(v / max) * 100}%` }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  );
}

function DonutChart({ value, total, color, size = 80 }: { value: number; total: number; color: string; size?: number }) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progress = (value / total) * circumference;

  return (
    <svg width={size} height={size}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth={strokeWidth} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference}
        className="progress-ring-circle"
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: circumference - progress }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

const todayPatients = [
  { name: "Sarah Mitchell", time: "09:00", type: "Check-up", status: "Completed", avatar: "👩", color: "#7AE582" },
  { name: "John Davidson", time: "10:30", type: "ECG", status: "In Progress", avatar: "👨", color: "#D8F200" },
  { name: "Lisa Rodriguez", time: "13:00", type: "Follow-up", status: "Waiting", avatar: "👩‍🦰", color: "#A7D8FF" },
  { name: "Mike Thompson", time: "15:30", type: "Lab Review", status: "Upcoming", avatar: "👨‍🦳", color: "#FFD97A" },
  { name: "Emma Wilson", time: "16:00", type: "Consultation", status: "Upcoming", avatar: "👩‍🦱", color: "#FF8E8E" },
];

const operations = [
  { name: "Coronary Bypass", room: "OR-1", time: "07:00 - 11:00", status: "Completed", surgeon: "Dr. Chen" },
  { name: "Valve Replacement", room: "OR-3", time: "12:00 - 15:00", status: "In Progress", surgeon: "Dr. Patel" },
  { name: "Angioplasty", room: "OR-2", time: "16:00 - 17:30", status: "Scheduled", surgeon: "Dr. Chen" },
];

export default function DoctorDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const revenueData = [45, 52, 38, 65, 72, 48, 80, 55, 90, 68, 95, 85];
  const patientData = [30, 35, 28, 42, 38, 45, 52, 48, 55, 60, 47, 58];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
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
            style={{ background: "rgba(167,216,255,0.12)", border: "1px solid rgba(167,216,255,0.25)" }}
          >
            <span className="text-xs font-medium tracking-wide">PHYSICIAN COMMAND CENTER</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Doctor Dashboard
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">
            Complete operational overview for physicians — patients, operations, revenue, and real-time hospital analytics.
          </p>
        </motion.div>

        {/* Dashboard Canvas */}
        <motion.div
          style={{
            background: "#FFFFFF",
            borderRadius: 40,
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.03)",
            padding: "clamp(16px, 3vw, 32px)",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Row — Doctor Profile + Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Doctor Profile */}
            <motion.div
              className="lg:col-span-4 floating-card p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              whileHover={{ y: -4 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #A7D8FF, #7BC4FF)", border: "3px solid rgba(167,216,255,0.3)" }}
                  >
                    <span className="text-2xl">👨‍⚕️</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-lg bg-[#7AE582] flex items-center justify-center" style={{ border: "2px solid white" }}>
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold">Dr. James Chen</h3>
                  <p className="text-xs text-[#7A7A7A]">Senior Cardiologist</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(167,216,255,0.15)] text-[#5BA3D9] font-medium">Cardiology</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(216,242,0,0.15)] text-[#8B8B00] font-medium">15yr exp</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-2xl" style={{ background: "#F5F4F1" }}>
                  <p className="text-[10px] text-[#7A7A7A] mb-1">Availability</p>
                  <p className="text-sm font-bold text-[#7AE582]">On Duty</p>
                </div>
                <div className="p-3 rounded-2xl" style={{ background: "#F5F4F1" }}>
                  <p className="text-[10px] text-[#7A7A7A] mb-1">Next Break</p>
                  <p className="text-sm font-bold">12:00 PM</p>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Patients Today", value: 47, color: "#A7D8FF", icon: "👥", suffix: "" },
                { label: "Operations", value: 12, color: "#FF8E8E", icon: "🏥", suffix: "" },
                { label: "Revenue", value: 24, color: "#D8F200", icon: "💰", suffix: "K", prefix: "$" },
                { label: "Satisfaction", value: 98, color: "#7AE582", icon: "⭐", suffix: "%" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="floating-card p-4 flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}18` }}>
                      <span className="text-sm">{stat.icon}</span>
                    </div>
                    <span className="text-[10px] text-[#7AE582] font-medium">↑ 12%</span>
                  </div>
                  <div className="text-2xl font-bold">
                    <AnimCounter end={stat.value} prefix={stat.prefix || ""} suffix={stat.suffix} inView={isInView} />
                  </div>
                  <p className="text-[10px] text-[#7A7A7A] mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Middle Row — Patients + Revenue */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
            {/* Today's Patients */}
            <motion.div
              className="lg:col-span-5 floating-card p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-[11px] text-[#7A7A7A] font-medium">TODAY&apos;S PATIENTS</p>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(167,216,255,0.15)] text-[#5BA3D9] font-medium">
                  {todayPatients.length} Total
                </span>
              </div>
              {todayPatients.map((patient, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 py-2.5 border-b border-[rgba(0,0,0,0.04)] last:border-0 cursor-pointer rounded-xl px-2 -mx-2"
                  whileHover={{ backgroundColor: "rgba(0,0,0,0.02)", x: 4 }}
                >
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F5F4F1" }}>
                    <span className="text-sm">{patient.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{patient.name}</p>
                    <p className="text-[10px] text-[#ABABAB]">{patient.type}</p>
                  </div>
                  <span className="text-[10px] text-[#7A7A7A] font-medium">{patient.time}</span>
                  <div className="w-2 h-2 rounded-full" style={{ background: patient.color }} />
                </motion.div>
              ))}
            </motion.div>

            {/* Revenue Chart */}
            <motion.div
              className="lg:col-span-4 floating-card p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-[11px] text-[#7A7A7A] font-medium">MONTHLY REVENUE</p>
                <span className="text-[10px] text-[#7AE582] font-medium">↑ 23%</span>
              </div>
              <div className="flex items-end gap-1 mb-3">
                <span className="text-2xl font-bold"><AnimCounter end={284} prefix="$" suffix="K" inView={isInView} /></span>
              </div>
              <MiniBarChart data={revenueData} color="#D8F200" />
              <div className="flex justify-between mt-2">
                <span className="text-[9px] text-[#ABABAB]">Jan</span>
                <span className="text-[9px] text-[#ABABAB]">Dec</span>
              </div>
            </motion.div>

            {/* Department Performance */}
            <motion.div
              className="lg:col-span-3 floating-card p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              whileHover={{ y: -2 }}
            >
              <p className="text-[11px] text-[#7A7A7A] font-medium mb-4">DEPT. LOAD</p>
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <DonutChart value={72} total={100} color="#D8F200" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-bold">72%</span>
                    <span className="text-[9px] text-[#7A7A7A]">Capacity</span>
                  </div>
                </div>
              </div>
              {[
                { dept: "Cardiology", load: 85, color: "#FF8E8E" },
                { dept: "Neurology", load: 62, color: "#A7D8FF" },
                { dept: "Pediatrics", load: 71, color: "#7AE582" },
              ].map((d) => (
                <div key={d.dept} className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-[10px] flex-1">{d.dept}</span>
                  <span className="text-[10px] font-medium">{d.load}%</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bottom Row — Operations */}
          <motion.div
            className="floating-card p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] text-[#7A7A7A] font-medium">OPERATION THEATRE STATUS</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#7AE582] animate-pulse-dot" />
                <span className="text-[10px] text-[#7A7A7A]">Live</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {operations.map((op, i) => (
                <motion.div
                  key={i}
                  className="p-4 rounded-2xl"
                  style={{
                    background: op.status === "In Progress"
                      ? "linear-gradient(135deg, rgba(216,242,0,0.06), rgba(216,242,0,0.02))"
                      : "#F5F4F1",
                    border: `1px solid ${op.status === "In Progress" ? "rgba(216,242,0,0.2)" : "rgba(0,0,0,0.04)"}`,
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{
                      background: op.status === "Completed" ? "rgba(122,229,130,0.15)" : op.status === "In Progress" ? "rgba(216,242,0,0.15)" : "rgba(167,216,255,0.15)",
                      color: op.status === "Completed" ? "#4CAF50" : op.status === "In Progress" ? "#8B8B00" : "#5BA3D9",
                    }}>
                      {op.status}
                    </span>
                    <span className="text-[10px] text-[#ABABAB]">{op.room}</span>
                  </div>
                  <h4 className="text-sm font-semibold">{op.name}</h4>
                  <p className="text-[10px] text-[#7A7A7A] mt-1">{op.surgeon} · {op.time}</p>
                  {op.status === "In Progress" && (
                    <div className="mt-2 h-1 rounded-full bg-[rgba(0,0,0,0.06)] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[#D8F200]"
                        initial={{ width: 0 }}
                        whileInView={{ width: "60%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
