"use client";

import { motion } from "framer-motion";

const allPatients = [
  { id: "P-1001", name: "Eleanor Vance", age: 42, dept: "Cardiology", doctor: "Dr. James Chen", room: "ICU-04", status: "Admitted", insurance: "Star Health (Covered)" },
  { id: "P-1002", name: "Marcus Brody", age: 62, dept: "Cardiology", doctor: "Dr. James Chen", room: "OPD-402", status: "Outpatient", insurance: "HDFC Ergo" },
  { id: "P-1003", name: "Sophia Martinez", age: 29, dept: "Neurology", doctor: "Dr. Sarah Kim", room: "Room 302", status: "Admitted", insurance: "Max Bupa" },
  { id: "P-1004", name: "David Wright", age: 51, dept: "Orthopedics", doctor: "Dr. Michael Ross", room: "Room 214", status: "Discharged", insurance: "ICICI Lombard" },
];

export default function AdminPatientsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Patient Management System</h2>
          <p className="text-xs text-[#7A7A7A]">Complete hospital patient directory and admissions</p>
        </div>
        <button className="px-5 py-2.5 rounded-2xl text-xs font-bold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}>
          + Admit New Patient
        </button>
      </div>

      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgba(0,0,0,0.06)]">
              {["ID", "Patient Name", "Department", "Assigned Doctor", "Room / Location", "Status", "Insurance"].map((h) => (
                <th key={h} className="text-left text-[10px] text-[#ABABAB] font-bold uppercase pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {allPatients.map((p) => (
              <tr key={p.id} className="border-b border-[rgba(0,0,0,0.04)] last:border-0">
                <td className="py-3 text-xs font-mono">{p.id}</td>
                <td className="py-3 text-xs font-bold">{p.name} <span className="text-[10px] font-normal text-[#7A7A7A]">({p.age}y)</span></td>
                <td className="py-3 text-xs text-[#7A7A7A]">{p.dept}</td>
                <td className="py-3 text-xs font-medium">{p.doctor}</td>
                <td className="py-3 text-xs font-semibold">{p.room}</td>
                <td className="py-3">
                  <span className="text-[9px] px-2 py-0.5 rounded-full font-bold" style={{
                    background: p.status === "Admitted" ? "rgba(255,142,142,0.15)" : p.status === "Outpatient" ? "rgba(167,216,255,0.15)" : "rgba(122,229,130,0.15)",
                    color: p.status === "Admitted" ? "#E06060" : p.status === "Outpatient" ? "#5BA3D9" : "#4CAF50",
                  }}>{p.status}</span>
                </td>
                <td className="py-3 text-xs text-[#7A7A7A]">{p.insurance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
