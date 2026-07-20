"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  generateLabReportPDF,
  generatePrescriptionPDF,
  PRESET_LIPID_REPORT,
  PRESET_ECHO_REPORT,
  PRESET_CBC_REPORT,
  PRESET_HBA1C_REPORT,
  PrescriptionData,
} from "@/lib/pdfGenerator";

interface TimelineItem {
  id: string;
  month: string;
  date: string;
  year: string;
  type: "visit" | "lab" | "prescription" | "imaging" | "ecg" | "vitals";
  title: string;
  subtitle: string;
  summary: string;
  doctor: string;
  status: "completed" | "in-progress" | "upcoming";
  badgeText?: string;
  color: string;
  icon: string;
  details: {
    notes: string;
    vitals?: string;
    metrics?: { name: string; value: string; unit?: string; status?: string }[];
    medications?: { name: string; dose: string; freq: string }[];
    imagingUrl?: string;
  };
  pdfType?: "lab" | "rx" | "echo";
}

const timelineData: TimelineItem[] = [
  {
    id: "evt-01",
    month: "Jan 2026",
    date: "Jan 05, 2026",
    year: "2026",
    type: "visit",
    title: "Initial Cardiology Consultation",
    subtitle: "Outpatient Department • Clinic Room 402",
    summary: "Comprehensive cardiovascular evaluation following mild exertional fatigue.",
    doctor: "Dr. James Chen (Cardiology)",
    status: "completed",
    color: "#A7D8FF",
    icon: "👨‍⚕️",
    details: {
      notes: "Patient presenting with occasional headaches and elevated resting blood pressure (130/85 mmHg). Initial diagnosis: Stage I Primary Hypertension. Cardiac auscultation normal S1/S2 without murmurs.",
      vitals: "BP: 130/85 mmHg | HR: 78 bpm | Weight: 64 kg | BMI: 22.4",
      medications: [{ name: "Aspirin", dose: "75mg", freq: "Once daily post meal" }],
    },
    pdfType: "rx",
  },
  {
    id: "evt-02",
    month: "Jan 2026",
    date: "Jan 05, 2026",
    year: "2026",
    type: "lab",
    title: "Baseline Comprehensive Blood Panel",
    subtitle: "Central Pathology Lab • Sample #B-9042",
    summary: "CBC, Lipid Profile, Liver Function & Renal Panel completed.",
    doctor: "Dr. James Chen",
    status: "completed",
    badgeText: "Report Available",
    color: "#7AE582",
    icon: "🧪",
    details: {
      notes: "Lipid panel shows borderline total cholesterol (218 mg/dL) and LDL (142 mg/dL). Hemogram and renal parameters are strictly within normal physiological limits.",
      metrics: [
        { name: "Total Cholesterol", value: "218", unit: "mg/dL", status: "HIGH" },
        { name: "LDL Cholesterol", value: "142", unit: "mg/dL", status: "ELEVATED" },
        { name: "HDL Cholesterol", value: "48", unit: "mg/dL", status: "NORMAL" },
        { name: "Hemoglobin", value: "14.2", unit: "g/dL", status: "NORMAL" },
      ],
    },
    pdfType: "lab",
  },
  {
    id: "evt-03",
    month: "Feb 2026",
    date: "Feb 10, 2026",
    year: "2026",
    type: "ecg",
    title: "12-Lead Electrocardiogram (ECG)",
    subtitle: "Cardiac Diagnostics Suite",
    summary: "Resting 12-lead ECG recording & automated rhythm analysis.",
    doctor: "Dr. James Chen",
    status: "completed",
    badgeText: "Normal Sinus",
    color: "#FF8E8E",
    icon: "💓",
    details: {
      notes: "Normal Sinus Rhythm. Heart rate 78 bpm. PR interval 0.16s, QRS duration 0.08s, QTc 410ms. No ST-T wave abnormalities, no signs of chamber hypertrophy.",
      vitals: "HR: 78 bpm | Rhythm: Sinus | Axis: Normal (+45°)",
    },
  },
  {
    id: "evt-04",
    month: "Feb 2026",
    date: "Feb 16, 2026",
    year: "2026",
    type: "prescription",
    title: "Bisoprolol Anti-Hypertensive Therapy",
    subtitle: "Pharmacy Order #RX-8849",
    summary: "Beta-blocker added to regimen for optimal blood pressure control.",
    doctor: "Dr. James Chen",
    status: "completed",
    color: "#D8F200",
    icon: "💊",
    details: {
      notes: "Bisoprolol Fumarate 5mg orally twice daily. Patient instructed to monitor pulse rate and log morning BP daily.",
      medications: [
        { name: "Bisoprolol Fumarate", dose: "5mg", freq: "1 tablet Twice Daily (Morning & Night)" },
        { name: "Aspirin", dose: "75mg", freq: "1 tablet Once Daily (After Dinner)" },
      ],
    },
    pdfType: "rx",
  },
  {
    id: "evt-05",
    month: "Mar 2026",
    date: "Mar 08, 2026",
    year: "2026",
    type: "vitals",
    title: "Follow-up BP Check & Response Review",
    subtitle: "Outpatient Cardiology",
    summary: "Blood pressure lowered to 122/78 mmHg after 3 weeks of therapy.",
    doctor: "Dr. James Chen",
    status: "completed",
    badgeText: "-8 mmHg Drop",
    color: "#4CAF50",
    icon: "🫀",
    details: {
      notes: "Excellent response to Bisoprolol. Patient reports zero dizziness or side effects. Morning BP averaging 122/78 mmHg.",
      vitals: "BP: 122/78 mmHg | HR: 72 bpm | Weight: 63.8 kg",
    },
  },
  {
    id: "evt-06",
    month: "Mar 2026",
    date: "Mar 12, 2026",
    year: "2026",
    type: "imaging",
    title: "Transthoracic Echocardiogram (Echo)",
    subtitle: "Advanced Medical Imaging Center",
    summary: "Color Doppler & 2D echocardiography scan of cardiac structures.",
    doctor: "Dr. Elena Rostova (Radiology)",
    status: "completed",
    badgeText: "LVEF 62%",
    color: "#A7D8FF",
    icon: "🔬",
    details: {
      notes: "Normal left ventricular cavity size and systolic function (EF 62%). No regional wall motion abnormalities. Normal mitral & aortic Doppler flow pattern.",
      vitals: "LVEF: 62% | IVSd: 0.95cm | LVIDd: 4.5cm",
      imagingUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80",
    },
    pdfType: "echo",
  },
  {
    id: "evt-07",
    month: "Apr 2026",
    date: "Apr 05, 2026",
    year: "2026",
    type: "vitals",
    title: "Target Blood Pressure Milestone Reached",
    subtitle: "Hypertension Care Management",
    summary: "Blood Pressure reduced to optimal 118/76 mmHg target.",
    doctor: "Dr. James Chen",
    status: "completed",
    badgeText: "Target Reached",
    color: "#7AE582",
    icon: "🎯",
    details: {
      notes: "Target blood pressure reached (<120/80 mmHg). Combined therapy is well tolerated. Clinical goal achieved for hypertension management.",
      vitals: "BP: 118/76 mmHg | HR: 68 bpm | SpO2: 99%",
    },
  },
  {
    id: "evt-08",
    month: "Apr 2026",
    date: "Apr 06, 2026",
    year: "2026",
    type: "prescription",
    title: "Atorvastatin Statin Therapy",
    subtitle: "Preventive Cardiology Regimen",
    summary: "Lipid-lowering statin therapy prescribed to achieve target LDL < 100 mg/dL.",
    doctor: "Dr. James Chen",
    status: "completed",
    color: "#FFD97A",
    icon: "📋",
    details: {
      notes: "Atorvastatin 20mg once daily at bedtime. Target LDL reduction > 30%. Re-check lipid profile in 8 weeks.",
      medications: [
        { name: "Atorvastatin", dose: "20mg", freq: "1 tablet at Bedtime" },
        { name: "Bisoprolol Fumarate", dose: "5mg", freq: "1 tablet Twice Daily" },
      ],
    },
    pdfType: "rx",
  },
  {
    id: "evt-09",
    month: "May 2026",
    date: "May 12, 2026",
    year: "2026",
    type: "ecg",
    title: "Treadmill Exercise Stress Test",
    subtitle: "Exercise Physiology Lab",
    summary: "Bruce protocol exercise stress ECG to evaluate coronary reserve.",
    doctor: "Dr. James Chen",
    status: "completed",
    badgeText: "Negative for Ischemia",
    color: "#7AE582",
    icon: "🏃‍♀️",
    details: {
      notes: "Completed 10 minutes 30 seconds of Bruce Protocol (11.2 METS). Achieved 95% of maximum predicted heart rate (162 bpm). No ST-segment depression or chest pain.",
      vitals: "Max HR: 162 bpm | Max BP: 154/82 mmHg | METS: 11.2",
    },
  },
  {
    id: "evt-10",
    month: "Jun 2026",
    date: "Jun 15, 2026",
    year: "2026",
    type: "lab",
    title: "Mid-Year Comprehensive Lab Review",
    subtitle: "Central Pathology Lab",
    summary: "Lipid Profile & HbA1c review following 10 weeks of statin therapy.",
    doctor: "Dr. James Chen",
    status: "completed",
    badgeText: "LDL ↓ 17%",
    color: "#7AE582",
    icon: "🧪",
    details: {
      notes: "Total cholesterol dropped from 218 to 192 mg/dL. LDL reduced to 118 mg/dL. HbA1c is 5.5% (normal). Liver enzymes normal.",
      metrics: [
        { name: "Total Cholesterol", value: "192", unit: "mg/dL", status: "NORMAL" },
        { name: "LDL Cholesterol", value: "118", unit: "mg/dL", status: "IMPROVED" },
        { name: "HbA1c", value: "5.5", unit: "%", status: "NORMAL" },
      ],
    },
    pdfType: "lab",
  },
  {
    id: "evt-11",
    month: "Jun 2026",
    date: "Jun 28, 2026",
    year: "2026",
    type: "visit",
    title: "6-Month Comprehensive Review Visit",
    subtitle: "Cardiology Suite",
    summary: "Semi-annual milestone review with Dr. James Chen.",
    doctor: "Dr. James Chen",
    status: "completed",
    color: "#A7D8FF",
    icon: "👨‍⚕️",
    details: {
      notes: "Overall progress is exemplary. Patient adherence is 98%. Hypertension fully controlled. Risk factors significantly mitigated.",
      vitals: "BP: 118/76 mmHg | HR: 70 bpm | Weight: 63.5 kg",
    },
  },
  {
    id: "evt-12",
    month: "Jul 2026",
    date: "Jul 10, 2026",
    year: "2026",
    type: "imaging",
    title: "High-Resolution Cardiac MRI Scan",
    subtitle: "Radiology Center • Room 102",
    summary: "Scheduled 3T Cardiac MRI for detailed myocardial perfusion mapping.",
    doctor: "Dr. Elena Rostova",
    status: "upcoming",
    badgeText: "Scheduled",
    color: "#5BA3D9",
    icon: "🔬",
    details: {
      notes: "Scheduled appointment for July 10, 2026 at 09:30 AM. Fasting required 4 hours prior.",
    },
  },
];

const categoryFilters = [
  { label: "All Events", type: "all" },
  { label: "Doctor Visits", type: "visit" },
  { label: "Prescriptions", type: "prescription" },
  { label: "Lab Reports", type: "lab" },
  { label: "Imaging Scans", type: "imaging" },
  { label: "ECG & Vitals", type: "vitals" },
];

const monthFilters = ["All Months", "Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026", "Jul 2026"];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function TreatmentTimelinePage() {
  const [selectedMonth, setSelectedMonth] = useState("All Months");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>("evt-02");
  const [modalItem, setModalItem] = useState<TimelineItem | null>(null);

  // Filtering
  const filteredEvents = timelineData.filter((evt) => {
    const monthMatch = selectedMonth === "All Months" || evt.month === selectedMonth;
    const catMatch =
      selectedCategory === "all" ||
      evt.type === selectedCategory ||
      (selectedCategory === "vitals" && (evt.type === "ecg" || evt.type === "vitals"));
    return monthMatch && catMatch;
  });

  const handleDownloadPDF = (evt: TimelineItem) => {
    if (evt.pdfType === "lab") {
      generateLabReportPDF(PRESET_LIPID_REPORT);
    } else if (evt.pdfType === "echo") {
      generateLabReportPDF(PRESET_ECHO_REPORT);
    } else if (evt.pdfType === "rx") {
      const rxData: PrescriptionData = {
        rxId: "RX-8849-2026",
        date: evt.date,
        patient: {
          name: "Sarah Sharma",
          age: 34,
          gender: "Female",
          bloodGroup: "O+",
          uhid: "UHID-884920",
          patientId: "P-1042",
          phone: "+91 98765 43210",
          date: evt.date,
        },
        doctor: {
          name: evt.doctor,
          department: "Department of Cardiology",
          qualification: "MD, DM (Cardiology), FACC",
          regNo: "AMC-94821",
        },
        diagnosis: "Stage I Primary Hypertension & Hyperlipidemia",
        vitals: {
          bp: "118/76 mmHg",
          pulse: "70 bpm",
          temp: "98.4 °F",
          weight: "63.5 kg",
        },
        medications: evt.details.medications
          ? evt.details.medications.map((m) => ({
              medication: m.name,
              dosage: m.dose,
              frequency: m.freq,
              timing: "After meals",
              duration: "90 Days",
              instructions: "Follow daily schedule",
            }))
          : [
              { medication: "Bisoprolol Fumarate", dosage: "5mg", frequency: "Twice Daily", timing: "After meals", duration: "90 Days", instructions: "Monitor morning BP" },
              { medication: "Atorvastatin", dosage: "20mg", frequency: "Once Daily", timing: "At Bedtime", duration: "90 Days", instructions: "Take with water" },
            ],
        generalAdvice: "Maintain low sodium diet (<2g/day). Engage in 30 minutes of aerobic walking daily.",
        nextFollowUp: "Jul 20, 2026",
      };
      generatePrescriptionPDF(rxData);
    } else {
      generateLabReportPDF(PRESET_CBC_REPORT);
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="space-y-6 max-w-[1300px] mx-auto">
      {/* Page Title Header */}
      <motion.div variants={item} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[rgba(216,242,0,0.15)] text-[#8B8B00] border border-[rgba(216,242,0,0.3)] mb-2">
            <span>◎</span> Patient Portal • Personal Health Timeline
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Treatment Timeline & Journey</h1>
          <p className="text-xs text-[#7A7A7A] mt-1">
            Your connected medical history — track doctor consultations, lab results, prescriptions, vitals, and health improvements.
          </p>
        </div>
        <motion.button
          onClick={() => generateLabReportPDF(PRESET_LIPID_REPORT)}
          className="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>📥</span> Download Full Timeline PDF
        </motion.button>
      </motion.div>

      {/* Patient Profile & Care Plan Summary Card */}
      <motion.div
        variants={item}
        className="p-6 rounded-3xl floating-card"
        style={{
          background: "linear-gradient(135deg, #FFFFFF 0%, #FAFAFA 100%)",
          border: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #EFECE8, #E5E2DD)", border: "2px solid rgba(216,242,0,0.5)" }}
            >
              👩
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-bold">Sarah Sharma</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[rgba(122,229,130,0.15)] text-[#4CAF50]">
                  Active Patient
                </span>
              </div>
              <p className="text-xs text-[#7A7A7A] mt-0.5">
                UHID: <span className="font-mono font-semibold text-[#181818]">UHID-884920</span> • Cardiology Care Plan • Attending: <span className="font-semibold text-[#181818]">Dr. James Chen</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto text-center">
            <div className="p-3 rounded-2xl bg-[#F5F4F1]">
              <span className="text-[10px] text-[#7A7A7A] block">HEALTH SCORE</span>
              <span className="text-base font-bold text-[#4CAF50]">92 / 100</span>
              <span className="text-[9px] text-[#4CAF50] block">+8 pts since Jan</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F4F1]">
              <span className="text-[10px] text-[#7A7A7A] block">ACTIVE MEDS</span>
              <span className="text-base font-bold">3 Drugs</span>
              <span className="text-[9px] text-[#7A7A7A] block">100% Compliance</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F4F1]">
              <span className="text-[10px] text-[#7A7A7A] block">BLOOD PRESSURE</span>
              <span className="text-base font-bold text-[#4CAF50]">118/76</span>
              <span className="text-[9px] text-[#4CAF50] block">On Target</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F4F1]">
              <span className="text-[10px] text-[#7A7A7A] block">TOTAL MILESTONES</span>
              <span className="text-base font-bold">12 Completed</span>
              <span className="text-[9px] text-[#7A7A7A] block">1 Upcoming</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI Clinical Treatment Summary Banner */}
      <motion.div
        variants={item}
        className="p-5 rounded-2xl relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(216,242,0,0.12), rgba(167,216,255,0.12))",
          border: "1px solid rgba(216,242,0,0.3)",
        }}
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-sm flex-shrink-0 shadow-sm">
            ✦
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-[#181818]">AI Clinical Treatment Summary</h3>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#7A7A7A] font-semibold">Updated 2 days ago</span>
            </div>
            <p className="text-xs text-[#444444] mt-1 leading-relaxed">
              Blood pressure has successfully decreased from <strong className="text-[#181818]">130/85 mmHg</strong> to <strong className="text-[#4CAF50]">118/76 mmHg</strong> following 5mg Bisoprolol therapy. Lipid profile shows a <strong className="text-[#4CAF50]">17% drop in LDL cholesterol</strong> (142 → 118 mg/dL) after 10 weeks of Atorvastatin. Cardiac ejection fraction is healthy at <strong className="text-[#181818]">62%</strong>. Next scheduled milestone: 3T Cardiac MRI scan on July 10, 2026.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Health Improvements & Vitals Trends Widget */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* BP Trend */}
        <div className="floating-card p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold">Blood Pressure Progress</span>
            <span className="text-[10px] font-bold text-[#4CAF50] bg-[rgba(122,229,130,0.15)] px-2 py-0.5 rounded-full">-12 mmHg</span>
          </div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[10px] text-[#7A7A7A] mb-1">
                <span>Jan 05 (Baseline)</span>
                <span className="font-bold text-[#FF8E8E]">130/85 mmHg</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#F5F4F1] overflow-hidden">
                <div className="h-full bg-[#FF8E8E]" style={{ width: "85%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-[#7A7A7A] mb-1">
                <span>Feb 15 (Bisoprolol Added)</span>
                <span className="font-semibold">122/78 mmHg</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#F5F4F1] overflow-hidden">
                <div className="h-full bg-[#FFD97A]" style={{ width: "65%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-[#7A7A7A] mb-1">
                <span>Apr 05 (Target Achieved)</span>
                <span className="font-bold text-[#4CAF50]">118/76 mmHg</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#F5F4F1] overflow-hidden">
                <div className="h-full bg-[#4CAF50]" style={{ width: "45%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Lipid Trend */}
        <div className="floating-card p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold">Lipid Profile Improvement</span>
            <span className="text-[10px] font-bold text-[#4CAF50] bg-[rgba(122,229,130,0.15)] px-2 py-0.5 rounded-full">LDL ↓ 17%</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F1]">
              <div>
                <span className="text-[10px] text-[#7A7A7A] block">Total Cholesterol</span>
                <span className="text-xs font-bold">218 → 192 mg/dL</span>
              </div>
              <span className="text-xs font-bold text-[#4CAF50]">Normal</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F1]">
              <div>
                <span className="text-[10px] text-[#7A7A7A] block">LDL (Bad Cholesterol)</span>
                <span className="text-xs font-bold">142 → 118 mg/dL</span>
              </div>
              <span className="text-xs font-bold text-[#4CAF50]">↓ 24 mg/dL</span>
            </div>
          </div>
        </div>

        {/* ECG & Cardiac Status */}
        <div className="floating-card p-5 rounded-2xl">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold">Cardiac Function & ECG</span>
            <span className="text-[10px] font-bold text-[#4CAF50] bg-[rgba(122,229,130,0.15)] px-2 py-0.5 rounded-full">Normal Sinus</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-[rgba(0,0,0,0.05)]">
              <span className="text-[#7A7A7A]">Resting Heart Rate</span>
              <span className="font-semibold">70 - 78 bpm</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[rgba(0,0,0,0.05)]">
              <span className="text-[#7A7A7A]">Left Ventricular EF</span>
              <span className="font-semibold text-[#4CAF50]">62% (Healthy)</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#7A7A7A]">Exercise Stress Test</span>
              <span className="font-semibold text-[#4CAF50]">11.2 METS (Negative)</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Interactive Filters (Month Scrubber + Category Selector) */}
      <motion.div variants={item} className="floating-card p-5 rounded-3xl space-y-4">
        {/* Month Scrubber */}
        <div>
          <span className="text-[10px] uppercase tracking-wider text-[#7A7A7A] font-bold block mb-2">Browse By Month</span>
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
            {monthFilters.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMonth(m)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
                style={{
                  background: selectedMonth === m ? "#181818" : "rgba(0,0,0,0.04)",
                  color: selectedMonth === m ? "#FFFFFF" : "#7A7A7A",
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="pt-3 border-t border-[rgba(0,0,0,0.06)] flex flex-wrap gap-2">
          {categoryFilters.map((cat) => (
            <button
              key={cat.type}
              onClick={() => setSelectedCategory(cat.type)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: selectedCategory === cat.type ? "rgba(216,242,0,0.18)" : "transparent",
                color: selectedCategory === cat.type ? "#181818" : "#7A7A7A",
                border: `1px solid ${selectedCategory === cat.type ? "rgba(216,242,0,0.4)" : "rgba(0,0,0,0.06)"}`,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Timeline Stream */}
      <motion.div variants={item} className="relative space-y-4">
        {/* Vertical Connector */}
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-[rgba(0,0,0,0.06)] z-0" />

        <AnimatePresence>
          {filteredEvents.map((evt) => {
            const isExpanded = expandedId === evt.id;
            return (
              <motion.div
                key={evt.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="floating-card p-5 sm:p-6 rounded-3xl relative z-10 cursor-pointer border transition-all"
                style={{
                  borderColor: isExpanded ? `${evt.color}` : "rgba(0,0,0,0.06)",
                }}
                onClick={() => setExpandedId(isExpanded ? null : evt.id)}
              >
                <div className="flex items-start gap-4">
                  {/* Icon Node */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 shadow-sm"
                    style={{ background: `${evt.color}20`, border: `1px solid ${evt.color}40` }}
                  >
                    {evt.icon}
                  </div>

                  {/* Main Event Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-sm sm:text-base font-bold text-[#181818]">{evt.title}</h3>
                        {evt.badgeText && (
                          <span
                            className="text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider"
                            style={{ background: `${evt.color}20`, color: "#181818" }}
                          >
                            {evt.badgeText}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#7A7A7A] font-medium">{evt.date}</span>
                    </div>

                    <p className="text-xs font-medium text-[#7A7A7A]">{evt.subtitle}</p>
                    <p className="text-xs text-[#444444] mt-2">{evt.summary}</p>

                    {/* Expandable Detail Section */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-[rgba(0,0,0,0.06)] space-y-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div>
                            <span className="text-[10px] font-bold text-[#7A7A7A] uppercase tracking-wider block mb-1">Doctor Notes & Findings</span>
                            <p className="text-xs text-[#444444] leading-relaxed bg-[#F5F4F1] p-3 rounded-xl">{evt.details.notes}</p>
                          </div>

                          {/* Vitals or Metrics */}
                          {evt.details.vitals && (
                            <div className="p-3 rounded-xl bg-[rgba(167,216,255,0.1)] border border-[rgba(167,216,255,0.3)]">
                              <span className="text-[10px] font-bold text-[#181818] block mb-1">Recorded Vitals:</span>
                              <span className="text-xs font-mono font-semibold text-[#181818]">{evt.details.vitals}</span>
                            </div>
                          )}

                          {/* Metrics Grid */}
                          {evt.details.metrics && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {evt.details.metrics.map((m) => (
                                <div key={m.name} className="p-2.5 rounded-xl bg-[#F5F4F1] text-xs">
                                  <span className="text-[10px] text-[#7A7A7A] block truncate">{m.name}</span>
                                  <span className="font-bold">{m.value} {m.unit || ""}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Medications list */}
                          {evt.details.medications && (
                            <div className="space-y-1.5">
                              <span className="text-[10px] font-bold text-[#7A7A7A] uppercase tracking-wider block">Prescribed Medicines:</span>
                              {evt.details.medications.map((med) => (
                                <div key={med.name} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F4F1] text-xs">
                                  <span className="font-bold">💊 {med.name} ({med.dose})</span>
                                  <span className="text-[#7A7A7A]">{med.freq}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex items-center gap-3 pt-2 flex-wrap">
                            <button
                              onClick={() => setModalItem(evt)}
                              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#181818] text-[#FFFFFF] hover:bg-[#333333] transition-colors"
                            >
                              <span>👁️</span> View Report Details
                            </button>
                            <button
                              onClick={() => handleDownloadPDF(evt)}
                              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[rgba(216,242,0,0.2)] text-[#181818] border border-[rgba(216,242,0,0.4)] hover:bg-[rgba(216,242,0,0.3)] transition-colors"
                            >
                              <span>📥</span> Download PDF Document
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[rgba(0,0,0,0.4)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalItem(null)}
          >
            <motion.div
              className="w-full max-w-xl floating-card p-6 sm:p-8 relative overflow-hidden space-y-6"
              style={{ borderRadius: 32, background: "#FFFFFF" }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#7A7A7A] font-bold block mb-1">
                    Auralis Medical Record • {modalItem.date}
                  </span>
                  <h3 className="text-lg font-bold">{modalItem.title}</h3>
                  <p className="text-xs text-[#7A7A7A]">{modalItem.subtitle}</p>
                </div>
                <button
                  onClick={() => setModalItem(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-[#F5F4F1]"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#F5F4F1] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#7A7A7A]">Attending Physician:</span>
                  <span className="font-semibold">{modalItem.doctor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7A7A]">Patient ID:</span>
                  <span className="font-mono font-semibold">P-1042 (Sarah Sharma)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7A7A]">Status:</span>
                  <span className="font-bold text-[#4CAF50]">Verified & Signed</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold mb-2">Clinical Documentation</h4>
                <p className="text-xs text-[#444444] leading-relaxed bg-[#F9F9F8] p-4 rounded-xl border border-[rgba(0,0,0,0.05)]">
                  {modalItem.details.notes}
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setModalItem(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#7A7A7A] hover:bg-[#F5F4F1]"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleDownloadPDF(modalItem);
                    setModalItem(null);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
                >
                  Download PDF Copy
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
