"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const familyMembers = [
  { id: 1, name: "Robert Sharma", relation: "Father", age: 68, bloodGroup: "O+", healthScore: 78, avatar: "👴", condition: "Hypertension", color: "#FF8E8E" },
  { id: 2, name: "Meena Sharma", relation: "Mother", age: 64, bloodGroup: "A+", healthScore: 84, avatar: "👵", condition: "Type 2 Diabetes", color: "#FFD97A" },
  { id: 3, name: "Aarav Sharma", relation: "Son", age: 12, bloodGroup: "O+", healthScore: 96, avatar: "👦", condition: "Healthy", color: "#7AE582" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function FamilyPage() {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Family Members</h2>
          <p className="text-xs text-[#7A7A7A]">Manage healthcare records and appointments for your family</p>
        </div>
        <motion.button
          onClick={() => setShowAdd(true)}
          className="px-5 py-2.5 rounded-2xl text-xs font-semibold"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          + Add Family Member
        </motion.button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {familyMembers.map((member) => (
          <motion.div
            key={member.id}
            variants={item}
            className="floating-card p-6 cursor-pointer"
            style={{ borderRadius: 28 }}
            whileHover={{ y: -4, borderColor: `${member.color}30` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl" style={{ background: `${member.color}15` }}>
                {member.avatar}
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-full font-medium" style={{ background: "#F5F4F1", color: "#7A7A7A" }}>
                {member.relation}
              </span>
            </div>

            <h3 className="text-base font-bold mb-0.5">{member.name}</h3>
            <p className="text-xs text-[#7A7A7A] mb-4">{member.age} yrs · Blood Group: <span className="font-semibold text-[#181818]">{member.bloodGroup}</span></p>

            <div className="p-3.5 rounded-2xl mb-4" style={{ background: "#F5F4F1" }}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-[#7A7A7A]">Primary Condition</span>
                <span className="font-medium">{member.condition}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7A7A7A]">Health Score</span>
                <span className="font-bold text-[#7AE582]">{member.healthScore}/100</span>
              </div>
            </div>

            <div className="flex gap-2">
              <motion.button className="flex-1 py-2 rounded-xl text-[11px] font-semibold" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }} whileHover={{ scale: 1.02 }}>
                Switch Profile
              </motion.button>
              <motion.button className="py-2 px-3 rounded-xl text-[11px] font-semibold" style={{ background: "rgba(216,242,0,0.15)" }} whileHover={{ scale: 1.02 }}>
                📅 Book
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
