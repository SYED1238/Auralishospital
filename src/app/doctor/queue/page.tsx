"use client";

import { motion } from "framer-motion";

const queue = [
  { token: "#01", patient: "Sarah Sharma", time: "09:30 AM", wait: "5 mins", triage: "Normal", complaint: "Routine Hypertension Check" },
  { token: "#02", patient: "Marcus Brody", time: "10:00 AM", wait: "25 mins", triage: "High", complaint: "Chest Tightness & Shortness of Breath" },
  { token: "#03", patient: "Elena Rostova", time: "10:30 AM", wait: "45 mins", triage: "Moderate", complaint: "Palpitations" },
];

export default function DoctorQueuePage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Live Patient Queue</h2>
        <p className="text-xs text-[#7A7A7A]">OPD Room 402 · Real-time patient waiting list</p>
      </div>

      <div className="space-y-4">
        {queue.map((item) => (
          <motion.div key={item.token} className="floating-card p-6 flex items-center justify-between" style={{ borderRadius: 24 }} whileHover={{ y: -3 }}>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-base" style={{ background: "rgba(216,242,0,0.15)", color: "#181818" }}>
                {item.token}
              </div>
              <div>
                <h3 className="text-base font-bold">{item.patient}</h3>
                <p className="text-xs text-[#7A7A7A] mt-0.5">{item.complaint}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <span className="text-xs font-semibold">{item.time}</span>
                <p className="text-[10px] text-[#ABABAB]">Wait time: {item.wait}</p>
              </div>
              <button className="px-5 py-2.5 rounded-2xl text-xs font-bold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}>
                Call Patient →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
