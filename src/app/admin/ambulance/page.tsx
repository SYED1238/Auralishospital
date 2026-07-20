"use client";

import { motion } from "framer-motion";

export default function AdminAmbulancePage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Ambulance Fleet GPS Live Telemetry</h2>
        <p className="text-xs text-[#7A7A7A]">Real-time GPS tracking, patient vital telemetry in transit, and ER pre-arrival prep</p>
      </div>
      <div className="floating-card p-6 aspect-[16/6] flex flex-col items-center justify-center text-center" style={{ borderRadius: 28 }}>
        <span className="text-4xl mb-2">🚑 🗺️</span>
        <p className="text-sm font-bold">Live GPS Map Feed</p>
        <p className="text-xs text-[#7A7A7A]">AMB-01: 3.2 miles away · ETA 4 mins · Patient Vitals Stream: Stable</p>
      </div>
    </motion.div>
  );
}
