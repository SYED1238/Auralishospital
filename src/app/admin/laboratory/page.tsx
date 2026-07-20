"use client";

import { motion } from "framer-motion";

export default function AdminLabPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Central Pathology & Lab Operations</h2>
        <p className="text-xs text-[#7A7A7A]">Specimen tracking, automated analyzer status, and report sign-offs</p>
      </div>
      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <p className="text-xs font-bold mb-2">Automated Blood Analyzer #02 — STATUS: ACTIVE (Running 14 tests/hr)</p>
      </div>
    </motion.div>
  );
}
