"use client";

import { motion } from "framer-motion";

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function SettingsPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="max-w-3xl">
      <motion.div variants={item} className="mb-6">
        <h2 className="text-xl font-bold mb-1">Account & Security</h2>
        <p className="text-xs text-[#7A7A7A]">Manage profile, connected devices, and privacy preferences</p>
      </motion.div>

      {/* Profile */}
      <motion.div variants={item} className="floating-card p-6 mb-6" style={{ borderRadius: 28 }}>
        <h3 className="text-sm font-bold mb-4">Personal Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] text-[#7A7A7A] mb-1 block">Full Name</label>
            <input type="text" defaultValue="Sarah Sharma" className="w-full px-4 py-2.5 rounded-xl text-xs outline-none" style={{ background: "#F5F4F1" }} />
          </div>
          <div>
            <label className="text-[11px] text-[#7A7A7A] mb-1 block">Email</label>
            <input type="email" defaultValue="sarah.sharma@example.com" className="w-full px-4 py-2.5 rounded-xl text-xs outline-none" style={{ background: "#F5F4F1" }} />
          </div>
          <div>
            <label className="text-[11px] text-[#7A7A7A] mb-1 block">Phone</label>
            <input type="text" defaultValue="+91 98765 43210" className="w-full px-4 py-2.5 rounded-xl text-xs outline-none" style={{ background: "#F5F4F1" }} />
          </div>
          <div>
            <label className="text-[11px] text-[#7A7A7A] mb-1 block">Blood Group</label>
            <input type="text" defaultValue="O+ Positive" className="w-full px-4 py-2.5 rounded-xl text-xs outline-none" style={{ background: "#F5F4F1" }} />
          </div>
        </div>
      </motion.div>

      {/* Connected Devices */}
      <motion.div variants={item} className="floating-card p-6" style={{ borderRadius: 28 }}>
        <h3 className="text-sm font-bold mb-4">Connected Devices & Wearables</h3>
        <div className="space-y-3">
          {[
            { name: "Apple Watch Series 9", status: "Connected", battery: "84%", icon: "⌚" },
            { name: "Withings Smart Scale", status: "Connected", battery: "100%", icon: "⚖️" },
            { name: "Omron Evolv BP Monitor", status: "Syncing", battery: "45%", icon: "🫀" },
          ].map((d) => (
            <div key={d.name} className="flex items-center justify-between p-3 rounded-2xl" style={{ background: "#F5F4F1" }}>
              <div className="flex items-center gap-3">
                <span className="text-xl">{d.icon}</span>
                <div>
                  <p className="text-xs font-semibold">{d.name}</p>
                  <p className="text-[10px] text-[#7A7A7A]">Battery: {d.battery}</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50] font-medium">{d.status}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
