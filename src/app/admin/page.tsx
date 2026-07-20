"use client";

import { motion } from "framer-motion";

export default function AdminHomePage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Top Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Today's Patients", value: "342", change: "+14%", color: "#A7D8FF" },
          { label: "Today's Revenue", value: "$128.5K", change: "+22%", color: "#7AE582" },
          { label: "Bed Occupancy", value: "84%", change: "168/200 Occupied", color: "#D8F200" },
          { label: "Emergency Cases", value: "14 Active", change: "Level 1 Trauma", color: "#FF8E8E" },
        ].map((card) => (
          <motion.div key={card.label} className="floating-card p-5" style={{ borderRadius: 24 }} whileHover={{ y: -4 }}>
            <p className="text-[10px] text-[#7A7A7A] font-bold tracking-wide uppercase">{card.label}</p>
            <h2 className="text-3xl font-bold mt-1 tracking-tight">{card.value}</h2>
            <span className="text-[10px] font-semibold mt-2 inline-block px-2 py-0.5 rounded-full" style={{ background: `${card.color}20`, color: "#181818" }}>
              {card.change}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Grid of Real-time Command Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ICU & OR Command */}
        <div className="lg:col-span-8 floating-card p-6" style={{ borderRadius: 28 }}>
          <h3 className="text-sm font-bold mb-4">Real-time ICU & Operation Theatre Monitor</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { unit: "OR-01", status: "In Surgery", doc: "Dr. Chen", proc: "CABG" },
              { unit: "OR-02", status: "Pre-Op Prep", doc: "Dr. Kim", proc: "Brain Mapping" },
              { unit: "OR-03", status: "Available", doc: "-", proc: "Sanitized" },
              { unit: "OR-04", status: "In Surgery", doc: "Dr. Ross", proc: "Robotic Knee" },
            ].map((or) => (
              <div key={or.unit} className="p-4 rounded-2xl" style={{ background: "#F5F4F1" }}>
                <span className="text-xs font-bold">{or.unit}</span>
                <p className="text-[11px] font-semibold text-[#FF8E8E] mt-1">{or.status}</p>
                <p className="text-[10px] text-[#7A7A7A] mt-1">{or.doc} · {or.proc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Live Ambulance Fleet */}
        <div className="lg:col-span-4 floating-card p-6" style={{ borderRadius: 28 }}>
          <h3 className="text-sm font-bold mb-4">Ambulance Dispatch</h3>
          <div className="space-y-3">
            {[
              { id: "AMB-01", status: "En Route to ER", eta: "4 mins", code: "Red" },
              { id: "AMB-02", status: "At Scene", eta: "12 mins", code: "Yellow" },
              { id: "AMB-03", status: "Stationed", eta: "Ready", code: "Green" },
            ].map((amb) => (
              <div key={amb.id} className="p-3 rounded-2xl flex items-center justify-between" style={{ background: "#F5F4F1" }}>
                <div>
                  <span className="text-xs font-bold">{amb.id}</span>
                  <p className="text-[10px] text-[#7A7A7A]">{amb.status}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{
                  background: amb.code === "Red" ? "rgba(255,142,142,0.2)" : "rgba(122,229,130,0.2)",
                  color: amb.code === "Red" ? "#E06060" : "#4CAF50",
                }}>{amb.eta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
