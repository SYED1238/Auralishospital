"use client";

import { motion } from "framer-motion";

function AreaChart({ data, color, h = 80, label }: { data: number[]; color: string; h?: number; label: string }) {
  const max = Math.max(...data) * 1.05, min = Math.min(...data) * 0.95, range = max - min || 1, w = 200;
  const pts = data.map((v, i) => ({ x: (i / (data.length - 1)) * w, y: h - ((v - min) / range) * (h - 12) - 6 }));
  const d = pts.reduce((a, p, i) => { if (!i) return `M ${p.x} ${p.y}`; const prev = pts[i - 1]; return `${a} C ${prev.x + (p.x - prev.x) / 3} ${prev.y}, ${prev.x + 2 * (p.x - prev.x) / 3} ${p.y}, ${p.x} ${p.y}`; }, "");
  return (
    <div>
      <p className="text-[10px] text-[#7A7A7A] font-medium mb-2">{label}</p>
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs><linearGradient id={`h-${label.replace(/\s/g, "")}`} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor={color} stopOpacity="0.15" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
        <path d={`${d} L ${w} ${h} L 0 ${h} Z`} fill={`url(#h-${label.replace(/\s/g, "")})`} />
        <motion.path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const }} />
        <circle cx={pts[pts.length - 1]?.x} cy={pts[pts.length - 1]?.y} r="4" fill={color} />
      </svg>
    </div>
  );
}

function ProgressRing({ value, max, color, size = 100 }: { value: number; max: number; color: string; size?: number }) {
  const sw = 8, r = (size - sw) / 2, c = r * 2 * Math.PI, p = (value / max) * c;
  return (
    <svg width={size} height={size}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth={sw} />
      <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeDasharray={c}
        initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c - p }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] as const }}
        className="progress-ring-circle"
      />
    </svg>
  );
}

const vitals = [
  { name: "Blood Pressure", icon: "🫀", value: "118/76", unit: "mmHg", status: "Normal", color: "#A7D8FF", data: [130, 128, 125, 122, 120, 119, 118, 120, 118, 117, 118, 119, 118], trend: "↓ 12 mmHg", trendColor: "#7AE582", detail: "Systolic trending downward — target reached" },
  { name: "Heart Rate", icon: "❤️", value: "82", unit: "bpm", status: "Normal", color: "#FF8E8E", data: [75, 78, 80, 82, 79, 85, 82, 80, 83, 82, 81, 80, 82], trend: "Stable", trendColor: "#7AE582", detail: "Resting heart rate within optimal range" },
  { name: "Oxygen Saturation", icon: "🫁", value: "98", unit: "%", status: "Normal", color: "#7AE582", data: [97, 98, 98, 97, 98, 99, 98, 98, 97, 98, 98, 99, 98], trend: "98% avg", trendColor: "#7AE582", detail: "Consistently in the healthy range" },
  { name: "Temperature", icon: "🌡️", value: "36.8", unit: "°C", status: "Normal", color: "#FFD97A", data: [36.7, 36.8, 36.9, 36.8, 36.7, 36.8, 36.9, 36.8, 37.0, 36.9, 36.8, 36.7, 36.8], trend: "Stable", trendColor: "#7AE582", detail: "No fever detected in the past 30 days" },
  { name: "Weight", icon: "⚖️", value: "68.5", unit: "kg", status: "Healthy", color: "#D8F200", data: [72, 71.5, 71, 70.5, 70, 69.8, 69.5, 69.2, 69, 68.8, 68.7, 68.5, 68.5], trend: "↓ 3.5 kg", trendColor: "#7AE582", detail: "Gradual weight loss — on target" },
  { name: "BMI", icon: "📊", value: "23.2", unit: "", status: "Normal", color: "#A7D8FF", data: [24.5, 24.3, 24.1, 23.9, 23.8, 23.7, 23.5, 23.4, 23.3, 23.3, 23.2, 23.2, 23.2], trend: "↓ 1.3", trendColor: "#7AE582", detail: "Within healthy BMI range (18.5–24.9)" },
  { name: "Blood Sugar", icon: "🩸", value: "95", unit: "mg/dL", status: "Normal", color: "#FF8E8E", data: [110, 108, 105, 102, 100, 98, 97, 96, 95, 97, 96, 95, 95], trend: "↓ 15", trendColor: "#7AE582", detail: "Fasting blood sugar within normal limits" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function HealthPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="mb-6">
        <h2 className="text-xl font-bold mb-1">My Health</h2>
        <p className="text-xs text-[#7A7A7A]">Live health metrics and trends over the past 30 days</p>
      </motion.div>

      {/* Overall Score */}
      <motion.div variants={item} className="floating-card p-6 mb-6 flex flex-col sm:flex-row items-center gap-6" style={{ borderRadius: 28 }}>
        <div className="relative">
          <ProgressRing value={86} max={100} color="#7AE582" size={120} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold">86</span>
            <span className="text-[10px] text-[#7A7A7A]">Health Score</span>
          </div>
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-bold mb-1">Excellent Progress</h3>
          <p className="text-xs text-[#7A7A7A] leading-relaxed mb-3">Your overall health score improved by 4 points this month. All vitals are within normal ranges. Blood pressure has reached target levels.</p>
          <div className="flex flex-wrap gap-2">
            {["All vitals normal", "BP target reached", "Weight on track", "Sugar controlled"].map((badge) => (
              <span key={badge} className="text-[10px] px-2.5 py-1 rounded-full bg-[rgba(122,229,130,0.12)] text-[#4CAF50] font-medium">{badge}</span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Vitals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {vitals.map((v) => (
          <motion.div key={v.name} variants={item} className="floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -4 }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: `${v.color}12` }}>{v.icon}</div>
                <div>
                  <h4 className="text-sm font-semibold">{v.name}</h4>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full font-medium" style={{ background: "rgba(122,229,130,0.12)", color: "#4CAF50" }}>{v.status}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold tracking-tight">{v.value}</div>
                <span className="text-[10px] text-[#ABABAB]">{v.unit}</span>
              </div>
            </div>
            <AreaChart data={v.data} color={v.color} h={80} label="30-day trend" />
            <div className="mt-3 flex items-center justify-between pt-3 border-t border-[rgba(0,0,0,0.06)]">
              <span className="text-[10px] text-[#7A7A7A]">{v.detail}</span>
              <span className="text-[10px] font-medium" style={{ color: v.trendColor }}>{v.trend}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
