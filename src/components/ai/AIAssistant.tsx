"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const chatMessages = [
  {
    role: "assistant" as const,
    content: "Good morning, Dr. Chen. Sarah Mitchell's latest lab results are in. Would you like me to summarize the findings?",
    time: "9:02 AM",
  },
  {
    role: "user" as const,
    content: "Yes, please compare with her previous results from March.",
    time: "9:03 AM",
  },
  {
    role: "assistant" as const,
    content: "Here's the comparison:\n\n• Total Cholesterol: 218 → 192 mg/dL ↓ 12%\n• LDL: 142 → 118 mg/dL ↓ 17%\n• Blood Pressure: 130/85 → 118/76 mmHg\n• HbA1c: 5.8 → 5.5% (Normal)\n\nAll markers show significant improvement. The Atorvastatin appears to be highly effective.",
    time: "9:03 AM",
  },
  {
    role: "user" as const,
    content: "Great improvement. Any recommendations?",
    time: "9:04 AM",
  },
  {
    role: "assistant" as const,
    content: "Based on the trends, I recommend:\n\n1. Continue current medication regimen\n2. Schedule cardiac MRI for July (6-month milestone)\n3. Reduce check-up frequency to quarterly\n4. Consider lifestyle counseling for sustained results\n\nShall I draft the updated treatment plan?",
    time: "9:04 AM",
  },
];

const quickActions = [
  { label: "Diagnosis Report", icon: "📋" },
  { label: "Prescribe Medicine", icon: "💊" },
  { label: "Order Lab Test", icon: "🧪" },
  { label: "Schedule Follow-up", icon: "📅" },
];

export default function AIAssistant() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [inputValue, setInputValue] = useState("");

  return (
    <section id="ai-assistant" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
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
              background: "linear-gradient(135deg, rgba(216,242,0,0.12), rgba(167,216,255,0.12))",
              border: "1px solid rgba(216,242,0,0.2)",
            }}
          >
            <span className="text-xs">✦</span>
            <span className="text-xs font-medium tracking-wide">AI-POWERED INTELLIGENCE</span>
          </motion.div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            style={{ letterSpacing: "-0.03em" }}
          >
            Your AI Medical
            <br />
            Assistant
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">
            Neural network diagnostics trained on millions of medical records. Real-time insights, treatment suggestions, and clinical decision support.
          </p>
        </motion.div>

        {/* AI Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chat Interface */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="floating-card overflow-hidden"
              style={{ borderRadius: 32 }}
            >
              {/* Chat Header */}
              <div
                className="px-6 py-4 flex items-center justify-between"
                style={{
                  background: "linear-gradient(135deg, rgba(216,242,0,0.06), rgba(167,216,255,0.06))",
                  borderBottom: "1px solid rgba(0,0,0,0.06)",
                }}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center"
                    style={{
                      background: "linear-gradient(135deg, #D8F200, #B8D000)",
                      boxShadow: "0 4px 16px rgba(216,242,0,0.3)",
                    }}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="text-base">✦</span>
                  </motion.div>
                  <div>
                    <h3 className="text-sm font-semibold">Auralis AI</h3>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#7AE582] animate-pulse-dot" />
                      <span className="text-[10px] text-[#7A7A7A]">Online · Trained on 12M+ records</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.04)" }}
                    whileHover={{ scale: 1.1, background: "rgba(0,0,0,0.08)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-xs">🎙️</span>
                  </motion.button>
                  <motion.button
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.04)" }}
                    whileHover={{ scale: 1.1, background: "rgba(0,0,0,0.08)" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-xs">⚙️</span>
                  </motion.button>
                </div>
              </div>

              {/* Messages */}
              <div className="p-6 space-y-4" style={{ maxHeight: 480, overflowY: "auto" }}>
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div
                      className="max-w-[85%] px-4 py-3"
                      style={{
                        borderRadius: msg.role === "user" ? "20px 20px 6px 20px" : "20px 20px 20px 6px",
                        background:
                          msg.role === "user"
                            ? "linear-gradient(135deg, #D8F200, #C8E200)"
                            : "#F5F4F1",
                        border: `1px solid ${msg.role === "user" ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.04)"}`,
                      }}
                    >
                      <p
                        className="text-xs leading-relaxed whitespace-pre-line"
                        style={{
                          color: msg.role === "user" ? "#181818" : "#3A3A3A",
                        }}
                      >
                        {msg.content}
                      </p>
                      <span className="text-[9px] mt-1 block opacity-50">{msg.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="px-6 py-3 flex gap-2 overflow-x-auto hide-scrollbar">
                {quickActions.map((action) => (
                  <motion.button
                    key={action.label}
                    className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium"
                    style={{
                      background: "rgba(0,0,0,0.03)",
                      border: "1px solid rgba(0,0,0,0.06)",
                    }}
                    whileHover={{
                      scale: 1.05,
                      background: "rgba(216,242,0,0.1)",
                      borderColor: "rgba(216,242,0,0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>{action.icon}</span>
                    {action.label}
                  </motion.button>
                ))}
              </div>

              {/* Input */}
              <div className="px-6 pb-6 pt-2">
                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl"
                  style={{
                    background: "#F5F4F1",
                    border: "1px solid rgba(0,0,0,0.06)",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Ask about patient health, diagnostics..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#ABABAB]"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                  />
                  <motion.button
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{
                      background: inputValue ? "linear-gradient(135deg, #D8F200, #B8D000)" : "rgba(0,0,0,0.06)",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={inputValue ? "#181818" : "#ABABAB"} strokeWidth="2" strokeLinecap="round">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side — AI Capabilities */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-5"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* AI Accuracy */}
            <div className="floating-card p-6" style={{ borderRadius: 28 }}>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(122,229,130,0.15)" }}
                >
                  <span className="text-base">🎯</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Diagnostic Accuracy</h4>
                  <p className="text-[10px] text-[#7A7A7A]">Across 1,400+ conditions</p>
                </div>
              </div>
              <div className="flex items-end gap-2 mb-3">
                <motion.span
                  className="text-4xl font-bold tracking-tight"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8 }}
                >
                  99.2
                </motion.span>
                <span className="text-lg text-[#7A7A7A] mb-1">%</span>
              </div>
              <div className="h-2 rounded-full bg-[rgba(0,0,0,0.04)] overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #7AE582, #D8F200)" }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: "99.2%" } : {}}
                  transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>

            {/* Capabilities Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🧬", label: "Genomic Analysis", stat: "2,400+", desc: "Patterns" },
                { icon: "📊", label: "Predictive Models", stat: "156", desc: "Active" },
                { icon: "🔍", label: "Image Analysis", stat: "50K+", desc: "Scans/day" },
                { icon: "⚡", label: "Response Time", stat: "0.3s", desc: "Average" },
              ].map((cap, i) => (
                <motion.div
                  key={cap.label}
                  className="floating-card p-4 text-center"
                  style={{ borderRadius: 24 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                >
                  <div className="text-2xl mb-2">{cap.icon}</div>
                  <div className="text-lg font-bold">{cap.stat}</div>
                  <div className="text-[10px] text-[#7A7A7A]">{cap.desc}</div>
                  <div className="text-[10px] text-[#ABABAB] mt-1">{cap.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Real-time Analysis */}
            <div className="floating-card p-5" style={{ borderRadius: 28 }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] text-[#7A7A7A] font-medium">LIVE ANALYSIS FEED</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7AE582] animate-pulse-dot" />
                  <span className="text-[10px] text-[#7A7A7A]">Processing</span>
                </div>
              </div>
              {[
                { patient: "Room 204", analysis: "Cardiac rhythm stable", confidence: 97, icon: "💓" },
                { patient: "Room 312", analysis: "Post-op vitals normal", confidence: 94, icon: "🏥" },
                { patient: "ICU Bed 7", analysis: "Alert: BP trending up", confidence: 89, icon: "⚠️" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3 py-2 border-b border-[rgba(0,0,0,0.04)] last:border-0"
                  initial={{ opacity: 0, x: 10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1 + i * 0.15 }}
                >
                  <span className="text-sm">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-medium truncate">{item.analysis}</p>
                    <p className="text-[9px] text-[#ABABAB]">{item.patient}</p>
                  </div>
                  <span className="text-[10px] font-medium text-[#7AE582]">{item.confidence}%</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
