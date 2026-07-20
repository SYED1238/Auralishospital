"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const patientsList = [
  { id: "P-1042", name: "Sarah Sharma", age: 34, gender: "Female", condition: "Hypertension Stage I", lastVisit: "Jun 28, 2026", status: "Stable", bp: "118/76", hr: 82, aiDiagnosis: "98.4% Confidence: Response to Beta-Blockers Excellent" },
  { id: "P-1089", name: "Robert Vance", age: 58, gender: "Male", condition: "Post-CABG Recovery", lastVisit: "Jul 12, 2026", status: "Monitoring", bp: "128/82", hr: 74, aiDiagnosis: "96.1% Confidence: Normal Graft Patency" },
  { id: "P-1120", name: "Elena Rostova", age: 45, gender: "Female", condition: "Arrhythmia", lastVisit: "Jul 18, 2026", status: "Action Required", bp: "135/88", hr: 94, aiDiagnosis: "91.8% Confidence: Paroxysmal Atrial Fibrillation" },
  { id: "P-1145", name: "Marcus Brody", age: 62, gender: "Male", condition: "Aortic Stenosis", lastVisit: "Jul 19, 2026", status: "Critical", bp: "142/90", hr: 88, aiDiagnosis: "99.0% Confidence: Severe Calcification, TAVR Recommended" },
];

export default function DoctorPatientsPage() {
  const [selected, setSelected] = useState(patientsList[0]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Patient Roster</h2>
          <p className="text-xs text-[#7A7A7A]">Active cardiology patients under your care</p>
        </div>
        <input type="text" placeholder="Search patient name or ID..." className="px-4 py-2 rounded-xl text-xs outline-none w-64" style={{ background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.06)" }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Patient List */}
        <div className="lg:col-span-5 space-y-3">
          {patientsList.map((p) => (
            <motion.div
              key={p.id}
              onClick={() => setSelected(p)}
              className="floating-card p-4 cursor-pointer"
              style={{ borderRadius: 20, borderColor: selected.id === p.id ? "rgba(255,142,142,0.3)" : undefined }}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-bold">{p.name}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{
                  background: p.status === "Stable" ? "rgba(122,229,130,0.15)" : p.status === "Monitoring" ? "rgba(167,216,255,0.15)" : "rgba(255,142,142,0.15)",
                  color: p.status === "Stable" ? "#4CAF50" : p.status === "Monitoring" ? "#5BA3D9" : "#E06060",
                }}>{p.status}</span>
              </div>
              <p className="text-[11px] text-[#7A7A7A]">{p.id} · {p.age}y {p.gender} · {p.condition}</p>
            </motion.div>
          ))}
        </div>

        {/* Selected Patient Details */}
        <div className="lg:col-span-7 floating-card p-6" style={{ borderRadius: 28 }}>
          <div className="flex items-start justify-between mb-6">
            <div>
              <span className="text-[10px] text-[#ABABAB] font-mono">{selected.id}</span>
              <h2 className="text-xl font-bold">{selected.name}</h2>
              <p className="text-xs text-[#7A7A7A]">{selected.age} years old · {selected.gender} · Primary: {selected.condition}</p>
            </div>
            <button className="px-4 py-2 rounded-xl text-xs font-semibold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}>
              + Add Clinical Note
            </button>
          </div>

          {/* AI Clinical Diagnosis Card */}
          <div className="p-4 rounded-2xl mb-6" style={{ background: "linear-gradient(135deg, rgba(216,242,0,0.08), rgba(167,216,255,0.04))", border: "1px solid rgba(216,242,0,0.2)" }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm">✦</span>
              <span className="text-xs font-bold text-[#181818]">AI Diagnostic Assistant</span>
            </div>
            <p className="text-xs leading-relaxed text-[#3A3A3A] font-medium">{selected.aiDiagnosis}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl" style={{ background: "#F5F4F1" }}>
              <span className="text-[10px] text-[#7A7A7A]">Latest Blood Pressure</span>
              <p className="text-lg font-bold mt-1">{selected.bp} <span className="text-xs font-normal text-[#ABABAB]">mmHg</span></p>
            </div>
            <div className="p-4 rounded-2xl" style={{ background: "#F5F4F1" }}>
              <span className="text-[10px] text-[#7A7A7A]">Heart Rate</span>
              <p className="text-lg font-bold mt-1">{selected.hr} <span className="text-xs font-normal text-[#ABABAB]">bpm</span></p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
