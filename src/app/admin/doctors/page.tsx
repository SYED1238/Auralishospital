"use client";

import { motion } from "framer-motion";

const doctorsData = [
  { name: "Dr. James Chen", dept: "Cardiology", role: "Head of Dept", status: "On Duty", patientsToday: 18, rating: 4.9, leaves: "0 Taken" },
  { name: "Dr. Sarah Kim", dept: "Neurology", role: "Senior Consultant", status: "On Duty", patientsToday: 14, rating: 4.8, leaves: "2 Days" },
  { name: "Dr. Michael Ross", dept: "Orthopedics", role: "Chief Surgeon", status: "In Surgery", patientsToday: 8, rating: 4.9, leaves: "1 Day" },
  { name: "Dr. Emily Park", dept: "Pediatrics", role: "Consultant", status: "On Duty", patientsToday: 22, rating: 4.9, leaves: "0 Taken" },
];

export default function AdminDoctorsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Doctor Management & Rosters</h2>
          <p className="text-xs text-[#7A7A7A]">Physician schedules, leaves, and performance metrics</p>
        </div>
        <button className="px-5 py-2.5 rounded-2xl text-xs font-bold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}>
          + Onboard Doctor
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {doctorsData.map((d) => (
          <motion.div key={d.name} className="floating-card p-5" style={{ borderRadius: 24 }} whileHover={{ y: -3 }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[9px] px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(122,229,130,0.15)", color: "#4CAF50" }}>{d.status}</span>
              <span className="text-xs font-bold">⭐ {d.rating}</span>
            </div>
            <h3 className="text-sm font-bold">{d.name}</h3>
            <p className="text-[11px] text-[#7A7A7A]">{d.dept} · {d.role}</p>
            <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)] flex justify-between text-[10px] text-[#7A7A7A]">
              <span>Patients today: <strong className="text-[#181818]">{d.patientsToday}</strong></span>
              <span>Leave: {d.leaves}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
