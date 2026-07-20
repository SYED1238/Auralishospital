"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const departments = [
  {
    name: "Cardiology",
    icon: "🫀",
    head: "Dr. James Chen",
    patients: 245,
    beds: 48,
    color: "#FF8E8E",
    description: "Heart and cardiovascular system care",
    status: "Active",
    rating: 4.9,
  },
  {
    name: "Neurology",
    icon: "🧠",
    head: "Dr. Sarah Kim",
    patients: 189,
    beds: 36,
    color: "#A7D8FF",
    description: "Brain and nervous system disorders",
    status: "Active",
    rating: 4.8,
  },
  {
    name: "Orthopedics",
    icon: "🦴",
    head: "Dr. Michael Ross",
    patients: 167,
    beds: 32,
    color: "#D8F200",
    description: "Bones, joints, and musculoskeletal",
    status: "Active",
    rating: 4.9,
  },
  {
    name: "Pediatrics",
    icon: "👶",
    head: "Dr. Emily Park",
    patients: 203,
    beds: 40,
    color: "#7AE582",
    description: "Child and adolescent medicine",
    status: "Active",
    rating: 4.9,
  },
  {
    name: "ENT",
    icon: "👂",
    head: "Dr. David Lee",
    patients: 134,
    beds: 24,
    color: "#FFD97A",
    description: "Ear, nose, and throat specialist",
    status: "Active",
    rating: 4.7,
  },
  {
    name: "Dental",
    icon: "🦷",
    head: "Dr. Anna White",
    patients: 156,
    beds: 20,
    color: "#A7D8FF",
    description: "Oral health and dental surgery",
    status: "Active",
    rating: 4.8,
  },
  {
    name: "Emergency",
    icon: "🚨",
    head: "Dr. Robert Hayes",
    patients: 89,
    beds: 30,
    color: "#FF8E8E",
    description: "24/7 emergency trauma care",
    status: "Active",
    rating: 4.9,
  },
  {
    name: "ICU",
    icon: "💉",
    head: "Dr. Lisa Patel",
    patients: 28,
    beds: 16,
    color: "#FF8E8E",
    description: "Intensive critical care unit",
    status: "High Load",
    rating: 4.9,
  },
  {
    name: "Radiology",
    icon: "📡",
    head: "Dr. Thomas Wright",
    patients: 312,
    beds: 12,
    color: "#D8F200",
    description: "Medical imaging and diagnostics",
    status: "Active",
    rating: 4.8,
  },
];

export default function DepartmentsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="departments" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(122,229,130,0.12)", border: "1px solid rgba(122,229,130,0.25)" }}
          >
            <span className="text-xs font-medium tracking-wide">SPECIALIZED CARE</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Hospital Departments
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">
            Nine world-class departments staffed by leading specialists — delivering comprehensive care across every discipline.
          </p>
        </motion.div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {departments.map((dept, i) => (
            <motion.div
              key={dept.name}
              className="floating-card p-6 cursor-pointer group"
              style={{ borderRadius: 28 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{
                y: -6,
                boxShadow: `0 16px 64px ${dept.color}15, 0 4px 16px rgba(0,0,0,0.04)`,
                borderColor: `${dept.color}25`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: `${dept.color}12`, border: `1px solid ${dept.color}20` }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {dept.icon}
                </motion.div>
                <span
                  className="text-[10px] px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: dept.status === "High Load" ? "rgba(255,142,142,0.15)" : "rgba(122,229,130,0.15)",
                    color: dept.status === "High Load" ? "#E06060" : "#4CAF50",
                  }}
                >
                  {dept.status}
                </span>
              </div>

              <h3 className="text-base font-bold mb-1">{dept.name}</h3>
              <p className="text-xs text-[#7A7A7A] mb-4">{dept.description}</p>

              <div className="p-3 rounded-2xl mb-3" style={{ background: "#F5F4F1" }}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${dept.color}20` }}>
                    <span className="text-[10px]">👨‍⚕️</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium">{dept.head}</p>
                    <p className="text-[9px] text-[#ABABAB]">Department Head</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="text-center">
                  <p className="text-base font-bold">{dept.patients}</p>
                  <p className="text-[9px] text-[#7A7A7A]">Patients</p>
                </div>
                <div className="text-center">
                  <p className="text-base font-bold">{dept.beds}</p>
                  <p className="text-[9px] text-[#7A7A7A]">Beds</p>
                </div>
                <div className="text-center">
                  <p className="text-base font-bold">⭐ {dept.rating}</p>
                  <p className="text-[9px] text-[#7A7A7A]">Rating</p>
                </div>
              </div>

              {/* Hover Arrow */}
              <motion.div
                className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: -10 }}
                whileHover={{ x: 0 }}
              >
                <span className="text-[11px] font-medium" style={{ color: dept.color }}>View Department</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={dept.color} strokeWidth="2" strokeLinecap="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
