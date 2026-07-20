"use client";

import { motion } from "framer-motion";

export default function AdminRadiologyPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Radiology DICOM & AI Analysis Hub</h2>
        <p className="text-xs text-[#7A7A7A]">X-Ray, CT, MRI scans with automated neural network diagnostic assist</p>
      </div>
      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <p className="text-xs font-bold text-[#7AE582]">✦ AI Neural Classifier: 99.4% Diagnostic Confidence on Chest CT Scans</p>
      </div>
    </motion.div>
  );
}
