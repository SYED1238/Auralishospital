"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  generateLabReportPDF,
  PRESET_CBC_REPORT,
  PRESET_LIPID_REPORT,
  PRESET_HBA1C_REPORT,
  PRESET_ECHO_REPORT,
  MedicalReportData,
} from "@/lib/pdfGenerator";

const reports = [
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    type: "Blood Test",
    date: "Jun 15, 2026",
    status: "ready",
    icon: "🧪",
    color: "#7AE582",
    presetData: PRESET_CBC_REPORT,
    results: [
      { test: "Hemoglobin", value: "14.2", unit: "g/dL", ref: "13.5-17.5", status: "normal" },
      { test: "WBC Count", value: "7.2", unit: "x10^3/μL", ref: "4.5-11.0", status: "normal" },
      { test: "Platelets", value: "250", unit: "x10^3/μL", ref: "150-400K", status: "normal" },
      { test: "RBC Count", value: "5.1", unit: "x10^6/μL", ref: "4.5-5.5", status: "normal" },
    ],
  },
  {
    id: 2,
    name: "Lipid Profile & Cardio Assessment",
    type: "Blood Test",
    date: "Jun 15, 2026",
    status: "ready",
    icon: "🩸",
    color: "#A7D8FF",
    presetData: PRESET_LIPID_REPORT,
    results: [
      { test: "Total Cholesterol", value: "192", unit: "mg/dL", ref: "<200", status: "normal" },
      { test: "LDL", value: "118", unit: "mg/dL", ref: "<100", status: "high" },
      { test: "HDL", value: "52", unit: "mg/dL", ref: ">40", status: "normal" },
      { test: "Triglycerides", value: "130", unit: "mg/dL", ref: "<150", status: "normal" },
    ],
  },
  {
    id: 3,
    name: "HbA1c Diabetes Screening",
    type: "Blood Test",
    date: "Jun 15, 2026",
    status: "ready",
    icon: "📊",
    color: "#D8F200",
    presetData: PRESET_HBA1C_REPORT,
    results: [
      { test: "HbA1c", value: "5.5", unit: "%", ref: "<5.7", status: "normal" },
      { test: "Est. Avg Glucose", value: "111", unit: "mg/dL", ref: "<126", status: "normal" },
    ],
  },
  {
    id: 4,
    name: "12-Lead ECG & Echocardiogram",
    type: "Imaging",
    date: "Mar 12, 2026",
    status: "ready",
    icon: "🫀",
    color: "#FF8E8E",
    presetData: PRESET_ECHO_REPORT,
    results: [
      { test: "Ejection Fraction", value: "62", unit: "%", ref: "55-70", status: "normal" },
      { test: "LV Function", value: "Normal", unit: "", ref: "Normal", status: "normal" },
    ],
  },
  {
    id: 5,
    name: "Kidney Function Test (KFT)",
    type: "Blood Test",
    date: "Mar 15, 2026",
    status: "ready",
    icon: "🧪",
    color: "#FFD97A",
    presetData: {
      ...PRESET_CBC_REPORT,
      reportTitle: "Kidney Function Test (KFT) & Electrolytes",
      reportId: "REP-KFT-5510",
      results: [
        { testName: "Serum Creatinine", result: "0.90", unit: "mg/dL", referenceRange: "0.70 - 1.30", status: "NORMAL" as const },
        { testName: "eGFR", result: "95", unit: "mL/min/1.73m2", referenceRange: "> 60 Normal", status: "NORMAL" as const },
        { testName: "Blood Urea Nitrogen (BUN)", result: "14", unit: "mg/dL", referenceRange: "7 - 20", status: "NORMAL" as const },
        { testName: "Serum Sodium", result: "140", unit: "mEq/L", referenceRange: "136 - 145", status: "NORMAL" as const },
        { testName: "Serum Potassium", result: "4.2", unit: "mEq/L", referenceRange: "3.5 - 5.1", status: "NORMAL" as const },
      ],
    },
    results: [
      { test: "Creatinine", value: "0.9", unit: "mg/dL", ref: "0.7-1.3", status: "normal" },
      { test: "eGFR", value: "95", unit: "mL/min", ref: ">60", status: "normal" },
      { test: "BUN", value: "14", unit: "mg/dL", ref: "7-20", status: "normal" },
    ],
  },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function LabReportsPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? reports : reports.filter((r) => r.type === filter);

  const handleDownloadPDF = (reportData?: MedicalReportData, reportTitle?: string) => {
    if (reportData) {
      generateLabReportPDF(reportData);
    } else {
      generateLabReportPDF({
        ...PRESET_CBC_REPORT,
        reportTitle: reportTitle || "Medical Diagnostic Report",
      });
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Lab Reports & Diagnostics</h2>
          <p className="text-xs text-[#7A7A7A]">Download verified hospital-grade PDF reports directly to your device</p>
        </div>
        <button
          onClick={() => handleDownloadPDF(PRESET_CBC_REPORT)}
          className="px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
        >
          <span>📥</span> Download Full Health Summary PDF
        </button>
      </motion.div>

      <motion.div variants={item} className="flex gap-2 mb-6">
        {["All", "Blood Test", "Imaging"].map((f) => (
          <motion.button key={f} onClick={() => setFilter(f)} className="px-3.5 py-1.5 rounded-full text-[11px] font-medium transition-all"
            style={{ background: filter === f ? "rgba(216,242,0,0.15)" : "rgba(0,0,0,0.03)", border: `1px solid ${filter === f ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.06)"}`, color: filter === f ? "#181818" : "#7A7A7A" }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          >{f}</motion.button>
        ))}
      </motion.div>

      <div className="space-y-4">
        {filtered.map((report) => (
          <motion.div key={report.id} variants={item} className="floating-card overflow-hidden" style={{ borderRadius: 28 }} whileHover={{ y: -3 }} layout>
            <div
              className="p-6 cursor-pointer"
              onClick={() => setExpanded(expanded === report.id ? null : report.id)}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: `${report.color}12`, border: `1px solid ${report.color}20` }}>{report.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold">{report.name}</h3>
                    <span className="text-[9px] px-2 py-0.5 rounded-full font-medium capitalize" style={{
                      background: report.status === "ready" ? "rgba(122,229,130,0.12)" : "rgba(255,217,122,0.12)",
                      color: report.status === "ready" ? "#4CAF50" : "#D4A017",
                    }}>{report.status === "ready" ? "✓ Verified & Signed" : "⏳ Processing"}</span>
                  </div>
                  <p className="text-[11px] text-[#7A7A7A] mt-0.5">{report.type} · Issued: {report.date}</p>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-0 pt-3 sm:pt-0 border-[rgba(0,0,0,0.06)]">
                  {report.status === "ready" && (
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadPDF(report.presetData, report.name);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                      style={{ background: "rgba(216,242,0,0.2)", border: "1px solid rgba(216,242,0,0.4)", color: "#181818" }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>📥</span> Download PDF
                    </motion.button>
                  )}
                  <motion.span className="text-xs text-[#ABABAB]" animate={{ rotate: expanded === report.id ? 180 : 0 }}>▾</motion.span>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {expanded === report.id && report.results.length > 0 && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                  <div className="px-6 pb-6">
                    <div className="border-t border-[rgba(0,0,0,0.06)] pt-4 overflow-x-auto hide-scrollbar">
                      <table className="w-full min-w-[500px]">
                        <thead>
                          <tr>
                            {["Test Parameter", "Observed Result", "Reference Range", "Status"].map((h) => (
                              <th key={h} className="text-left text-[10px] text-[#ABABAB] font-bold uppercase pb-2 pr-4">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {report.results.map((r) => (
                            <tr key={r.test} className="border-t border-[rgba(0,0,0,0.04)]">
                              <td className="py-2.5 text-xs font-medium pr-4">{r.test}</td>
                              <td className="py-2.5 text-xs font-bold pr-4">{r.value} <span className="text-[#ABABAB] font-normal">{r.unit}</span></td>
                              <td className="py-2.5 text-[11px] text-[#7A7A7A] pr-4">{r.ref}</td>
                              <td className="py-2.5">
                                <span className="text-[9px] px-2 py-0.5 rounded-full font-bold capitalize" style={{
                                  background: r.status === "normal" ? "rgba(122,229,130,0.12)" : "rgba(255,142,142,0.12)",
                                  color: r.status === "normal" ? "#4CAF50" : "#E06060",
                                }}>{r.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
