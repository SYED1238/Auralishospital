"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const appointments = [
  { id: 1, doctor: "Dr. James Chen", dept: "Cardiology", type: "Check-up", date: "Jul 25, 2026", time: "10:00 AM", status: "confirmed", color: "#A7D8FF", avatar: "👨‍⚕️" },
  { id: 2, doctor: "Dr. Sarah Kim", dept: "Neurology", type: "Follow-up", date: "Aug 3, 2026", time: "02:30 PM", status: "confirmed", color: "#D8F200", avatar: "👩‍⚕️" },
  { id: 3, doctor: "Dr. Anna White", dept: "Dental", type: "Cleaning", date: "Aug 15, 2026", time: "11:00 AM", status: "pending", color: "#7AE582", avatar: "👩‍⚕️" },
];

const pastAppointments = [
  { doctor: "Dr. James Chen", dept: "Cardiology", type: "ECG Test", date: "Jun 28, 2026", status: "completed", color: "#A7D8FF" },
  { doctor: "Dr. James Chen", dept: "Cardiology", type: "Follow-up", date: "May 10, 2026", status: "completed", color: "#A7D8FF" },
  { doctor: "Dr. Michael Ross", dept: "Orthopedics", type: "Consultation", date: "Apr 22, 2026", status: "completed", color: "#D8F200" },
  { doctor: "Dr. James Chen", dept: "Cardiology", type: "Initial Visit", date: "Jan 5, 2026", status: "completed", color: "#A7D8FF" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function AppointmentsPage() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Appointments</h2>
          <p className="text-xs text-[#7A7A7A]">Manage your upcoming and past appointments</p>
        </div>
        <motion.button className="px-5 py-2.5 rounded-2xl text-xs font-semibold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          + Book New
        </motion.button>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={item} className="flex gap-1 p-1 rounded-2xl mb-6 w-fit" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}>
        {(["upcoming", "past"] as const).map((t) => (
          <motion.button key={t} onClick={() => setTab(t)} className="px-5 py-2 rounded-xl text-xs font-medium capitalize transition-all"
            style={{ background: tab === t ? "#FFFFFF" : "transparent", color: tab === t ? "#181818" : "#7A7A7A", boxShadow: tab === t ? "0 2px 8px rgba(0,0,0,0.06)" : "none" }}
          >{t} {t === "upcoming" ? `(${appointments.length})` : `(${pastAppointments.length})`}</motion.button>
        ))}
      </motion.div>

      {tab === "upcoming" ? (
        <div className="space-y-4">
          {appointments.map((appt) => (
            <motion.div key={appt.id} variants={item} className="floating-card p-6" style={{ borderRadius: 28 }} whileHover={{ y: -4 }}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: `${appt.color}12` }}>{appt.avatar}</div>
                  <div>
                    <h3 className="text-sm font-bold">{appt.doctor}</h3>
                    <p className="text-[11px] text-[#7A7A7A]">{appt.dept} · {appt.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-semibold">{appt.date}</p>
                    <p className="text-xs text-[#7A7A7A]">{appt.time}</p>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full font-medium capitalize" style={{
                    background: appt.status === "confirmed" ? "rgba(122,229,130,0.15)" : "rgba(255,217,122,0.15)",
                    color: appt.status === "confirmed" ? "#4CAF50" : "#D4A017",
                  }}>{appt.status}</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)] flex gap-2">
                <motion.button className="flex-1 py-2 rounded-xl text-[11px] font-medium" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }} whileHover={{ scale: 1.02 }}>Reschedule</motion.button>
                <motion.button className="flex-1 py-2 rounded-xl text-[11px] font-medium text-[#FF8E8E]" style={{ background: "rgba(255,142,142,0.08)", border: "1px solid rgba(255,142,142,0.1)" }} whileHover={{ scale: 1.02 }}>Cancel</motion.button>
                <motion.button className="flex-1 py-2 rounded-xl text-[11px] font-bold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }} whileHover={{ scale: 1.02 }}>Join Video</motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {pastAppointments.map((appt, i) => (
            <motion.div key={i} variants={item} className="floating-card p-4 flex items-center gap-4" style={{ borderRadius: 20 }} whileHover={{ y: -2 }}>
              <div className="w-2 h-8 rounded-full" style={{ background: appt.color }} />
              <div className="flex-1">
                <p className="text-xs font-semibold">{appt.doctor}</p>
                <p className="text-[10px] text-[#ABABAB]">{appt.dept} · {appt.type}</p>
              </div>
              <span className="text-xs text-[#7A7A7A]">{appt.date}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(122,229,130,0.12)] text-[#4CAF50] font-medium">✓ {appt.status}</span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
