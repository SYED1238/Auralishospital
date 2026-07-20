"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const events = [
  { id: 1, month: "Jan 2026", type: "visit", icon: "👨‍⚕️", color: "#A7D8FF", title: "Initial Consultation", desc: "Dr. James Chen — Cardiology", detail: "Full cardiac assessment. Hypertension Stage I diagnosed. Treatment plan initiated.", date: "Jan 5" },
  { id: 2, month: "Jan 2026", type: "lab", icon: "🧪", color: "#7AE582", title: "Blood Panel", desc: "CBC + Lipid Profile", detail: "Total Cholesterol: 218 mg/dL (borderline high). LDL: 142 mg/dL. HDL: 45 mg/dL.", date: "Jan 5" },
  { id: 3, month: "Jan 2026", type: "prescription", icon: "📋", color: "#FFD97A", title: "Aspirin 75mg", desc: "Once daily after meals", detail: "Anti-platelet therapy initiated for cardiovascular risk reduction.", date: "Jan 6" },
  { id: 4, month: "Feb 2026", type: "ecg", icon: "💓", color: "#FF8E8E", title: "ECG Recording", desc: "12-lead resting ECG", detail: "Normal sinus rhythm. HR: 78 bpm. PR: 0.16s. No ST changes. No arrhythmias detected.", date: "Feb 10" },
  { id: 5, month: "Feb 2026", type: "vitals", icon: "🫀", color: "#FF8E8E", title: "Blood Pressure Check", desc: "130/85 → 122/78 mmHg", detail: "Significant improvement. Response to medication positive. Continue monitoring.", date: "Feb 15" },
  { id: 6, month: "Feb 2026", type: "medication", icon: "💊", color: "#D8F200", title: "Bisoprolol Added", desc: "5mg twice daily", detail: "Beta-blocker added to management. Monitor for bradycardia and hypotension.", date: "Feb 16" },
  { id: 7, month: "Mar 2026", type: "visit", icon: "👨‍⚕️", color: "#A7D8FF", title: "Follow-up Visit", desc: "Blood pressure monitoring", detail: "BP trending down nicely. Patient tolerating medications well. No adverse effects.", date: "Mar 8" },
  { id: 8, month: "Mar 2026", type: "imaging", icon: "🔬", color: "#A7D8FF", title: "Echocardiogram", desc: "Transthoracic Echo", detail: "EF: 62% (normal). No valvular abnormalities. Normal LV wall motion. No pericardial effusion.", date: "Mar 12" },
  { id: 9, month: "Apr 2026", type: "vitals", icon: "🫀", color: "#7AE582", title: "BP Target Reached", desc: "118/76 mmHg", detail: "Target blood pressure achieved. Excellent response to combined therapy.", date: "Apr 5" },
  { id: 10, month: "Apr 2026", type: "prescription", icon: "📋", color: "#FFD97A", title: "Atorvastatin Added", desc: "20mg once daily", detail: "Statin therapy for LDL reduction. Target LDL < 100 mg/dL.", date: "Apr 6" },
  { id: 11, month: "May 2026", type: "ecg", icon: "💓", color: "#7AE582", title: "Stress ECG", desc: "Treadmill stress test — Negative", detail: "No inducible ischemia. Achieved 95% of predicted max HR. Exercise capacity normal.", date: "May 12" },
  { id: 12, month: "Jun 2026", type: "lab", icon: "🧪", color: "#D8F200", title: "Full Panel Review", desc: "CBC, CMP, Lipid, HbA1c", detail: "Total Cholesterol: 192 (↓12%). LDL: 118 (↓17%). HbA1c: 5.5% (Normal).", date: "Jun 15" },
  { id: 13, month: "Jul 2026", type: "imaging", icon: "🔬", color: "#A7D8FF", title: "Cardiac MRI", desc: "Scheduled", detail: "Detailed cardiac imaging for 6-month assessment.", date: "Jul 10", upcoming: true },
];

const types = ["All", "visit", "lab", "ecg", "vitals", "medication", "prescription", "imaging"];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function TimelinePage() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<number | null>(null);

  const filtered = filter === "All" ? events : events.filter((e) => e.type === filter);
  const months = [...new Set(filtered.map((e) => e.month))];

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Medical Timeline</h2>
          <p className="text-xs text-[#7A7A7A]">Your complete healthcare journey — every visit, test, and milestone</p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="flex flex-wrap gap-2 mb-8">
        {types.map((t) => (
          <motion.button key={t} onClick={() => setFilter(t)} className="px-3 py-1.5 rounded-full text-[11px] font-medium capitalize transition-all"
            style={{ background: filter === t ? "rgba(216,242,0,0.15)" : "rgba(0,0,0,0.03)", border: `1px solid ${filter === t ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.06)"}`, color: filter === t ? "#181818" : "#7A7A7A" }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          >{t}</motion.button>
        ))}
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-6 top-0 bottom-0 w-px" style={{ background: "rgba(0,0,0,0.06)" }} />

        {months.map((month) => {
          const monthEvents = filtered.filter((e) => e.month === month);
          return (
            <div key={month} className="mb-8">
              {/* Month Label */}
              <motion.div variants={item} className="flex items-center gap-3 mb-4 ml-1">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-bold z-10" style={{ background: "#FFFFFF", border: "2px solid rgba(216,242,0,0.3)", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  {month.slice(0, 3)}
                </div>
                <span className="text-sm font-semibold text-[#7A7A7A]">{month}</span>
              </motion.div>

              {/* Events */}
              <div className="space-y-3 ml-[52px]">
                <AnimatePresence>
                  {monthEvents.map((event) => (
                    <motion.div
                      key={event.id}
                      variants={item}
                      className="floating-card p-5 cursor-pointer relative"
                      style={{ borderRadius: 24, borderColor: expanded === event.id ? `${event.color}30` : undefined }}
                      onClick={() => setExpanded(expanded === event.id ? null : event.id)}
                      whileHover={{ y: -3, borderColor: `${event.color}25` }}
                      layout
                    >
                      {/* Connector dot */}
                      <div className="absolute -left-[38px] top-6 w-3 h-3 rounded-full z-10" style={{ background: event.color, border: "3px solid #F5F4F1" }} />

                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${event.color}12` }}>{event.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-sm font-semibold">{event.title}</h4>
                            {"upcoming" in event && <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[rgba(167,216,255,0.15)] text-[#5BA3D9] font-medium">Upcoming</span>}
                          </div>
                          <p className="text-[11px] text-[#7A7A7A] mt-0.5">{event.desc}</p>
                          <span className="text-[9px] text-[#ABABAB] mt-1 block">{event.date}</span>
                        </div>
                        <motion.span className="text-xs text-[#ABABAB]" animate={{ rotate: expanded === event.id ? 180 : 0 }}>▾</motion.span>
                      </div>

                      <AnimatePresence>
                        {expanded === event.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)]">
                              <p className="text-xs text-[#7A7A7A] leading-relaxed">{event.detail}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
