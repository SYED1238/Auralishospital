"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const departments = [
  {
    name: "Cardiology",
    icon: "🫀",
    wingCode: "WING-C101",
    head: "Dr. James Chen",
    headTitle: "Chief of Cardiology",
    headAvatar: "👨‍⚕️",
    patients: 245,
    beds: "48 Beds",
    color: "#FF8E8E",
    description: "Advanced interventional cardiology, robotic bypass surgery & 24/7 cardiac telemetry suites.",
    status: "Active Wing",
    rating: "4.9",
    tagline: "World-leading cardiovascular surgical care.",
  },
  {
    name: "Neurology",
    icon: "🧠",
    wingCode: "WING-N204",
    head: "Dr. Sarah Kim",
    headTitle: "Director of Neuro-Sciences",
    headAvatar: "👩‍⚕️",
    patients: 189,
    beds: "36 Beds",
    color: "#A7D8FF",
    description: "State-of-the-art neuroimaging, deep brain stimulation & stroke rehabilitation institute.",
    status: "Active Wing",
    rating: "4.8",
    tagline: "Precision neural mapping & brain surgery.",
  },
  {
    name: "Orthopedics",
    icon: "🦴",
    wingCode: "WING-O305",
    head: "Dr. Michael Ross",
    headTitle: "Head Orthopedic Surgeon",
    headAvatar: "👨‍⚕️",
    patients: 167,
    beds: "32 Beds",
    color: "#D8F200",
    description: "3D-printed custom joint replacements, sports medicine & spine reconstruction suites.",
    status: "Active Wing",
    rating: "4.9",
    tagline: "Robotic-assisted bone & joint restoration.",
  },
  {
    name: "Pediatrics",
    icon: "👶",
    wingCode: "WING-P402",
    head: "Dr. Emily Park",
    headTitle: "Lead Pediatric Specialist",
    headAvatar: "👩‍⚕️",
    patients: 203,
    beds: "40 Beds",
    color: "#7AE582",
    description: "Holistic child & adolescent wellness, level-3 neonatal intensive care & pediatric cardiology.",
    status: "Active Wing",
    rating: "4.9",
    tagline: "Gentle, compassionate healthcare for children.",
  },
  {
    name: "ENT Suite",
    icon: "👂",
    wingCode: "WING-E108",
    head: "Dr. David Lee",
    headTitle: "Senior Otolaryngologist",
    headAvatar: "👨‍⚕️",
    patients: 134,
    beds: "24 Beds",
    color: "#FFD97A",
    description: "Micro-endoscopic sinus surgery, cochlear implant center & comprehensive vocal cord therapy.",
    status: "Active Wing",
    rating: "4.7",
    tagline: "Precision microsurgery for ear, nose & throat.",
  },
  {
    name: "Dental & Oral",
    icon: "🦷",
    wingCode: "WING-D501",
    head: "Dr. Anna White",
    headTitle: "Maxillofacial Surgeon",
    headAvatar: "👩‍⚕️",
    patients: 156,
    beds: "20 Beds",
    color: "#A7D8FF",
    description: "3D Cone-beam guided dental implants, full mouth reconstruction & maxillofacial trauma care.",
    status: "Active Wing",
    rating: "4.8",
    tagline: "Next-gen robotic & aesthetic dental surgical care.",
  },
  {
    name: "Emergency Trauma",
    icon: "🚨",
    wingCode: "WING-T001",
    head: "Dr. Robert Hayes",
    headTitle: "Trauma Center Commander",
    headAvatar: "👨‍⚕️",
    patients: 89,
    beds: "30 Bays",
    color: "#FF8E8E",
    description: "Level-1 around-the-clock emergency room, rooftop helipad access & rapid resuscitation bays.",
    status: "Priority Response",
    rating: "4.9",
    tagline: "Immediate critical resuscitation when seconds count.",
  },
  {
    name: "Intensive Care (ICU)",
    icon: "💉",
    wingCode: "WING-I009",
    head: "Dr. Lisa Patel",
    headTitle: "ICU Medical Director",
    headAvatar: "👩‍⚕️",
    patients: 28,
    beds: "16 ICU Beds",
    color: "#FF8E8E",
    description: "Continuous multi-organ vital telemetry, ventilator support & 1-on-1 critical nursing care.",
    status: "High Load",
    rating: "4.9",
    tagline: "Life-saving telemetry & critical monitoring.",
  },
  {
    name: "Diagnostic Radiology",
    icon: "📡",
    wingCode: "WING-R201",
    head: "Dr. Thomas Wright",
    headTitle: "Chief of Radiology",
    headAvatar: "👨‍⚕️",
    patients: 312,
    beds: "12 Suites",
    color: "#D8F200",
    description: "Ultra-high resolution 3T/7T MRI scanners, dual-source CT imaging & AI automated diagnostics.",
    status: "Active Wing",
    rating: "4.8",
    tagline: "Advanced 3D/4D imaging & neural networks.",
  },
];

export default function DepartmentsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const initialLimit = isMobile ? 3 : 6;
  const visibleDepartments = isExpanded ? departments : departments.slice(0, initialLimit);
  const hasMore = departments.length > initialLimit;

  const handleToggle = () => {
    if (isExpanded) {
      setIsExpanded(false);
      document.getElementById("departments")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section id="departments" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-6 shimmer-border"
            style={{ background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(12px)" }}
          >
            <span className="w-2 h-2 rounded-full bg-[#7AE582] glow-dot" />
            <span className="text-xs font-bold tracking-[0.15em] text-[#181818] uppercase">SPECIALIZED CARE CENTERS</span>
          </motion.div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Hospital <span className="text-gradient-vivid">Departments</span>
          </h2>
          <p className="text-base sm:text-lg text-[#7A7A7A] max-w-xl mx-auto leading-relaxed">
            Nine world-class clinical wings staffed by leading specialists — equipped with robotic surgery suites and AI diagnostics across every discipline.
          </p>
        </motion.div>

        {/* ═══ JAW-DROPPING DEPARTMENT WING CARDS GRID (6 VISIBLE, REST VIEW MORE) ═══ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleDepartments.map((dept, i) => (
              <motion.div
                key={dept.name}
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
                {/* Upper Luminous Department Banner */}
                <div
                  className="relative p-5 pt-6 pb-12 overflow-hidden border-b border-black/[0.04]"
                  style={{
                    background: `linear-gradient(135deg, ${dept.color}25 0%, ${dept.color}05 100%)`,
                  }}
                >
                  {/* Background Grid Pattern */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                  {/* Top Status & Wing Code Header Strip */}
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                    {/* Status Pill */}
                    <div
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase"
                      style={{
                        background: dept.status === "High Load" ? "rgba(255,142,142,0.2)" : "rgba(122,229,130,0.2)",
                        color: dept.status === "High Load" ? "#D32F2F" : "#1F7A26",
                        border: `1px solid ${dept.status === "High Load" ? "rgba(255,142,142,0.5)" : "rgba(122,229,130,0.5)"}`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: dept.status === "High Load" ? "#FF4D4D" : "#7AE582" }}
                      />
                      <span>{dept.status}</span>
                    </div>

                    {/* Wing Code Badge */}
                    <div className="text-[10px] font-mono font-bold tracking-wider text-[#7A7A7A] px-2.5 py-0.5 rounded bg-white/70 backdrop-blur-sm border border-black/[0.05]">
                      {dept.wingCode}
                    </div>
                  </div>
                </div>

                {/* Overlapping Centerpiece Icon Badge */}
                <div className="px-6 -mt-10 relative z-20 flex items-end justify-between">
                  <motion.div
                    className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${dept.color}30)`,
                      border: "3px solid #FFFFFF",
                      boxShadow: `0 12px 32px ${dept.color}35`,
                    }}
                  >
                    {dept.icon}
                  </motion.div>

                  <span
                    className="text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm mb-1"
                    style={{
                      background: dept.color === "#D8F200" ? "#181818" : dept.color,
                      color: dept.color === "#D8F200" ? "#D8F200" : "#FFFFFF",
                    }}
                  >
                    Clinical Wing
                  </span>
                </div>

                {/* Card Body Content */}
                <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#181818] tracking-tight mb-2 group-hover:text-[#000000] transition-colors">
                      {dept.name}
                    </h3>

                    <p className="text-xs text-[#686868] leading-relaxed line-clamp-3 bg-[#FAFAF8] p-3 rounded-xl border border-black/[0.03] mb-4 font-medium min-h-[56px]">
                      {dept.description}
                    </p>

                    {/* Department Head Pill */}
                    <div className="p-2.5 rounded-2xl mb-5 flex items-center gap-3 bg-white border border-black/[0.05] shadow-2xs">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shadow-2xs" style={{ background: `${dept.color}18`, border: `1px solid ${dept.color}25` }}>
                        {dept.headAvatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#181818] truncate">{dept.head}</p>
                        <p className="text-[10px] font-medium text-[#7A7A7A] truncate">{dept.headTitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Luxury Glass Bento Stats */}
                  <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl bg-[#F8F8F6] border border-black/[0.04] mb-5">
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818]">{dept.patients}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Patients</div>
                    </div>
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818]">{dept.beds}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Capacity</div>
                    </div>
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818] flex items-center justify-center gap-0.5">
                        <span className="text-[#E5B800] text-sm">★</span> {dept.rating}
                      </div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Rating</div>
                    </div>
                  </div>

                  {/* Always Visible High-Impact Wing CTA Button */}
                  <motion.a
                    href="#booking"
                    className="w-full py-3.5 rounded-2xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-all relative overflow-hidden shadow-sm bg-[#FAFAF8] text-[#181818] border border-black/[0.06] hover:border-[#D8F200] hover:bg-white"
                    whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>🏥 Explore Wing & Book Care</span>
                    <span className="text-sm font-bold opacity-70">→</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Premium Pill Expand / Collapse Button (Show 6 / Show Fewer) */}
        {hasMore && (
          <motion.div className="mt-16 flex justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <motion.button
              onClick={handleToggle}
              className="px-8 py-4 rounded-full text-xs sm:text-sm font-bold flex items-center gap-3 transition-all relative overflow-hidden group shadow-xl shimmer-border"
              style={{
                background: isExpanded ? "#181818" : "linear-gradient(135deg, #D8F200, #B8D000)",
                color: isExpanded ? "#FFFFFF" : "#181818",
                boxShadow: isExpanded
                  ? "0 12px 36px rgba(0,0,0,0.2)"
                  : "0 12px 36px rgba(216,242,0,0.4)",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: isExpanded
                  ? "0 18px 48px rgba(0,0,0,0.3)"
                  : "0 18px 48px rgba(216,242,0,0.55)",
              }}
              whileTap={{ scale: 0.96 }}
            >
              <span>{isExpanded ? "Show Fewer Departments" : `View All ${departments.length} Specialized Departments`}</span>
              <motion.span
                className="inline-block text-base"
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
