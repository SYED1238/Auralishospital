"use client";

import { motion } from "framer-motion";

const surgeries = [
  { or: "OR-02", patient: "Marcus Brody", procedure: "TAVR (Transcatheter Aortic Valve Replacement)", time: "01:30 PM", team: "Dr. Chen, Dr. Kim, Nurse Patel", status: "Pre-Op Ready" },
  { or: "OR-04", patient: "David Vance", procedure: "Coronary Artery Bypass Graft (CABG)", time: "04:00 PM", team: "Dr. Chen, Dr. Ross", status: "Scheduled" },
];

export default function DoctorSchedulePage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Operation Theatre Schedule</h2>
        <p className="text-xs text-[#7A7A7A]">Today&apos;s surgical procedures & OR assignments</p>
      </div>

      <div className="space-y-4">
        {surgeries.map((s) => (
          <motion.div key={s.or} className="floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -3 }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-xl text-xs font-bold" style={{ background: "rgba(255,142,142,0.15)", color: "#E06060" }}>{s.or}</span>
                <h3 className="text-base font-bold">{s.procedure}</h3>
              </div>
              <span className="text-xs font-semibold text-[#7AE582]">{s.time}</span>
            </div>
            <p className="text-xs text-[#7A7A7A] mb-2">Patient: <span className="font-semibold text-[#181818]">{s.patient}</span></p>
            <p className="text-xs text-[#7A7A7A]">Surgical Team: {s.team}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
