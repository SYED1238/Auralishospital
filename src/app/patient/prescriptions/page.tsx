"use client";

import { motion } from "framer-motion";
import { generatePrescriptionPDF, PrescriptionData } from "@/lib/pdfGenerator";

const activeMeds = [
  { name: "Aspirin", dose: "75mg", frequency: "Once daily", timing: "After breakfast", doctor: "Dr. James Chen", started: "Jan 6, 2026", duration: "Ongoing", icon: "💊", color: "#D8F200", refills: 3 },
  { name: "Bisoprolol", dose: "5mg", frequency: "Twice daily", timing: "Morning & Evening", doctor: "Dr. James Chen", started: "Feb 16, 2026", duration: "Ongoing", icon: "💉", color: "#A7D8FF", refills: 2 },
  { name: "Atorvastatin", dose: "20mg", frequency: "Once daily", timing: "Before bed", doctor: "Dr. James Chen", started: "Apr 6, 2026", duration: "6 months", icon: "💊", color: "#7AE582", refills: 5 },
];

const pastMeds = [
  { name: "Amlodipine", dose: "5mg", duration: "Jan - Feb 2026", reason: "Switched to Bisoprolol", doctor: "Dr. James Chen" },
  { name: "Omeprazole", dose: "20mg", duration: "Dec 2025", reason: "Course completed", doctor: "Dr. Emily Park" },
];

const prescriptionDemoData: PrescriptionData = {
  rxId: "RX-2026-9402",
  date: "Jul 20, 2026",
  patient: {
    name: "Sarah Sharma",
    age: 34,
    gender: "Female",
    bloodGroup: "O+",
    uhid: "UHID-884920",
    patientId: "P-1042",
    phone: "+91 98765 43210",
    date: "Jul 20, 2026",
  },
  doctor: {
    name: "Dr. James Chen",
    department: "Department of Cardiology",
    qualification: "MD, DM (Cardiology)",
    regNo: "AMC-94821",
  },
  diagnosis: "Hypertension Stage I (Essential) - Well Controlled",
  vitals: {
    bp: "118/76 mmHg",
    pulse: "82 bpm",
    temp: "36.8 °C",
    weight: "68.5 kg",
  },
  medications: [
    { medication: "Aspirin", dosage: "75mg", frequency: "1-0-0", timing: "After breakfast", duration: "Ongoing", instructions: "Take with full glass of water. Do not crush." },
    { medication: "Bisoprolol", dosage: "5mg", frequency: "1-0-1", timing: "Morning & Evening", duration: "Ongoing", instructions: "Monitor pulse rate. Take at consistent times." },
    { medication: "Atorvastatin", dosage: "20mg", frequency: "0-0-1", timing: "Before bed", duration: "6 months", instructions: "Take at bedtime for optimal cholesterol reduction." },
  ],
  generalAdvice: "Maintain low sodium diet (< 2g/day). Perform 30 mins light aerobic exercise daily. Record morning and evening blood pressure log.",
  nextFollowUp: "August 25, 2026 (Cardiology OPD)",
};

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function PrescriptionsPage() {
  const handleDownloadPrescription = () => {
    generatePrescriptionPDF(prescriptionDemoData);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Prescriptions</h2>
          <p className="text-xs text-[#7A7A7A]">Active medications and downloadable e-Prescriptions</p>
        </div>
        <button
          onClick={handleDownloadPrescription}
          className="px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
        >
          <span>📄</span> Download e-Prescription PDF
        </button>
      </motion.div>

      {/* Active Medications */}
      <motion.div variants={item} className="mb-3">
        <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">ACTIVE MEDICATIONS ({activeMeds.length})</p>
      </motion.div>

      <div className="space-y-4 mb-8">
        {activeMeds.map((med) => (
          <motion.div key={med.name} variants={item} className="floating-card p-6" style={{ borderRadius: 28, borderColor: `${med.color}15` }} whileHover={{ y: -4, borderColor: `${med.color}25` }}>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${med.color}12`, border: `1px solid ${med.color}20` }}>{med.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-bold">{med.name}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(122,229,130,0.12)] text-[#4CAF50] font-medium">Active</span>
                </div>
                <p className="text-sm text-[#7A7A7A] mt-0.5">{med.dose} · {med.frequency}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                  {[
                    { label: "Timing", value: med.timing },
                    { label: "Started", value: med.started },
                    { label: "Duration", value: med.duration },
                    { label: "Refills Left", value: String(med.refills) },
                  ].map((d) => (
                    <div key={d.label} className="p-2.5 rounded-xl" style={{ background: "#F5F4F1" }}>
                      <p className="text-[9px] text-[#ABABAB] mb-0.5">{d.label}</p>
                      <p className="text-xs font-medium">{d.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-[rgba(0,0,0,0.06)]">
                  <p className="text-[10px] text-[#7A7A7A]">Prescribed by <span className="font-medium text-[#181818]">{med.doctor}</span></p>
                  <motion.button
                    onClick={handleDownloadPrescription}
                    className="px-4 py-2 rounded-xl text-[11px] font-bold flex items-center gap-1.5"
                    style={{ background: "rgba(216,242,0,0.2)", border: "1px solid rgba(216,242,0,0.4)", color: "#181818" }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span>📄</span> Download Prescription PDF
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Past Medications */}
      <motion.div variants={item}>
        <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">PAST MEDICATIONS</p>
      </motion.div>
      <div className="space-y-3">
        {pastMeds.map((med) => (
          <motion.div key={med.name} variants={item} className="floating-card p-4 flex items-center gap-4 opacity-70" style={{ borderRadius: 20 }} whileHover={{ y: -2, opacity: 1 }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: "#F5F4F1" }}>💊</div>
            <div className="flex-1">
              <p className="text-xs font-medium line-through">{med.name} {med.dose}</p>
              <p className="text-[10px] text-[#ABABAB]">{med.duration} · {med.reason}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
