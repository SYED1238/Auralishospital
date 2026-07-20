"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface TimelineEvent {
  id: string;
  month: string;
  year: string;
  events: {
    type: "medication" | "visit" | "lab" | "ecg" | "prescription" | "imaging" | "vitals" | "surgery";
    title: string;
    description: string;
    time: string;
    status: "completed" | "upcoming" | "in-progress";
    details?: string;
    value?: string;
  }[];
}

const timelineData: TimelineEvent[] = [
  {
    id: "jan",
    month: "Jan",
    year: "2026",
    events: [
      { type: "visit", title: "Initial Consultation", description: "Dr. James Chen — Cardiology", time: "Jan 5", status: "completed", details: "Full cardiac assessment completed. Mild hypertension diagnosed." },
      { type: "lab", title: "Blood Panel", description: "Complete Blood Count + Lipid", time: "Jan 5", status: "completed", value: "Normal" },
      { type: "prescription", title: "Aspirin 75mg", description: "Once daily, after meals", time: "Jan 6", status: "completed" },
    ],
  },
  {
    id: "feb",
    month: "Feb",
    year: "2026",
    events: [
      { type: "ecg", title: "ECG Recording", description: "12-lead resting ECG", time: "Feb 10", status: "completed", value: "Normal Sinus", details: "Heart rate: 78 bpm. PR interval: 0.16s. No abnormalities." },
      { type: "vitals", title: "Blood Pressure", description: "130/85 mmHg → 122/78 mmHg", time: "Feb 15", status: "completed", value: "-8 mmHg" },
      { type: "medication", title: "Bisoprolol Added", description: "5mg twice daily", time: "Feb 16", status: "completed" },
    ],
  },
  {
    id: "mar",
    month: "Mar",
    year: "2026",
    events: [
      { type: "visit", title: "Follow-up Visit", description: "Blood pressure monitoring", time: "Mar 8", status: "completed", details: "BP trending down. Patient tolerating medication well." },
      { type: "imaging", title: "Echocardiogram", description: "Transthoracic Echo", time: "Mar 12", status: "completed", value: "EF 62%", details: "Normal left ventricular function. No structural abnormalities." },
      { type: "lab", title: "Kidney Function", description: "eGFR + Creatinine", time: "Mar 15", status: "completed", value: "Normal" },
    ],
  },
  {
    id: "apr",
    month: "Apr",
    year: "2026",
    events: [
      { type: "vitals", title: "Blood Pressure", description: "118/76 mmHg — Target reached", time: "Apr 5", status: "completed", value: "On Target" },
      { type: "prescription", title: "Atorvastatin Added", description: "20mg once daily", time: "Apr 6", status: "completed" },
      { type: "lab", title: "Lipid Panel", description: "Total cholesterol reduced", time: "Apr 20", status: "completed", value: "Improved" },
    ],
  },
  {
    id: "may",
    month: "May",
    year: "2026",
    events: [
      { type: "visit", title: "Quarterly Review", description: "Dr. James Chen", time: "May 10", status: "completed", details: "Excellent progress. All markers within normal range." },
      { type: "ecg", title: "Stress ECG", description: "Treadmill stress test", time: "May 12", status: "completed", value: "Negative" },
    ],
  },
  {
    id: "jun",
    month: "Jun",
    year: "2026",
    events: [
      { type: "lab", title: "Full Panel Review", description: "CBC, CMP, Lipid, HbA1c", time: "Jun 15", status: "in-progress", value: "Pending" },
      { type: "visit", title: "6-Month Review", description: "Comprehensive assessment", time: "Jun 28", status: "upcoming" },
    ],
  },
  {
    id: "jul",
    month: "Jul",
    year: "2026",
    events: [
      { type: "imaging", title: "Cardiac MRI", description: "Detailed cardiac imaging", time: "Jul 10", status: "upcoming" },
      { type: "visit", title: "Results Review", description: "Post-imaging consultation", time: "Jul 20", status: "upcoming" },
    ],
  },
];

const eventIcons: Record<string, { icon: string; color: string }> = {
  medication: { icon: "💊", color: "#D8F200" },
  visit: { icon: "👨‍⚕️", color: "#A7D8FF" },
  lab: { icon: "🧪", color: "#7AE582" },
  ecg: { icon: "💓", color: "#FF8E8E" },
  prescription: { icon: "📋", color: "#FFD97A" },
  imaging: { icon: "🔬", color: "#A7D8FF" },
  vitals: { icon: "🫀", color: "#FF8E8E" },
  surgery: { icon: "🏥", color: "#FF8E8E" },
};

const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
  completed: { bg: "rgba(122,229,130,0.15)", text: "#4CAF50", label: "Completed" },
  upcoming: { bg: "rgba(167,216,255,0.15)", text: "#5BA3D9", label: "Upcoming" },
  "in-progress": { bg: "rgba(216,242,0,0.15)", text: "#8B8B00", label: "In Progress" },
};

export default function PatientTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedMonth, setExpandedMonth] = useState<string | null>("feb");
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  return (
    <section id="timeline" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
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
              background: "rgba(216, 242, 0, 0.12)",
              border: "1px solid rgba(216, 242, 0, 0.25)",
            }}
          >
            <span className="text-xs font-medium tracking-wide">PATIENT JOURNEY</span>
          </motion.div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            style={{ letterSpacing: "-0.03em" }}
          >
            Treatment Timeline
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">
            A complete view of Sarah Mitchell&apos;s healthcare journey — every visit, test, and milestone beautifully connected.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div
          className="relative"
          style={{
            background: "#FFFFFF",
            borderRadius: 40,
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.03)",
            padding: "clamp(20px, 3vw, 40px)",
            overflow: "hidden",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Patient Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #EFECE8, #E5E2DD)",
                  border: "2px solid rgba(216,242,0,0.3)",
                }}
              >
                <span className="text-lg">👩</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Sarah Mitchell</h3>
                <p className="text-xs text-[#7A7A7A]">Cardiology · Hypertension Treatment Plan</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {["Treatment Dynamics", "Visits", "Medications", "Labs"].map((tab) => (
                <button
                  key={tab}
                  className="px-3 py-1.5 rounded-full text-[11px] font-medium transition-all"
                  style={{
                    background: tab === "Treatment Dynamics" ? "rgba(216,242,0,0.15)" : "rgba(0,0,0,0.03)",
                    color: tab === "Treatment Dynamics" ? "#181818" : "#7A7A7A",
                    border: `1px solid ${tab === "Treatment Dynamics" ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.06)"}`,
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Timeline */}
          <div className="overflow-x-auto hide-scrollbar pb-4">
            <div className="relative min-w-[1000px]">
              {/* SVG Path Connector */}
              <svg
                className="absolute top-[52px] left-0 w-full h-12 pointer-events-none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d={`M 0 24 ${timelineData.map((_, i) => {
                    const x = (i / (timelineData.length - 1)) * 100;
                    const nextX = ((i + 1) / (timelineData.length - 1)) * 100;
                    if (i === timelineData.length - 1) return "";
                    return `C ${x + 5}% 24, ${nextX - 5}% 24, ${nextX}% 24`;
                  }).join(" ")}`}
                  fill="none"
                  stroke="rgba(0,0,0,0.08)"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : {}}
                  transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                />
              </svg>

              {/* Month Nodes */}
              <div className="flex items-start gap-0">
                {timelineData.map((month, mIndex) => {
                  const isExpanded = expandedMonth === month.id;
                  const isPast = month.events.every((e) => e.status === "completed");
                  const isCurrent = month.events.some((e) => e.status === "in-progress");

                  return (
                    <motion.div
                      key={month.id}
                      className="flex-1 min-w-[130px] px-2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        delay: 0.3 + mIndex * 0.1,
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      {/* Month Node */}
                      <motion.button
                        className="relative w-full flex flex-col items-center cursor-pointer group"
                        onClick={() => setExpandedMonth(isExpanded ? null : month.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center mb-2 transition-all"
                          style={{
                            background: isCurrent
                              ? "linear-gradient(135deg, #D8F200, #B8D000)"
                              : isPast
                              ? "#FFFFFF"
                              : "#F5F4F1",
                            border: `2px solid ${
                              isCurrent
                                ? "#D8F200"
                                : isPast
                                ? "rgba(122,229,130,0.4)"
                                : "rgba(0,0,0,0.06)"
                            }`,
                            boxShadow: isExpanded
                              ? "0 4px 20px rgba(216,242,0,0.2)"
                              : "0 2px 8px rgba(0,0,0,0.04)",
                          }}
                        >
                          {isPast ? (
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7AE582" strokeWidth="2.5" strokeLinecap="round">
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          ) : isCurrent ? (
                            <div className="w-3 h-3 rounded-full bg-white animate-pulse-dot" />
                          ) : (
                            <div className="w-2.5 h-2.5 rounded-full bg-[rgba(0,0,0,0.15)]" />
                          )}
                        </motion.div>
                        <span className="text-sm font-semibold">{month.month}</span>
                        <span className="text-[10px] text-[#ABABAB]">{month.year}</span>
                        <span className="text-[10px] text-[#7A7A7A] mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {month.events.length} events
                        </span>
                      </motion.button>

                      {/* Expanded Event Cards */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            className="mt-4 space-y-3"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          >
                            {month.events.map((event, eIndex) => {
                              const config = eventIcons[event.type];
                              const status = statusStyles[event.status];
                              const isEventExpanded = expandedEvent === `${month.id}-${eIndex}`;

                              return (
                                <motion.div
                                  key={eIndex}
                                  className="floating-card p-4 cursor-pointer"
                                  style={{
                                    borderRadius: 20,
                                    borderColor: `${config.color}20`,
                                  }}
                                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  transition={{
                                    delay: eIndex * 0.08,
                                    duration: 0.5,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  whileHover={{
                                    y: -3,
                                    boxShadow: `0 8px 32px ${config.color}15`,
                                  }}
                                  onClick={() =>
                                    setExpandedEvent(
                                      isEventExpanded ? null : `${month.id}-${eIndex}`
                                    )
                                  }
                                >
                                  <div className="flex items-start gap-3">
                                    <div
                                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                                      style={{
                                        background: `${config.color}18`,
                                      }}
                                    >
                                      <span className="text-sm">{config.icon}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center gap-2">
                                        <h4 className="text-xs font-semibold truncate">
                                          {event.title}
                                        </h4>
                                        {event.value && (
                                          <span
                                            className="text-[9px] px-1.5 py-0.5 rounded-full font-medium flex-shrink-0"
                                            style={{
                                              background: `${config.color}15`,
                                              color: config.color,
                                            }}
                                          >
                                            {event.value}
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[10px] text-[#7A7A7A] mt-0.5 truncate">
                                        {event.description}
                                      </p>
                                      <div className="flex items-center gap-2 mt-2">
                                        <span className="text-[9px] text-[#ABABAB]">
                                          {event.time}
                                        </span>
                                        <span
                                          className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                                          style={{
                                            background: status.bg,
                                            color: status.text,
                                          }}
                                        >
                                          {status.label}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Expanded Details */}
                                  <AnimatePresence>
                                    {isEventExpanded && event.details && (
                                      <motion.div
                                        className="mt-3 pt-3 border-t border-[rgba(0,0,0,0.06)]"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                      >
                                        <p className="text-[11px] text-[#7A7A7A] leading-relaxed">
                                          {event.details}
                                        </p>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </motion.div>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Timeline Legend */}
          <div className="mt-6 pt-4 border-t border-[rgba(0,0,0,0.06)] flex flex-wrap items-center gap-4">
            {Object.entries(eventIcons).slice(0, 6).map(([type, config]) => (
              <div key={type} className="flex items-center gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: config.color }}
                />
                <span className="text-[10px] text-[#7A7A7A] capitalize">{type}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
