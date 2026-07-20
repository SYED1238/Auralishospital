"use client";

import { motion } from "framer-motion";

export default function AdminBillingPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Hospital Billing & Insurance Claims</h2>
        <p className="text-xs text-[#7A7A7A]">Revenue cycle management, invoices, tax audit, and claims clearinghouse</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Pending Claims</p>
          <p className="text-2xl font-bold mt-1">$45.2K</p>
        </div>
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Cleared Today</p>
          <p className="text-2xl font-bold mt-1 text-[#7AE582]">$128.5K</p>
        </div>
        <div className="floating-card p-5" style={{ borderRadius: 24 }}>
          <p className="text-[10px] text-[#7A7A7A]">Rejection Rate</p>
          <p className="text-2xl font-bold mt-1">1.2%</p>
        </div>
      </div>
    </motion.div>
  );
}
