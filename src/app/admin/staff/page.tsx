"use client";

import { motion } from "framer-motion";

const staffCategories = [
  { role: "Head Nurses", count: 42, activeShift: 28, dept: "Nursing", color: "#FF8E8E" },
  { role: "Receptionists", count: 18, activeShift: 12, dept: "Front Desk", color: "#A7D8FF" },
  { role: "Lab Technicians", count: 24, activeShift: 16, dept: "Pathology", color: "#D8F200" },
  { role: "Pharmacists", count: 15, activeShift: 10, dept: "Pharmacy", color: "#7AE582" },
];

export default function AdminStaffPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Staff & HR Management</h2>
        <p className="text-xs text-[#7A7A7A]">Nursing, reception, lab staff, shift planning, and payroll</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {staffCategories.map((s) => (
          <div key={s.role} className="floating-card p-5" style={{ borderRadius: 24 }}>
            <span className="text-xs font-bold">{s.role}</span>
            <p className="text-2xl font-bold mt-1">{s.count}</p>
            <p className="text-[10px] text-[#7A7A7A] mt-1">{s.activeShift} Currently on shift</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
