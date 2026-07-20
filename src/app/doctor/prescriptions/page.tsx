"use client";

import { motion } from "framer-motion";

export default function DoctorPrescriptionsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Write Prescription</h2>
        <p className="text-xs text-[#7A7A7A]">Digital e-Prescription creator with dosage assistance</p>
      </div>

      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-[11px] text-[#7A7A7A] mb-1 block">Patient Name</label>
            <input type="text" defaultValue="Sarah Sharma (P-1042)" className="w-full px-4 py-2.5 rounded-xl text-xs outline-none" style={{ background: "#F5F4F1" }} />
          </div>
          <div>
            <label className="text-[11px] text-[#7A7A7A] mb-1 block">Medication Search</label>
            <input type="text" placeholder="Search drug database..." className="w-full px-4 py-2.5 rounded-xl text-xs outline-none" style={{ background: "#F5F4F1" }} />
          </div>
        </div>
        <button className="px-5 py-2.5 rounded-2xl text-xs font-bold" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}>
          Issue Prescription & Sync to Pharmacy
        </button>
      </div>
    </motion.div>
  );
}
