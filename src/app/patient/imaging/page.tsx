"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const scans = [
  { id: 1, name: "Chest X-Ray", type: "xray", date: "Mar 5, 2026", status: "Normal", icon: "📷", color: "#A7D8FF", findings: "No active cardiopulmonary disease. Heart size normal. Clear lung fields." },
  { id: 2, name: "Echocardiogram", type: "echo", date: "Mar 12, 2026", status: "Normal", icon: "🫀", color: "#FF8E8E", findings: "EF 62%. Normal LV wall motion. No valvular abnormalities. No pericardial effusion." },
  { id: 3, name: "CT Angiography", type: "ct", date: "Feb 20, 2026", status: "Reviewed", icon: "🔬", color: "#D8F200", findings: "No significant coronary artery disease. Mild calcification in LAD. Follow-up recommended." },
  { id: 4, name: "Cardiac MRI", type: "mri", date: "Jul 10, 2026", status: "Pending", icon: "🧲", color: "#7AE582", findings: "" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function ImagingPage() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="mb-6">
        <h2 className="text-xl font-bold mb-1">Medical Imaging</h2>
        <p className="text-xs text-[#7A7A7A]">View and compare your diagnostic imaging studies</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Scan List */}
        <div className="lg:col-span-5 space-y-3">
          {scans.map((scan) => (
            <motion.div key={scan.id} variants={item} className="floating-card p-5 cursor-pointer" style={{ borderRadius: 24, borderColor: selected === scan.id ? `${scan.color}30` : undefined }}
              onClick={() => setSelected(scan.id)} whileHover={{ y: -3, borderColor: `${scan.color}25` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: `${scan.color}12` }}>{scan.icon}</div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{scan.name}</h3>
                  <p className="text-[10px] text-[#7A7A7A]">{scan.date}</p>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded-full font-medium" style={{
                  background: scan.status === "Pending" ? "rgba(255,217,122,0.12)" : "rgba(122,229,130,0.12)",
                  color: scan.status === "Pending" ? "#D4A017" : "#4CAF50",
                }}>{scan.status}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Viewer */}
        <motion.div variants={item} className="lg:col-span-7 floating-card p-6" style={{ borderRadius: 28, minHeight: 400 }}>
          {selected ? (() => {
            const scan = scans.find((s) => s.id === selected);
            if (!scan) return null;
            return (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold">{scan.name}</h3>
                  <div className="flex gap-2">
                    <motion.button className="px-3 py-1.5 rounded-xl text-[11px] font-medium" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }} whileHover={{ scale: 1.05 }}>🔍 Zoom</motion.button>
                    <motion.button className="px-3 py-1.5 rounded-xl text-[11px] font-medium" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }} whileHover={{ scale: 1.05 }}>📐 Compare</motion.button>
                    <motion.button className="px-3 py-1.5 rounded-xl text-[11px] font-medium" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }} whileHover={{ scale: 1.05 }}>📥 Download</motion.button>
                  </div>
                </div>
                {/* Image Placeholder */}
                <div className="w-full aspect-[4/3] rounded-2xl flex flex-col items-center justify-center mb-4" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.03), rgba(0,0,0,0.06))", border: "1px solid rgba(0,0,0,0.06)" }}>
                  <span className="text-6xl mb-3">{scan.icon}</span>
                  <p className="text-sm font-semibold">{scan.name}</p>
                  <p className="text-xs text-[#7A7A7A] mt-1">{scan.date}</p>
                  {scan.status === "Pending" && <p className="text-xs text-[#D4A017] mt-2">⏳ Awaiting results...</p>}
                </div>
                {scan.findings && (
                  <div className="p-4 rounded-2xl" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}>
                    <p className="text-[11px] text-[#7A7A7A] font-medium mb-1">FINDINGS</p>
                    <p className="text-xs leading-relaxed">{scan.findings}</p>
                  </div>
                )}
              </div>
            );
          })() : (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <span className="text-5xl mb-4">🔬</span>
              <h3 className="text-lg font-bold mb-2">Select a Scan</h3>
              <p className="text-xs text-[#7A7A7A]">Choose a scan from the list to view details</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
