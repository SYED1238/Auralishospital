"use client";

import { motion } from "framer-motion";

export default function AdminAppointmentsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Central Appointment Scheduling</h2>
        <p className="text-xs text-[#7A7A7A]">Drag-and-drop doctor allocation, room assignments, and queue control</p>
      </div>

      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <p className="text-xs font-bold mb-4">Doctor & Room Allocation Calendar Grid</p>
        <div className="grid grid-cols-4 gap-3">
          {["09:00 AM - Dr. Chen (OPD 402)", "10:30 AM - Dr. Kim (OPD 301)", "11:30 AM - Dr. Ross (OR-02)", "02:00 PM - Dr. Park (OPD 104)"].map((slot, i) => (
            <div key={i} className="p-4 rounded-2xl text-xs font-medium" style={{ background: "#F5F4F1" }}>
              {slot}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
