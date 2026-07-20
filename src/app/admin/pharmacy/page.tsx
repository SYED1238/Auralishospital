"use client";

import { motion } from "framer-motion";

const stockList = [
  { item: "Atorvastatin 20mg", qty: "4,200 tabs", status: "Sufficient", expiry: "14 months" },
  { item: "Bisoprolol 5mg", qty: "1,100 tabs", status: "Low Stock", expiry: "8 months" },
  { item: "Aspirin 75mg", qty: "8,500 tabs", status: "Sufficient", expiry: "22 months" },
  { item: "Propofol 1% Inj", qty: "80 vials", status: "Critical Alert", expiry: "2 months" },
];

export default function AdminPharmacyPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-xl font-bold">Pharmacy Inventory & Expiry Monitor</h2>
        <p className="text-xs text-[#7A7A7A]">Live stock tracking, automated supplier re-orders, and expiry alerts</p>
      </div>

      <div className="floating-card p-6" style={{ borderRadius: 28 }}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[rgba(0,0,0,0.06)]">
              {["Medicine / Item", "In Stock Qty", "Expiry Window", "Stock Status"].map((h) => (
                <th key={h} className="text-left text-[10px] text-[#ABABAB] font-bold uppercase pb-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stockList.map((s, i) => (
              <tr key={i} className="border-b border-[rgba(0,0,0,0.04)] last:border-0">
                <td className="py-3 text-xs font-bold">{s.item}</td>
                <td className="py-3 text-xs">{s.qty}</td>
                <td className="py-3 text-xs text-[#7A7A7A]">{s.expiry}</td>
                <td className="py-3">
                  <span className="text-[9px] px-2 py-0.5 rounded-full font-bold" style={{
                    background: s.status === "Sufficient" ? "rgba(122,229,130,0.15)" : s.status === "Low Stock" ? "rgba(255,217,122,0.15)" : "rgba(255,142,142,0.15)",
                    color: s.status === "Sufficient" ? "#4CAF50" : s.status === "Low Stock" ? "#D4A017" : "#E06060",
                  }}>{s.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
