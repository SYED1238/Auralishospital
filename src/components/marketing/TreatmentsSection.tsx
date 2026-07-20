"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const categories = [
  { name: "All", count: 24 },
  { name: "Cardiac", count: 6 },
  { name: "Neuro", count: 4 },
  { name: "Ortho", count: 5 },
  { name: "Oncology", count: 3 },
  { name: "Pediatric", count: 3 },
  { name: "Dental", count: 3 },
];

const treatments = [
  { name: "Coronary Bypass Surgery", dept: "Cardiac", success: "99.2%", duration: "4-6 hrs", recovery: "6-8 weeks", icon: "🫀", color: "#FF8E8E", description: "Restores blood flow to blocked coronary arteries using grafts from other vessels." },
  { name: "Brain Tumor Removal", dept: "Neuro", success: "96.8%", duration: "6-12 hrs", recovery: "8-12 weeks", icon: "🧠", color: "#A7D8FF", description: "Microsurgical removal of brain tumors with real-time MRI navigation and mapping." },
  { name: "Total Knee Replacement", dept: "Ortho", success: "98.5%", duration: "2-3 hrs", recovery: "6-12 weeks", icon: "🦴", color: "#D8F200", description: "Robotic-assisted joint replacement using 3D-printed custom implants." },
  { name: "Cardiac Catheterization", dept: "Cardiac", success: "99.5%", duration: "1-2 hrs", recovery: "1-2 days", icon: "💉", color: "#FF8E8E", description: "Minimally invasive diagnostic and interventional procedures for heart conditions." },
  { name: "Spinal Fusion", dept: "Ortho", success: "97.3%", duration: "3-5 hrs", recovery: "4-6 months", icon: "🦴", color: "#D8F200", description: "Stabilizes spinal segments using advanced titanium implants and bone grafts." },
  { name: "Chemotherapy", dept: "Oncology", success: "85%", duration: "Cycles", recovery: "Varies", icon: "💊", color: "#7AE582", description: "Targeted chemotherapy protocols using AI-optimized drug combinations." },
  { name: "Pediatric Heart Surgery", dept: "Pediatric", success: "98.1%", duration: "3-6 hrs", recovery: "4-8 weeks", icon: "👶", color: "#FFD97A", description: "Specialized cardiac procedures for congenital heart defects in children." },
  { name: "Dental Implants", dept: "Dental", success: "99.7%", duration: "1-2 hrs", recovery: "2-4 months", icon: "🦷", color: "#A7D8FF", description: "Precision-guided dental implant placement using 3D cone beam imaging." },
  { name: "Epilepsy Surgery", dept: "Neuro", success: "94.2%", duration: "4-8 hrs", recovery: "6-8 weeks", icon: "🧠", color: "#A7D8FF", description: "Resective surgery for drug-resistant epilepsy with intraoperative monitoring." },
];

export default function TreatmentsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All" ? treatments : treatments.filter((t) => t.dept === activeCategory);

  return (
    <section id="treatments" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(122,229,130,0.12)", border: "1px solid rgba(122,229,130,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">TREATMENTS & PROCEDURES</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Advanced Medical<br />Treatments
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">State-of-the-art procedures with industry-leading success rates, powered by AI precision and robotic assistance.</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div className="flex flex-wrap justify-center gap-2 mb-12" initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className="px-4 py-2 rounded-full text-xs font-medium transition-all"
              style={{
                background: activeCategory === cat.name ? "rgba(216,242,0,0.2)" : "rgba(0,0,0,0.03)",
                border: `1px solid ${activeCategory === cat.name ? "rgba(216,242,0,0.35)" : "rgba(0,0,0,0.06)"}`,
                color: activeCategory === cat.name ? "#181818" : "#7A7A7A",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.name} <span className="text-[#ABABAB] ml-1">({cat.count})</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Treatment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((t, i) => (
              <motion.div
                key={t.name}
                className="floating-card p-6 group cursor-pointer"
                style={{ borderRadius: 28 }}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, borderColor: `${t.color}25` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: `${t.color}12`, border: `1px solid ${t.color}20` }}>
                    {t.icon}
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full font-medium" style={{ background: `${t.color}12`, color: t.color === "#D8F200" ? "#8B8B00" : t.color }}>
                    {t.dept}
                  </span>
                </div>
                <h3 className="text-base font-bold mb-2">{t.name}</h3>
                <p className="text-xs text-[#7A7A7A] leading-relaxed mb-4">{t.description}</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "#F5F4F1" }}>
                    <div className="text-sm font-bold text-[#7AE582]">{t.success}</div>
                    <div className="text-[9px] text-[#ABABAB]">Success</div>
                  </div>
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "#F5F4F1" }}>
                    <div className="text-sm font-bold">{t.duration}</div>
                    <div className="text-[9px] text-[#ABABAB]">Duration</div>
                  </div>
                  <div className="p-2.5 rounded-xl text-center" style={{ background: "#F5F4F1" }}>
                    <div className="text-sm font-bold">{t.recovery}</div>
                    <div className="text-[9px] text-[#ABABAB]">Recovery</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
