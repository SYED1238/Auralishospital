"use client";

import { motion } from "framer-motion";

export default function AdminAIAssistantPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">AI Hospital Operations Copilot</h2>
        <p className="text-xs text-[#7A7A7A]">Generate executive reports, predict bed occupancy, and forecast revenue</p>
      </div>

      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xl">✦</span>
          <h3 className="text-sm font-bold">Quick Executive Prompt</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {["Generate Weekly Occupancy Forecast", "Summarize Cardiology Revenue YoY", "Predict Peak Emergency Hours for Weekend"].map((prompt, i) => (
            <button key={i} className="p-4 rounded-2xl text-left text-xs font-medium" style={{ background: "#F5F4F1" }}>
              {prompt} →
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
