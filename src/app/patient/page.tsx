"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function AnimCounter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const dur = 1500, start = performance.now();
    function step(now: number) { const p = Math.min((now - start) / dur, 1); setCount(Math.floor(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }, [end]);
  return <>{prefix}{count}{suffix}</>;
}

function MiniChart({ data, color, h = 40 }: { data: number[]; color: string; h?: number }) {
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${h - ((v - min) / range) * (h - 8) - 4}`).join(" ");
  return (
    <svg width="100%" height={h} viewBox={`0 0 100 ${h}`} preserveAspectRatio="none">
      <defs><linearGradient id={`mc-${color.slice(1)}`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor={color} stopOpacity="0.15" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <polygon fill={`url(#mc-${color.slice(1)})`} points={`0,${h} ${pts} 100,${h}`} />
      <polyline fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={pts} />
    </svg>
  );
}

const quickActions = [
  { label: "Book Appointment", icon: "📅", color: "#A7D8FF", href: "/patient/appointments" },
  { label: "View Reports", icon: "📋", color: "#7AE582", href: "/patient/lab-reports" },
  { label: "AI Doctor", icon: "✦", color: "#D8F200", href: "/patient/ai-doctor" },
  { label: "Emergency", icon: "🚨", color: "#FF8E8E", href: "/patient/emergency" },
  { label: "Prescriptions", icon: "💊", color: "#FFD97A", href: "/patient/prescriptions" },
  { label: "My Timeline", icon: "◎", color: "#A7D8FF", href: "/patient/timeline" },
];

const upcomingMeds = [
  { name: "Aspirin", dose: "75mg", time: "08:00 AM", taken: true },
  { name: "Bisoprolol", dose: "5mg", time: "12:00 PM", taken: false },
  { name: "Atorvastatin", dose: "20mg", time: "09:00 PM", taken: false },
];

const recentActivity = [
  { type: "Lab Report", title: "CBC results are ready", time: "2 hours ago", icon: "🧪", color: "#7AE582" },
  { type: "Appointment", title: "Dr. Chen confirmed for Jul 25", time: "5 hours ago", icon: "📅", color: "#A7D8FF" },
  { type: "Prescription", title: "New medication added", time: "1 day ago", icon: "💊", color: "#FFD97A" },
  { type: "AI Insight", title: "Blood pressure trending down ↓", time: "2 days ago", icon: "✦", color: "#D8F200" },
];

export default function PatientDashboard() {
  const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
  const card = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      {/* Health Score + Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
        {/* Health Score */}
        <motion.div variants={card} className="lg:col-span-4 floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -4 }}>
          <p className="text-[11px] text-[#7A7A7A] font-medium mb-4">HEALTH SCORE</p>
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24">
              <svg width="96" height="96" viewBox="0 0 96 96">
                <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="6" />
                <motion.circle
                  cx="48" cy="48" r="42" fill="none" stroke="#7AE582" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={264} initial={{ strokeDashoffset: 264 }} animate={{ strokeDashoffset: 264 * 0.14 }}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const }}
                  className="progress-ring-circle"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">86</span>
                <span className="text-[9px] text-[#7A7A7A]">/100</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50] font-medium">Good</span>
              <p className="text-xs text-[#7A7A7A] mt-2 leading-relaxed">Your health score improved by 4 points this month. Keep it up!</p>
            </div>
          </div>
        </motion.div>

        {/* Vitals Summary */}
        <motion.div variants={card} className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Heart Rate", value: 82, unit: "bpm", color: "#FF8E8E", data: [78, 80, 82, 79, 85, 82, 80, 83, 82], icon: "❤️" },
            { label: "Blood Pressure", value: "118/76", unit: "mmHg", color: "#A7D8FF", data: [122, 120, 118, 121, 119, 118, 117, 118], icon: "🫀" },
            { label: "Oxygen", value: 98, unit: "%", color: "#7AE582", data: [97, 98, 98, 97, 98, 99, 98, 98], icon: "🫁" },
            { label: "Temperature", value: "36.8", unit: "°C", color: "#FFD97A", data: [36.7, 36.8, 36.9, 36.8, 36.7, 36.8, 36.9, 36.8], icon: "🌡️" },
          ].map((vital) => (
            <motion.div key={vital.label} className="floating-card p-4" style={{ borderRadius: 24 }} whileHover={{ y: -4 }} variants={card}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-base">{vital.icon}</span>
                <span className="text-[9px] text-[#7AE582] font-medium">Normal</span>
              </div>
              <div className="text-xl font-bold tracking-tight">{typeof vital.value === "number" ? <AnimCounter end={vital.value} /> : vital.value}</div>
              <p className="text-[9px] text-[#ABABAB] mb-2">{vital.unit}</p>
              <MiniChart data={vital.data as number[]} color={vital.color} h={32} />
              <p className="text-[10px] text-[#7A7A7A] mt-1">{vital.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={card} className="mb-6">
        <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">QUICK ACTIONS</p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <motion.a
              key={action.label}
              href={action.href}
              className="floating-card p-4 text-center cursor-pointer group"
              style={{ borderRadius: 20 }}
              whileHover={{ y: -4, borderColor: `${action.color}30` }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="w-10 h-10 mx-auto rounded-2xl flex items-center justify-center text-lg mb-2" style={{ background: `${action.color}12` }}>
                {action.icon}
              </div>
              <span className="text-[10px] font-medium text-[#7A7A7A] group-hover:text-[#181818] transition-colors">{action.label}</span>
            </motion.a>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Today's Medications */}
        <motion.div variants={card} className="lg:col-span-5 floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -2 }}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] text-[#7A7A7A] font-medium">TODAY&apos;S MEDICATIONS</p>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(216,242,0,0.15)] font-medium">1/3 Taken</span>
          </div>
          {upcomingMeds.map((med) => (
            <div key={med.name} className="flex items-center gap-3 py-3 border-b border-[rgba(0,0,0,0.04)] last:border-0">
              <motion.button
                className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                style={{
                  background: med.taken ? "#7AE582" : "rgba(0,0,0,0.04)",
                  border: `1.5px solid ${med.taken ? "#7AE582" : "rgba(0,0,0,0.1)"}`,
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {med.taken && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>}
              </motion.button>
              <div className="flex-1">
                <p className="text-xs font-medium" style={{ textDecoration: med.taken ? "line-through" : "none", opacity: med.taken ? 0.5 : 1 }}>{med.name}</p>
                <p className="text-[10px] text-[#ABABAB]">{med.dose}</p>
              </div>
              <span className="text-[10px] text-[#7A7A7A] font-medium">{med.time}</span>
            </div>
          ))}
        </motion.div>

        {/* Upcoming Appointment */}
        <motion.div variants={card} className="lg:col-span-4 floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -2 }}>
          <p className="text-[11px] text-[#7A7A7A] font-medium mb-4">NEXT APPOINTMENT</p>
          <div className="p-4 rounded-2xl mb-4" style={{ background: "linear-gradient(135deg, rgba(167,216,255,0.08), rgba(167,216,255,0.02))", border: "1px solid rgba(167,216,255,0.15)" }}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #A7D8FF, #7BC4FF)" }}>
                <span className="text-base">👨‍⚕️</span>
              </div>
              <div>
                <p className="text-sm font-semibold">Dr. James Chen</p>
                <p className="text-[10px] text-[#7A7A7A]">Cardiology · Check-up</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1 text-[#7A7A7A]">📅 Jul 25, 2026</span>
              <span className="flex items-center gap-1 text-[#7A7A7A]">🕐 10:00 AM</span>
            </div>
          </div>
          <div className="flex gap-2">
            <motion.button className="flex-1 py-2 rounded-xl text-[11px] font-semibold" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              Reschedule
            </motion.button>
            <motion.button className="flex-1 py-2 rounded-xl text-[11px] font-semibold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              Confirm
            </motion.button>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={card} className="lg:col-span-3 floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -2 }}>
          <p className="text-[11px] text-[#7A7A7A] font-medium mb-4">RECENT ACTIVITY</p>
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-[rgba(0,0,0,0.04)] last:border-0">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs flex-shrink-0" style={{ background: `${activity.color}12` }}>
                {activity.icon}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium truncate">{activity.title}</p>
                <p className="text-[9px] text-[#ABABAB]">{activity.time}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* AI Health Insight */}
      <motion.div
        variants={card}
        className="mt-6 p-5 flex items-center gap-4"
        style={{
          background: "linear-gradient(135deg, rgba(216,242,0,0.06), rgba(167,216,255,0.04))",
          borderRadius: 24,
          border: "1px solid rgba(216,242,0,0.15)",
        }}
      >
        <motion.div
          className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="text-base">✦</span>
        </motion.div>
        <div className="flex-1">
          <p className="text-xs font-semibold mb-0.5">AI Health Insight</p>
          <p className="text-[11px] text-[#7A7A7A]">Your blood pressure has consistently decreased over the past 3 months. The current medication regimen appears highly effective. Keep monitoring daily.</p>
        </div>
        <motion.button
          className="px-4 py-2 rounded-xl text-[11px] font-medium flex-shrink-0"
          style={{ background: "rgba(216,242,0,0.15)", border: "1px solid rgba(216,242,0,0.25)" }}
          whileHover={{ scale: 1.05 }}
        >
          Ask AI →
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
