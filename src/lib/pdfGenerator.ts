import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export interface PatientInfo {
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  uhid: string;
  patientId: string;
  phone: string;
  date: string;
}

export interface DoctorInfo {
  name: string;
  department: string;
  qualification: string;
  regNo: string;
}

export interface LabResultItem {
  testName: string;
  result: string;
  unit: string;
  referenceRange: string;
  status: "NORMAL" | "HIGH" | "LOW" | "ELEVATED" | "CRITICAL";
}

export interface MedicalReportData {
  reportTitle: string;
  reportCategory: string;
  reportId: string;
  sampleType?: string;
  sampleCollected?: string;
  patient: PatientInfo;
  doctor: DoctorInfo;
  results: LabResultItem[];
  clinicalNotes?: string;
  recommendations?: string;
}

export interface PrescriptionItem {
  medication: string;
  dosage: string;
  frequency: string;
  timing: string;
  duration: string;
  instructions: string;
}

export interface PrescriptionData {
  rxId: string;
  date: string;
  patient: PatientInfo;
  doctor: DoctorInfo;
  diagnosis: string;
  vitals: {
    bp: string;
    pulse: string;
    temp: string;
    weight: string;
  };
  medications: PrescriptionItem[];
  generalAdvice: string;
  nextFollowUp: string;
}

export interface InvoiceItem {
  description: string;
  category: string;
  amount: number;
  insuranceCovered: number;
  patientPaid: number;
}

export interface BillingInvoiceData {
  invoiceId: string;
  date: string;
  dueDate: string;
  patient: PatientInfo;
  insuranceProvider: string;
  policyNo: string;
  items: InvoiceItem[];
  paymentStatus: "PAID" | "PENDING" | "PARTIAL";
  paymentMethod?: string;
}

const DEFAULT_PATIENT: PatientInfo = {
  name: "Sarah Sharma",
  age: 34,
  gender: "Female",
  bloodGroup: "O+",
  uhid: "UHID-884920",
  patientId: "P-1042",
  phone: "+91 98765 43210",
  date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
};

const DEFAULT_DOCTOR: DoctorInfo = {
  name: "Dr. James Chen",
  department: "Department of Cardiology",
  qualification: "MD, DM (Cardiology), FACC",
  regNo: "AMC-94821",
};

/* ─── Helper: Draw Standard Hospital Header ─── */
function drawHospitalHeader(doc: jsPDF, title: string, reportId: string) {
  // Brand Header Bar (Dark slate luxury header)
  doc.setFillColor(24, 24, 24);
  doc.rect(0, 0, 210, 28, "F");

  // Neon Accent Bar
  doc.setFillColor(216, 242, 0);
  doc.rect(0, 28, 210, 2, "F");

  // Brand Name
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("AURALIS HEALTH MEDICAL CENTER", 14, 13);

  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(200, 200, 200);
  doc.text("450 Medical Plaza, San Francisco, CA 94102 | Emergency 24/7: +1 (800) 108-108 | care@auralishealth.com", 14, 20);

  // HIPAA Badge
  doc.setFillColor(50, 50, 50);
  doc.roundedRect(165, 7, 32, 12, 3, 3, "F");
  doc.setTextColor(216, 242, 0);
  doc.setFontSize(7);
  doc.setFont("helvetica", "bold");
  doc.text("HIPAA COMPLIANT", 168, 14);

  // Report Title Banner
  doc.setTextColor(24, 24, 24);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(title.toUpperCase(), 14, 38);

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(122, 122, 122);
  doc.text(`REPORT ID: ${reportId}`, 150, 38);

  // Horizontal Rule
  doc.setDrawColor(230, 230, 230);
  doc.setLineWidth(0.5);
  doc.line(14, 42, 196, 42);
}

/* ─── Helper: Draw Patient & Doctor Details Box ─── */
function drawPatientDoctorBox(doc: jsPDF, patient: PatientInfo, doctor: DoctorInfo, yStart: number) {
  doc.setFillColor(245, 244, 241);
  doc.roundedRect(14, yStart, 182, 28, 4, 4, "F");

  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.setFont("helvetica", "bold");

  // Col 1: Patient Info
  doc.text("PATIENT DETAILS", 18, yStart + 6);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(24, 24, 24);
  doc.setFontSize(9);
  doc.text(patient.name, 18, yStart + 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text(`Age/Gender: ${patient.age}y / ${patient.gender} (${patient.bloodGroup})`, 18, yStart + 17);
  doc.text(`UHID: ${patient.uhid} | ID: ${patient.patientId}`, 18, yStart + 22);

  // Vertical Separator 1
  doc.setDrawColor(220, 220, 220);
  doc.line(85, yStart + 4, 85, yStart + 24);

  // Col 2: Date & Contact
  doc.setFont("helvetica", "bold");
  doc.text("DATE & SAMPLE", 90, yStart + 6);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(24, 24, 24);
  doc.setFontSize(8);
  doc.text(`Report Date: ${patient.date}`, 90, yStart + 12);
  doc.text(`Contact: ${patient.phone}`, 90, yStart + 17);
  doc.text(`Status: Verified & Approved`, 90, yStart + 22);

  // Vertical Separator 2
  doc.line(140, yStart + 4, 140, yStart + 24);

  // Col 3: Doctor Info
  doc.setFont("helvetica", "bold");
  doc.setTextColor(100, 100, 100);
  doc.text("ORDERING PHYSICIAN", 145, yStart + 6);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(24, 24, 24);
  doc.setFontSize(8);
  doc.text(doctor.name, 145, yStart + 12);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 100, 100);
  doc.text(doctor.department, 145, yStart + 17);
  doc.text(`Reg No: ${doctor.regNo}`, 145, yStart + 22);
}

/* ─── Helper: Draw Authentic Footer with Stamp & Signature ─── */
function drawHospitalFooter(doc: jsPDF, doctorName: string) {
  const pageHeight = 297;
  const footerY = pageHeight - 35;

  doc.setDrawColor(230, 230, 230);
  doc.setLineWidth(0.5);
  doc.line(14, footerY, 196, footerY);

  // Digital Signature Block
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  doc.text(doctorName, 14, footerY + 8);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(122, 122, 122);
  doc.text("ELECTRONICALLY SIGNED & VERIFIED", 14, footerY + 13);
  doc.setFont("helvetica", "normal");
  doc.text("Chief Medical Officer / Attending Consultant", 14, footerY + 17);

  // Demo Stamp Badge
  doc.setFillColor(216, 242, 0);
  doc.roundedRect(120, footerY + 4, 30, 14, 2, 2, "F");
  doc.setTextColor(24, 24, 24);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.text("AURALIS SEAL", 123, footerY + 10);
  doc.text("VERIFIED OK", 124, footerY + 15);

  // QR Code Box Placeholder
  doc.setDrawColor(180, 180, 180);
  doc.rect(176, footerY + 4, 18, 18);
  doc.setFontSize(6);
  doc.setTextColor(122, 122, 122);
  doc.text("SCAN QR", 179, footerY + 11);
  doc.text("VERIFY", 181, footerY + 16);

  // Bottom Disclaimer Bar
  doc.setFillColor(245, 244, 241);
  doc.rect(0, pageHeight - 10, 210, 10, "F");
  doc.setFontSize(7);
  doc.setTextColor(122, 122, 122);
  doc.setFont("helvetica", "normal");
  doc.text("This is a computer-generated medical document issued by Auralis Health. Page 1 of 1", 14, pageHeight - 3);
}

/* ════════════════════════════════════════════════════════════════
   1. GENERATE LAB & DIAGNOSTIC REPORT PDF
   ════════════════════════════════════════════════════════════════ */
export function generateLabReportPDF(data: MedicalReportData) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const patient = data.patient || DEFAULT_PATIENT;
  const doctor = data.doctor || DEFAULT_DOCTOR;

  // Header & Metadata
  drawHospitalHeader(doc, data.reportTitle, data.reportId);
  drawPatientDoctorBox(doc, patient, doctor, 46);

  // Results Table
  const tableData = data.results.map((r) => [
    r.testName,
    `${r.result} ${r.unit}`.trim(),
    r.referenceRange,
    r.status,
  ]);

  autoTable(doc, {
    startY: 80,
    head: [["TEST PARAMETER", "OBSERVED VALUE", "REFERENCE RANGE", "STATUS"]],
    body: tableData,
    theme: "striped",
    headStyles: {
      fillColor: [24, 24, 24],
      textColor: [255, 255, 255],
      fontSize: 8,
      fontStyle: "bold",
      halign: "left",
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [50, 50, 50],
    },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 70 },
      1: { cellWidth: 40, fontStyle: "bold" },
      2: { cellWidth: 45 },
      3: { cellWidth: 27, halign: "center", fontStyle: "bold" },
    },
    didParseCell: (cellData) => {
      if (cellData.section === "body" && cellData.column.index === 3) {
        const val = cellData.cell.raw as string;
        if (val === "NORMAL") {
          cellData.cell.styles.textColor = [76, 175, 80];
        } else if (val === "HIGH" || val === "CRITICAL") {
          cellData.cell.styles.textColor = [224, 96, 96];
        } else if (val === "ELEVATED" || val === "LOW") {
          cellData.cell.styles.textColor = [212, 160, 23];
        }
      }
    },
  });

  // Get Y position after table
  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  // Clinical Impression & Notes Box
  if (data.clinicalNotes || data.recommendations) {
    doc.setFillColor(250, 250, 248);
    doc.setDrawColor(230, 230, 230);
    doc.roundedRect(14, finalY, 182, 32, 3, 3, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(24, 24, 24);
    doc.text("CLINICAL IMPRESSION & RECOMMENDATIONS", 18, finalY + 7);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(80, 80, 80);

    const notes = data.clinicalNotes || "All parameters evaluated in correlation with clinical symptoms.";
    const recs = data.recommendations || "Follow up with attending physician as scheduled.";
    
    doc.text(`Impression: ${notes}`, 18, finalY + 14, { maxWidth: 174 });
    doc.text(`Recommendation: ${recs}`, 18, finalY + 23, { maxWidth: 174 });
  }

  // Footer
  drawHospitalFooter(doc, doctor.name);

  // Trigger Instant Automatic Download
  const fileName = `${data.reportTitle.replace(/\s+/g, "_")}_${patient.patientId}.pdf`;
  doc.save(fileName);
}

/* ════════════════════════════════════════════════════════════════
   2. GENERATE PRESCRIPTION PDF
   ════════════════════════════════════════════════════════════════ */
export function generatePrescriptionPDF(data: PrescriptionData) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const patient = data.patient || DEFAULT_PATIENT;
  const doctor = data.doctor || DEFAULT_DOCTOR;

  drawHospitalHeader(doc, "OUTPATIENT E-PRESCRIPTION", data.rxId);
  drawPatientDoctorBox(doc, patient, doctor, 46);

  // Vitals & Diagnosis Strip
  doc.setFillColor(216, 242, 0);
  doc.rect(14, 78, 182, 10, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 24);
  doc.text(`DIAGNOSIS: ${data.diagnosis.toUpperCase()}`, 18, 84);
  doc.text(`VITALS: BP: ${data.vitals.bp} | HR: ${data.vitals.pulse} | Temp: ${data.vitals.temp} | Wt: ${data.vitals.weight}`, 105, 84);

  // Medication Table
  const medRows = data.medications.map((m, i) => [
    `${i + 1}. ${m.medication}`,
    m.dosage,
    m.frequency,
    m.timing,
    m.duration,
    m.instructions,
  ]);

  autoTable(doc, {
    startY: 92,
    head: [["MEDICINE NAME", "DOSAGE", "FREQUENCY", "TIMING", "DURATION", "INSTRUCTIONS"]],
    body: medRows,
    theme: "grid",
    headStyles: {
      fillColor: [24, 24, 24],
      textColor: [255, 255, 255],
      fontSize: 8,
      fontStyle: "bold",
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [50, 50, 50],
    },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 45 },
      1: { cellWidth: 20 },
      2: { cellWidth: 25 },
      3: { cellWidth: 25 },
      4: { cellWidth: 22 },
      5: { cellWidth: 45 },
    },
  });

  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;

  // General Advice & Follow-up Box
  doc.setFillColor(250, 250, 248);
  doc.roundedRect(14, finalY, 182, 26, 3, 3, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 24);
  doc.text("GENERAL ADVICE & INSTRUCTIONS", 18, finalY + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(80, 80, 80);
  doc.text(data.generalAdvice || "Maintain low sodium diet. Hydrate adequately. Continue daily blood pressure log.", 18, finalY + 12, { maxWidth: 174 });
  doc.setFont("helvetica", "bold");
  doc.text(`NEXT FOLLOW-UP DATE: ${data.nextFollowUp}`, 18, finalY + 20);

  drawHospitalFooter(doc, doctor.name);
  doc.save(`Prescription_${data.rxId}_${patient.patientId}.pdf`);
}

/* ════════════════════════════════════════════════════════════════
   3. GENERATE BILLING INVOICE & RECEIPT PDF
   ════════════════════════════════════════════════════════════════ */
export function generateBillingInvoicePDF(data: BillingInvoiceData) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const patient = data.patient || DEFAULT_PATIENT;

  drawHospitalHeader(doc, "HOSPITAL BILLING INVOICE & RECEIPT", data.invoiceId);
  drawPatientDoctorBox(doc, patient, DEFAULT_DOCTOR, 46);

  // Insurance Info Strip
  doc.setFillColor(245, 244, 241);
  doc.roundedRect(14, 78, 182, 10, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(24, 24, 24);
  doc.text(`INSURANCE COVERAGE: ${data.insuranceProvider} (Policy: ${data.policyNo})`, 18, 84);
  doc.text(`STATUS: ${data.paymentStatus}`, 155, 84);

  // Itemized Table
  const itemRows = data.items.map((it) => [
    it.description,
    it.category,
    `₹${it.amount.toLocaleString()}`,
    `₹${it.insuranceCovered.toLocaleString()}`,
    `₹${it.patientPaid.toLocaleString()}`,
  ]);

  const totalBilled = data.items.reduce((acc, i) => acc + i.amount, 0);
  const totalInsurance = data.items.reduce((acc, i) => acc + i.insuranceCovered, 0);
  const totalPatientPaid = data.items.reduce((acc, i) => acc + i.patientPaid, 0);

  itemRows.push([
    "TOTAL",
    "",
    `₹${totalBilled.toLocaleString()}`,
    `₹${totalInsurance.toLocaleString()}`,
    `₹${totalPatientPaid.toLocaleString()}`,
  ]);

  autoTable(doc, {
    startY: 92,
    head: [["SERVICE DESCRIPTION", "CATEGORY", "TOTAL BILLED", "INSURANCE PAID", "PATIENT PAID"]],
    body: itemRows,
    theme: "striped",
    headStyles: {
      fillColor: [24, 24, 24],
      textColor: [255, 255, 255],
      fontSize: 8,
      fontStyle: "bold",
    },
    bodyStyles: {
      fontSize: 8,
      textColor: [50, 50, 50],
    },
    columnStyles: {
      0: { fontStyle: "bold", cellWidth: 70 },
      1: { cellWidth: 35 },
      2: { cellWidth: 25, halign: "right" },
      3: { cellWidth: 26, halign: "right" },
      4: { cellWidth: 26, halign: "right", fontStyle: "bold" },
    },
    didParseCell: (cellData) => {
      if (cellData.row.index === itemRows.length - 1) {
        cellData.cell.styles.fontStyle = "bold";
        cellData.cell.styles.fillColor = [216, 242, 0];
        cellData.cell.styles.textColor = [24, 24, 24];
      }
    },
  });

  drawHospitalFooter(doc, "Finance Department / Accounts Clearing");
  doc.save(`Invoice_${data.invoiceId}_${patient.patientId}.pdf`);
}

/* ════════════════════════════════════════════════════════════════
   PRESET DEMO REPORTS
   ════════════════════════════════════════════════════════════════ */

export const PRESET_CBC_REPORT: MedicalReportData = {
  reportTitle: "Complete Blood Count (CBC) with Differential",
  reportCategory: "Pathology",
  reportId: "REP-CBC-9042",
  sampleType: "Whole Blood (EDTA)",
  patient: DEFAULT_PATIENT,
  doctor: DEFAULT_DOCTOR,
  results: [
    { testName: "Hemoglobin (Hb)", result: "14.2", unit: "g/dL", referenceRange: "13.5 - 17.5", status: "NORMAL" },
    { testName: "Total Leukocyte Count (WBC)", result: "7.2", unit: "x10^3/μL", referenceRange: "4.5 - 11.0", status: "NORMAL" },
    { testName: "Platelet Count", result: "250", unit: "x10^3/μL", referenceRange: "150 - 450", status: "NORMAL" },
    { testName: "RBC Count", result: "5.10", unit: "x10^6/μL", referenceRange: "4.50 - 5.50", status: "NORMAL" },
    { testName: "Packed Cell Volume (PCV / Hematocrit)", result: "42.5", unit: "%", referenceRange: "38.8 - 50.0", status: "NORMAL" },
    { testName: "Mean Corpuscular Volume (MCV)", result: "88.2", unit: "fL", referenceRange: "80.0 - 100.0", status: "NORMAL" },
    { testName: "Neutrophils", result: "62", unit: "%", referenceRange: "40 - 70", status: "NORMAL" },
    { testName: "Lymphocytes", result: "30", unit: "%", referenceRange: "20 - 40", status: "NORMAL" },
    { testName: "Eosinophils", result: "4.5", unit: "%", referenceRange: "1.0 - 6.0", status: "NORMAL" },
    { testName: "Monocytes", result: "3.5", unit: "%", referenceRange: "2.0 - 8.0", status: "NORMAL" },
  ],
  clinicalNotes: "Normal hemogram. No evidence of anemia, infection, or platelet dysfunction.",
  recommendations: "Routine annual repeat or as clinically indicated.",
};

export const PRESET_LIPID_REPORT: MedicalReportData = {
  reportTitle: "Comprehensive Lipid Profile & Cardiovascular Risk",
  reportCategory: "Biochemistry",
  reportId: "REP-LIP-8412",
  sampleType: "Fasting Serum",
  patient: DEFAULT_PATIENT,
  doctor: DEFAULT_DOCTOR,
  results: [
    { testName: "Total Cholesterol", result: "192", unit: "mg/dL", referenceRange: "< 200 Desirable", status: "NORMAL" },
    { testName: "LDL Cholesterol (Direct)", result: "118", unit: "mg/dL", referenceRange: "< 100 Optimal", status: "ELEVATED" },
    { testName: "HDL Cholesterol (Good)", result: "52", unit: "mg/dL", referenceRange: "> 40 Normal", status: "NORMAL" },
    { testName: "Triglycerides", result: "130", unit: "mg/dL", referenceRange: "< 150 Normal", status: "NORMAL" },
    { testName: "VLDL Cholesterol", result: "22", unit: "mg/dL", referenceRange: "< 30 Normal", status: "NORMAL" },
    { testName: "Cholesterol / HDL Ratio", result: "3.69", unit: "ratio", referenceRange: "< 4.5 Normal", status: "NORMAL" },
  ],
  clinicalNotes: "Borderline LDL cholesterol reduction noted following Atorvastatin 20mg therapy. Significant improvement from prior baseline (142 mg/dL).",
  recommendations: "Maintain low-cholesterol dietary choices and continue prescribed statin therapy.",
};

export const PRESET_HBA1C_REPORT: MedicalReportData = {
  reportTitle: "Glycated Hemoglobin (HbA1c) Diabetes Evaluation",
  reportCategory: "Biochemistry",
  reportId: "REP-A1C-7301",
  sampleType: "Venous Blood",
  patient: DEFAULT_PATIENT,
  doctor: DEFAULT_DOCTOR,
  results: [
    { testName: "Glycated Hemoglobin (HbA1c)", result: "5.5", unit: "%", referenceRange: "< 5.7 Normal", status: "NORMAL" },
    { testName: "Estimated Average Glucose (eAG)", result: "111", unit: "mg/dL", referenceRange: "90 - 120 Normal", status: "NORMAL" },
    { testName: "Fasting Plasma Glucose", result: "95", unit: "mg/dL", referenceRange: "70 - 99 Normal", status: "NORMAL" },
  ],
  clinicalNotes: "Non-diabetic glycemia levels. Excellent insulin sensitivity.",
  recommendations: "Re-evaluate in 12 months during annual health review.",
};

export const PRESET_ECHO_REPORT: MedicalReportData = {
  reportTitle: "12-Lead ECG & Transthoracic Echocardiogram Report",
  reportCategory: "Cardiology Imaging",
  reportId: "REP-ECH-9921",
  patient: DEFAULT_PATIENT,
  doctor: DEFAULT_DOCTOR,
  results: [
    { testName: "Left Ventricular Ejection Fraction (LVEF)", result: "62", unit: "%", referenceRange: "55 - 70 %", status: "NORMAL" },
    { testName: "Heart Rate (Resting ECG)", result: "82", unit: "bpm", referenceRange: "60 - 100", status: "NORMAL" },
    { testName: "Interventricular Septum Thickness (IVSd)", result: "0.95", unit: "cm", referenceRange: "0.6 - 1.1", status: "NORMAL" },
    { testName: "Left Ventricular Internal Dimension (LVIDd)", result: "4.5", unit: "cm", referenceRange: "3.9 - 5.3", status: "NORMAL" },
    { testName: "Aortic Valve Velocity", result: "1.2", unit: "m/s", referenceRange: "< 2.0 Normal", status: "NORMAL" },
    { testName: "Mitral Valve Doppler E/A Ratio", result: "1.4", unit: "ratio", referenceRange: "1.0 - 2.0 Normal", status: "NORMAL" },
  ],
  clinicalNotes: "Normal sinus rhythm on 12-lead ECG. Normal LV systolic function with LVEF of 62%. No regional wall motion abnormalities or pericardial effusion.",
  recommendations: "No acute cardiac intervention required. Continue current hypertension management.",
};
