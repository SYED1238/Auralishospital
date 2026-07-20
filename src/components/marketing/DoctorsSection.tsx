"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const doctors = [
  {
    name: "Dr. James Chen",
    specialty: "Senior Cardiologist",
    credentials: "MD, FACC, PhD",
    id: "AUR-1042",
    experience: "15 yrs",
    rating: "4.9",
    patients: "12,400+",
    avatar: "👨‍⚕️",
    available: true,
    color: "#FF8E8E",
    department: "Cardiology",
    tagline: "Pioneer in robotic minimally invasive coronary procedures.",
  },
  {
    name: "Dr. Sarah Kim",
    specialty: "Neurologist & Neurosurgeon",
    credentials: "MD, FAAN",
    id: "AUR-2089",
    experience: "12 yrs",
    rating: "4.8",
    patients: "9,200+",
    avatar: "👩‍⚕️",
    available: true,
    color: "#A7D8FF",
    department: "Neurology",
    tagline: "Specialist in AI-mapped deep brain stimulation & epilepsy.",
  },
  {
    name: "Dr. Michael Ross",
    specialty: "Chief Orthopedic Surgeon",
    credentials: "MD, FAAOS",
    id: "AUR-3104",
    experience: "18 yrs",
    rating: "4.9",
    patients: "15,600+",
    avatar: "👨‍⚕️",
    available: false,
    color: "#D8F200",
    department: "Orthopedics",
    tagline: "World-renowned 3D custom joint reconstruction lead.",
  },
  {
    name: "Dr. Emily Park",
    specialty: "Head Pediatrician",
    credentials: "MD, FAAP",
    id: "AUR-4051",
    experience: "10 yrs",
    rating: "4.9",
    patients: "8,300+",
    avatar: "👩‍⚕️",
    available: true,
    color: "#7AE582",
    department: "Pediatrics",
    tagline: "Dedicated to neonatal intensive care & developmental wellness.",
  },
  {
    name: "Dr. Robert Hayes",
    specialty: "Emergency Trauma Lead",
    credentials: "MD, FACEP",
    id: "AUR-5012",
    experience: "14 yrs",
    rating: "4.9",
    patients: "20,100+",
    avatar: "👨‍⚕️",
    available: true,
    color: "#FF8E8E",
    department: "Emergency",
    tagline: "Commanding Level-1 rapid resuscitation & helicopter triage.",
  },
  {
    name: "Dr. Lisa Patel",
    specialty: "Senior Intensivist",
    credentials: "MD, FCCM",
    id: "AUR-6078",
    experience: "11 yrs",
    rating: "4.8",
    patients: "7,800+",
    avatar: "👩‍⚕️",
    available: true,
    color: "#FFD97A",
    department: "ICU",
    tagline: "Expert in continuous multi-organ vitals telemetry & recovery.",
  },
  {
    name: "Dr. Thomas Wright",
    specialty: "Lead Diagnostic Radiologist",
    credentials: "MD, FACR",
    id: "AUR-7033",
    experience: "16 yrs",
    rating: "4.8",
    patients: "25,400+",
    avatar: "👨‍⚕️",
    available: false,
    color: "#A7D8FF",
    department: "Radiology",
    tagline: "Precision 3D/4D MRI imaging & neural network diagnostics.",
  },
  {
    name: "Dr. Anna White",
    specialty: "Maxillofacial & Dental Surgeon",
    credentials: "DDS, MD",
    id: "AUR-8091",
    experience: "9 yrs",
    rating: "4.7",
    patients: "6,500+",
    avatar: "👩‍⚕️",
    available: true,
    color: "#7AE582",
    department: "Dental",
    tagline: "Advanced robotic reconstructive & micro-vascular dentistry.",
  },
];

export default function DoctorsSection() {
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
  const visibleDoctors = isExpanded ? doctors : doctors.slice(0, initialLimit);
  const hasMore = doctors.length > initialLimit;

  const handleToggle = () => {
    if (isExpanded) {
      setIsExpanded(false);
      document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section id="doctors" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-6 shimmer-border" style={{ background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(12px)" }}>
            <span className="w-2 h-2 rounded-full bg-[#D8F200] glow-dot" />
            <span className="text-xs font-bold tracking-[0.15em] text-[#181818] uppercase">Auralis Clinical Faculty</span>
          </motion.div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Meet Our <span className="text-gradient-vivid">Doctors</span>
          </h2>
          <p className="text-base sm:text-lg text-[#7A7A7A] max-w-xl mx-auto leading-relaxed">
            World-class specialists trained at leading medical institutions, equipped with AI-powered diagnostic suites for unmatched precision.
          </p>
        </motion.div>

        {/* ═══ JAW-DROPPING FACULTY CREDENTIAL CARDS GRID ═══ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleDoctors.map((doc, i) => (
              <motion.div
                key={doc.name}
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
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -10 }}
              >
                {/* Upper Luminous Banner / ID Badge Header */}
                <div
                  className="relative p-5 pt-6 pb-12 overflow-hidden border-b border-black/[0.04]"
                  style={{
                    background: `linear-gradient(135deg, ${doc.color}25 0%, ${doc.color}05 100%)`,
                  }}
                >
                  {/* Background Grid Pattern inside Banner */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                  {/* Top Status & ID Header Strip */}
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                    {/* Live Status Pill */}
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide"
                      style={{
                        background: doc.available ? "rgba(122,229,130,0.2)" : "rgba(171,171,171,0.2)",
                        color: doc.available ? "#1F7A26" : "#686868",
                        border: `1px solid ${doc.available ? "rgba(122,229,130,0.5)" : "rgba(171,171,171,0.4)"}`,
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ background: doc.available ? "#7AE582" : "#ABABAB" }}
                      />
                      <span>{doc.available ? "AVAILABLE NOW" : "IN SURGERY"}</span>
                    </div>

                    {/* Credential ID Badge */}
                    <div className="text-[10px] font-mono font-bold tracking-wider text-[#7A7A7A] px-2 py-0.5 rounded bg-white/60 backdrop-blur-sm border border-black/[0.05]">
                      {doc.id}
                    </div>
                  </div>

                  {/* Specialty Department Tag floating top right */}
                  <div className="absolute -bottom-3 right-5 z-20">
                    <span
                      className="text-[10px] font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm"
                      style={{
                        background: doc.color === "#D8F200" ? "#181818" : doc.color,
                        color: doc.color === "#D8F200" ? "#D8F200" : "#FFFFFF",
                      }}
                    >
                      {doc.department}
                    </span>
                  </div>
                </div>

                {/* Center Avatar Overlapping Banner */}
                <div className="px-6 -mt-10 relative z-20 flex items-end justify-between">
                  <div className="relative">
                    <motion.div
                      className="w-22 h-22 rounded-3xl flex items-center justify-center text-4xl shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, #FFFFFF, ${doc.color}25)`,
                        border: "3px solid #FFFFFF",
                        boxShadow: `0 12px 32px ${doc.color}35`,
                      }}
                    >
                      {doc.avatar}
                    </motion.div>
                    {/* Qualification Badge Overlay */}
                    <div className="absolute -bottom-2 -right-3 px-2 py-0.5 rounded-md bg-[#181818] text-[#FFFFFF] text-[9px] font-mono font-bold shadow">
                      {doc.credentials.split(",")[0]}
                    </div>
                  </div>
                </div>

                {/* Card Body Content */}
                <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-[#181818] tracking-tight group-hover:text-[#000000] transition-colors">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-semibold tracking-wide text-[#7A7A7A]">
                        {doc.specialty} • <span className="font-mono text-[11px] text-[#ABABAB]">{doc.credentials}</span>
                      </p>
                    </div>

                    <p className="text-xs text-[#686868] leading-relaxed line-clamp-2 min-h-[36px] bg-[#FAFAF8] p-2.5 rounded-xl border border-black/[0.03] mb-5 font-medium">
                      "{doc.tagline}"
                    </p>
                  </div>

                  {/* Luxury Glass Stat Strip */}
                  <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl bg-[#F8F8F6] border border-black/[0.04] mb-5">
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818]">{doc.experience}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Experience</div>
                    </div>
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818] flex items-center justify-center gap-0.5">
                        <span className="text-[#E5B800] text-sm">★</span> {doc.rating}
                      </div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Rating</div>
                    </div>
                    <div className="text-center py-2 px-1 rounded-xl bg-white/80 shadow-2xs border border-black/[0.02]">
                      <div className="text-xs sm:text-sm font-black text-[#181818]">{doc.patients}</div>
                      <div className="text-[9px] font-bold text-[#8A8A8A] uppercase tracking-wider mt-0.5">Patients</div>
                    </div>
                  </div>

                  {/* Always Visible High-Impact CTA Button */}
                  <motion.a
                    href="#booking"
                    className="w-full py-3.5 rounded-2xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-all relative overflow-hidden shadow-sm"
                    style={{
                      background: doc.available
                        ? "linear-gradient(135deg, #D8F200 0%, #B8D000 100%)"
                        : "#EFECE8",
                      color: doc.available ? "#181818" : "#7A7A7A",
                      border: doc.available ? "1px solid rgba(216,242,0,0.5)" : "1px solid rgba(0,0,0,0.06)",
                    }}
                    whileHover={doc.available ? { scale: 1.02, boxShadow: "0 8px 24px rgba(216,242,0,0.4)" } : {}}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{doc.available ? "📅 Book Priority Appointment" : "🔔 Notify When Available"}</span>
                    <span className="text-sm font-bold opacity-70">→</span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Premium Pill Expand / Collapse Button */}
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
              <span>{isExpanded ? "Show Fewer Specialists" : "View All 8 Faculty Doctors"}</span>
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
