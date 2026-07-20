"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const policyDetails = {
  provider: "Star Health & Allied Insurance",
  policyName: "Comprehensive Health Platinum Gold",
  policyNo: "SH-8849-2026-X",
  insuredName: "Sarah Sharma",
  dependentCovered: 2,
  sumInsured: "$500,000",
  availableBalance: "$442,500",
  cashlessStatus: "Pre-Approved",
  validity: "Jan 1, 2026 – Dec 31, 2026",
  tpaName: "MediAssist TPA Healthcare",
};

const claimsHistory = [
  {
    id: "CLM-9021",
    date: "May 12, 2026",
    title: "Cardiology Outpatient Stress Test",
    amount: "$1,250",
    covered: "$1,250",
    outOfPocket: "$0",
    status: "Settled",
    color: "#4CAF50",
  },
  {
    id: "CLM-8410",
    date: "Mar 12, 2026",
    title: "Transthoracic Echocardiogram Scan",
    amount: "$3,400",
    covered: "$3,400",
    outOfPocket: "$0",
    status: "Settled",
    color: "#4CAF50",
  },
  {
    id: "CLM-7802",
    date: "Jan 05, 2026",
    title: "Comprehensive Blood Diagnostics Panel",
    amount: "$850",
    covered: "$750",
    outOfPocket: "$100",
    status: "Settled",
    color: "#4CAF50",
  },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function InsurancePage() {
  const [showCard, setShowCard] = useState(false);

  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold mb-1">Health Insurance & Coverage</h2>
          <p className="text-xs text-[#7A7A7A]">Manage policy details, pre-authorizations, claims history, and digital insurance card</p>
        </div>
        <motion.button
          onClick={() => setShowCard(!showCard)}
          className="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>💳</span> {showCard ? "Hide Insurance Card" : "View Digital Card"}
        </motion.button>
      </motion.div>

      {/* Digital Insurance Card (Expandable) */}
      {showCard && (
        <motion.div
          initial={{ opacity: 0, height: 0, scale: 0.95 }}
          animate={{ opacity: 1, height: "auto", scale: 1 }}
          exit={{ opacity: 0, height: 0, scale: 0.95 }}
          className="overflow-hidden"
        >
          <div
            className="p-6 sm:p-8 rounded-3xl relative text-white space-y-6 shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #181818 0%, #2A2A2A 100%)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D8F200] font-bold block mb-1">Auralis Health Network Partner</span>
                <h3 className="text-lg font-bold">{policyDetails.provider}</h3>
                <p className="text-xs text-[#ABABAB]">{policyDetails.policyName}</p>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[rgba(216,242,0,0.15)] border border-[rgba(216,242,0,0.3)] text-[#D8F200] text-xs font-bold">
                CASHLESS PRE-APPROVED
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-[10px] text-[#7A7A7A] block">POLICY HOLDER</span>
                <span className="font-semibold">{policyDetails.insuredName}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#7A7A7A] block">POLICY NO</span>
                <span className="font-mono text-[#D8F200]">{policyDetails.policyNo}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#7A7A7A] block">SUM INSURED</span>
                <span className="font-semibold">{policyDetails.sumInsured}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#7A7A7A] block">VALID UNTIL</span>
                <span className="font-semibold">Dec 31, 2026</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[rgba(255,255,255,0.1)] flex justify-between items-center text-[10px] text-[#ABABAB]">
              <span>TPA: {policyDetails.tpaName}</span>
              <span>24x7 Helpline: 1800-425-2255</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Overview Metric Cards */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="floating-card p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#7A7A7A]">Total Coverage</span>
            <span className="text-lg">🛡️</span>
          </div>
          <p className="text-2xl font-bold">{policyDetails.sumInsured}</p>
          <span className="text-[10px] text-[#4CAF50] font-medium block mt-1">100% Active Policy</span>
        </div>

        <div className="floating-card p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#7A7A7A]">Available Balance</span>
            <span className="text-lg">💰</span>
          </div>
          <p className="text-2xl font-bold">{policyDetails.availableBalance}</p>
          <span className="text-[10px] text-[#7A7A7A] block mt-1">88.5% Remaining Sum</span>
        </div>

        <div className="floating-card p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#7A7A7A]">Pre-Approval Status</span>
            <span className="text-lg">✨</span>
          </div>
          <p className="text-2xl font-bold text-[#4CAF50]">Pre-Approved</p>
          <span className="text-[10px] text-[#7A7A7A] block mt-1">Auralis Network Hospital</span>
        </div>
      </motion.div>

      {/* Claims History */}
      <motion.div variants={item} className="floating-card p-6 rounded-3xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-sm font-bold">Insurance Claims & Pre-Authorizations</h3>
            <p className="text-xs text-[#7A7A7A]">Recent cashless medical claims processed at Auralis Health</p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50]">
            3 Claims Settled (100%)
          </span>
        </div>

        <div className="space-y-3">
          {claimsHistory.map((claim) => (
            <div key={claim.id} className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] bg-[#FFFFFF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[rgba(122,229,130,0.12)] flex items-center justify-center text-base">
                  🛡️
                </div>
                <div>
                  <h4 className="text-xs font-semibold">{claim.title}</h4>
                  <p className="text-[10px] text-[#7A7A7A]">{claim.id} • {claim.date}</p>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 text-xs">
                <div>
                  <span className="text-[10px] text-[#7A7A7A] block">Claimed Amount</span>
                  <span className="font-semibold">{claim.amount}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#7A7A7A] block">Covered</span>
                  <span className="font-semibold text-[#4CAF50]">{claim.covered}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[rgba(122,229,130,0.15)] text-[#4CAF50]">
                  {claim.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
