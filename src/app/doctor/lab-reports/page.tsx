"use client";

import { motion } from "framer-motion";

export default function DoctorLabReportsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Lab & Imaging Approvals</h2>
        <p className="text-xs text-[#7A7A7A]">Review pending lab test reports and sign off</p>
      </div>

      <div className="space-y-3">
        {[
          { patient: "Sarah Sharma", test: "Lipid Profile + HbA1c", time: "1 hour ago", status: "Needs Sign-off" },
          { patient: "Marcus Brody", test: "Echocardiogram 3D Render", time: "2 hours ago", status: "Needs Sign-off" },
        ].map((r, i) => (
          <div key={i} className="floating-card p-5 flex items-center justify-between" style={{ borderRadius: 20 }}>
            <div>
              <h3 className="text-sm font-bold">{r.patient}</h3>
              <p className="text-xs text-[#7A7A7A]">{r.test} · {r.time}</p>
            </div>
            <button className="px-4 py-2 rounded-xl text-xs font-semibold" style={{ background: "rgba(122,229,130,0.15)", color: "#4CAF50" }}>
              Review & Sign ✓
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
