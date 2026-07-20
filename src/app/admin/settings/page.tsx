"use client";

import { motion } from "framer-motion";

export default function AdminSettingsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">System Security & Audit Logs</h2>
        <p className="text-xs text-[#7A7A7A]">Role-based access control, HIPAA audit trail, and API key management</p>
      </div>

      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <h3 className="text-xs font-bold uppercase tracking-wide mb-4">Recent Audit Log Entries</h3>
        <div className="space-y-3">
          {[
            { action: "Role Modified: Dr. James Chen granted OR Chief privileges", user: "Admin (HQ)", time: "10 mins ago" },
            { action: "HIPAA Data Export: Patient P-1042 record exported", user: "Dr. James Chen", time: "1 hour ago" },
            { action: "API Key Created: WhatsApp Integration Key #04", user: "Admin (HQ)", time: "3 hours ago" },
          ].map((log, i) => (
            <div key={i} className="p-3 rounded-xl flex items-center justify-between text-xs" style={{ background: "#F5F4F1" }}>
              <div>
                <p className="font-semibold">{log.action}</p>
                <p className="text-[10px] text-[#7A7A7A]">By {log.user}</p>
              </div>
              <span className="text-[10px] text-[#ABABAB]">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
