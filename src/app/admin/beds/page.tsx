"use client";

import { motion } from "framer-motion";

export default function AdminBedsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Hospital Bed Capacity & Floor Map</h2>
        <p className="text-xs text-[#7A7A7A]">Live occupancy tracking across 200 hospital beds in 6 floors</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Total Beds</p>
          <p className="text-2xl font-bold mt-1">200</p>
        </div>
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Occupied</p>
          <p className="text-2xl font-bold mt-1 text-[#FF8E8E]">168</p>
        </div>
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Available</p>
          <p className="text-2xl font-bold mt-1 text-[#7AE582]">32</p>
        </div>
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Cleaning / Maint.</p>
          <p className="text-2xl font-bold mt-1 text-[#FFD97A]">8</p>
        </div>
      </div>
    </motion.div>
  );
}
