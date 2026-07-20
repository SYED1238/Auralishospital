"use client";

import { motion } from "framer-motion";
import { generateBillingInvoicePDF, BillingInvoiceData } from "@/lib/pdfGenerator";

const invoices = [
  { id: "INV-2026-042", desc: "Cardiology Consultation + 12-Lead ECG", date: "Jun 28, 2026", amount: 3500, insurance: 2800, paid: 700, status: "paid", color: "#7AE582" },
  { id: "INV-2026-038", desc: "Complete Blood Panel & Lipid Profile", date: "Jun 15, 2026", amount: 2200, insurance: 1760, paid: 440, status: "paid", color: "#7AE582" },
  { id: "INV-2026-034", desc: "Transthoracic Echocardiogram 3D Render", date: "Mar 12, 2026", amount: 8500, insurance: 7650, paid: 850, status: "paid", color: "#7AE582" },
  { id: "INV-2026-048", desc: "Cardiac MRI & Stress Assessment", date: "Jul 10, 2026", amount: 15000, insurance: 13500, paid: 1500, status: "pending", color: "#FFD97A" },
];

const paymentMethods = [
  { type: "UPI", name: "Google Pay", last4: "sarah@okaxis", icon: "📱", primary: true },
  { type: "Card", name: "HDFC Visa", last4: "•••• 4529", icon: "💳", primary: false },
  { type: "Card", name: "ICICI Master", last4: "•••• 8810", icon: "💳", primary: false },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function BillsPage() {
  const totalSpent = invoices.reduce((s, i) => s + i.paid, 0);
  const insuranceCovered = invoices.reduce((s, i) => s + i.insurance, 0);

  const handleDownloadInvoicePDF = (inv: (typeof invoices)[0]) => {
    const invoiceData: BillingInvoiceData = {
      invoiceId: inv.id,
      date: inv.date,
      dueDate: "Immediate",
      patient: {
        name: "Sarah Sharma",
        age: 34,
        gender: "Female",
        bloodGroup: "O+",
        uhid: "UHID-884920",
        patientId: "P-1042",
        phone: "+91 98765 43210",
        date: inv.date,
      },
      insuranceProvider: "Star Health & Allied Insurance",
      policyNo: "POL-STAR-99201",
      paymentStatus: inv.status === "paid" ? "PAID" : "PENDING",
      items: [
        {
          description: inv.desc,
          category: "Medical Services",
          amount: inv.amount,
          insuranceCovered: inv.insurance,
          patientPaid: inv.paid,
        },
      ],
    };

    generateBillingInvoicePDF(invoiceData);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Bills & Insurance Receipts</h2>
          <p className="text-xs text-[#7A7A7A]">Itemized invoices, cashless claims, and downloadable PDF receipts</p>
        </div>
        <button
          onClick={() => handleDownloadInvoicePDF(invoices[0])}
          className="px-5 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
        >
          <span>💳</span> Download Latest Receipt PDF
        </button>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total Billed", value: `₹${(invoices.reduce((s, i) => s + i.amount, 0) / 1000).toFixed(1)}K`, color: "#181818", icon: "📋" },
          { label: "Insurance Covered", value: `₹${(insuranceCovered / 1000).toFixed(1)}K`, color: "#7AE582", icon: "🛡️" },
          { label: "Your Out-of-Pocket", value: `₹${(totalSpent / 1000).toFixed(1)}K`, color: "#A7D8FF", icon: "💰" },
        ].map((s) => (
          <motion.div key={s.label} variants={item} className="floating-card p-5" style={{ borderRadius: 24 }} whileHover={{ y: -4 }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{s.icon}</span>
              <span className="text-[10px] text-[#7A7A7A] font-medium">{s.label}</span>
            </div>
            <span className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</span>
          </motion.div>
        ))}
      </div>

      {/* Invoices */}
      <motion.div variants={item}>
        <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">ITEMIZED INVOICES ({invoices.length})</p>
      </motion.div>
      <div className="space-y-3 mb-8">
        {invoices.map((inv) => (
          <motion.div key={inv.id} variants={item} className="floating-card p-5" style={{ borderRadius: 24 }} whileHover={{ y: -3 }}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-semibold">{inv.desc}</h3>
                  <span className="text-[9px] px-2 py-0.5 rounded-full font-bold capitalize" style={{
                    background: inv.status === "paid" ? "rgba(122,229,130,0.12)" : "rgba(255,217,122,0.12)",
                    color: inv.status === "paid" ? "#4CAF50" : "#D4A017",
                  }}>
                    {inv.status === "paid" ? "✓ Verified Paid" : "⏳ Pending Claim"}
                  </span>
                </div>
                <p className="text-[10px] text-[#ABABAB] mt-0.5">{inv.id} · {inv.date}</p>
              </div>
              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-0 pt-3 sm:pt-0 border-[rgba(0,0,0,0.06)]">
                <div className="text-right">
                  <div className="text-sm font-bold">₹{inv.amount.toLocaleString()}</div>
                  <div className="text-[10px] text-[#7AE582]">Insurance: ₹{inv.insurance.toLocaleString()}</div>
                  <div className="text-[10px] text-[#7A7A7A]">Out-of-Pocket: ₹{inv.paid.toLocaleString()}</div>
                </div>
                <motion.button
                  onClick={() => handleDownloadInvoicePDF(inv)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  style={{ background: "rgba(216,242,0,0.2)", border: "1px solid rgba(216,242,0,0.4)", color: "#181818" }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>📥</span> PDF Receipt
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Payment Methods */}
      <motion.div variants={item}>
        <p className="text-[11px] text-[#7A7A7A] font-medium mb-3">SAVED PAYMENT METHODS</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {paymentMethods.map((pm) => (
          <motion.div key={pm.last4} variants={item} className="floating-card p-4 flex items-center gap-3" style={{ borderRadius: 20, borderColor: pm.primary ? "rgba(216,242,0,0.25)" : undefined }} whileHover={{ y: -3 }}>
            <span className="text-xl">{pm.icon}</span>
            <div className="flex-1">
              <p className="text-xs font-medium">{pm.name}</p>
              <p className="text-[10px] text-[#ABABAB]">{pm.last4}</p>
            </div>
            {pm.primary && <span className="text-[9px] px-2 py-0.5 rounded-full bg-[rgba(216,242,0,0.12)] font-medium">Primary</span>}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
