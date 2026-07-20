"use client";

import { motion } from "framer-motion";

export default function AdminICUPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Central ICU Live Telemetry Monitor</h2>
        <p className="text-xs text-[#7A7A7A]">Real-time vital streams for all 16 ICU critical care beds</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((bed) => (
          <div key={bed} className="floating-card p-4" style={{ borderRadius: 20 }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold">ICU Bed #{bed}</span>
              <span className="w-2 h-2 rounded-full bg-[#7AE582] animate-pulse" />
            </div>
            <p className="text-[10px] text-[#7A7A7A]">Patient: Admitted</p>
            <p className="text-sm font-bold mt-1 text-[#FF8E8E]">HR: 78 bpm</p>
            <p className="text-xs font-semibold">SpO2: 98%</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
