"use client";

import { useRef, useState, useEffect } from "react";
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
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const filtered = activeCategory === "All" ? treatments : treatments.filter((t) => t.dept === activeCategory);
  const initialLimit = isMobile ? 3 : 6;
  const visibleTreatments = isExpanded ? filtered : filtered.slice(0, initialLimit);
  const hasMore = filtered.length > initialLimit;

  const handleToggle = () => {
    if (isExpanded) {
      setIsExpanded(false);
      document.getElementById("treatments")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section id="treatments" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(122,229,130,0.12)", border: "1px solid rgba(122,229,130,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">TREATMENTS & PROCEDURES</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Advanced Medical<br /><span className="text-gradient-vivid">Treatments</span>
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">State-of-the-art procedures with industry-leading success rates, powered by AI precision and robotic assistance.</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div className="flex flex-wrap justify-center gap-2 mb-12" initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}>
          {categories.map((cat) => (
            <motion.button
              key={cat.name}
              onClick={() => {
                setActiveCategory(cat.name);
                setIsExpanded(false);
              }}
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

        {/* Treatment Cards Grid: 3 columns x 2 rows (6 cards max on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleTreatments.map((t, i) => (
              <motion.div
                key={t.name}
                className="floating-card-premium stat-card-glow cursor-pointer group flex flex-col justify-between overflow-hidden relative shimmer-border"
                style={{
                  borderRadius: 32,
                  background: "#FFFFFF",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.06), 0 2px 12px rgba(0,0,0,0.03)",
                }}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 30 }}
                transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10 }}
              >
                {/* Upper Luminous Protocol Banner */}
                <div
                  className="relative p-5 pt-6 pb-12 overflow-hidden border-b border-black/[0.04]"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}25 0%, ${t.color}05 100%)`,
                  }}
                >
                  <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/70 backdrop-blur-sm border border-black/[0.05] text-[#181818]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7AE582] glow-dot" />
                      <span>AI-Guided Protocol</span>
                    </div>

                    <span className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded uppercase" style={{ background: `${t.color}20`, color: t.color === "#D8F200" ? "#8B8B00" : t.color }}>
                      {t.dept} Suite
                    </span>
                  </div>
                </div>

                {/* Overlapping Icon Badge */}
                <div className="px-6 -mt-10 relative z-20 flex items-end justify-between">
                  <motion.div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${t.color}30)`,
                      border: "3px solid #FFFFFF",
                      boxShadow: `0 12px 32px ${t.color}35`,
                    }}
                  >
                    {t.icon}
                  </motion.div>
                </div>

                {/* Body Content */}
                <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#181818] tracking-tight mb-2 group-hover:text-[#000000] transition-colors">
                      {t.name}
                    </h3>
                    <p className="text-xs text-[#686868] leading-relaxed line-clamp-3 bg-[#FAFAF8] p-3 rounded-xl border border-black/[0.03] mb-5 font-medium min-h-[56px]">
                      {t.description}
                    </p>
                  </div>

                  {/* Glass Bento Stats */}
                  <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl bg-[#F8F8F6] border border-black/[0.04] mb-5">
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#228B22]">{t.success}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Success</div>
                    </div>
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818]">{t.duration}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Duration</div>
                    </div>
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818]">{t.recovery}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Recovery</div>
                    </div>
                  </div>

                  {/* Always Visible Protocol CTA */}
                  <motion.a
                    href="#booking"
                    className="w-full py-3.5 rounded-2xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-all relative overflow-hidden shadow-sm bg-[#FAFAF8] text-[#181818] border border-black/[0.06] hover:border-[#D8F200] hover:bg-white"
                    whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>🔬 View Clinical Protocol & Book</span>
                    <span className="text-sm font-bold opacity-70">→</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Premium Pill Expand / Collapse Button */}
        {hasMore && (
          <motion.div className="mt-12 flex justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <motion.button
              onClick={handleToggle}
              className="px-7 py-3.5 rounded-full text-xs font-bold flex items-center gap-3 transition-all relative overflow-hidden group shadow-lg"
              style={{
                background: isExpanded ? "#181818" : "linear-gradient(135deg, #D8F200, #B8D000)",
                color: isExpanded ? "#FFFFFF" : "#181818",
                boxShadow: isExpanded
                  ? "0 10px 30px rgba(0,0,0,0.15)"
                  : "0 10px 30px rgba(216,242,0,0.35)",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: isExpanded
                  ? "0 15px 40px rgba(0,0,0,0.25)"
                  : "0 15px 40px rgba(216,242,0,0.5)",
              }}
              whileTap={{ scale: 0.96 }}
            >
              <span>{isExpanded ? "Show Less" : "View All Treatments"}</span>
              <motion.span
                className="inline-block text-sm"
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                ↓
              </motion.span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
