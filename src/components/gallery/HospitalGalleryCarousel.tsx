"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DepartmentSlide {
  id: number;
  index: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  bgGradient: string;
  highlights: string[];
  stats: { label: string; value: string };
  imagePlaceholder: string;
  imageUrl?: string;
}

const departmentSlides: DepartmentSlide[] = [
  {
    id: 1,
    index: "01",
    name: "Emergency & Level-1 Trauma",
    tagline: "Sub-7 Minute Response Time",
    description: "24/7 hyper-responsive trauma bays equipped with life support systems, instant CT/X-Ray triage, and helicopter evacuation helipad.",
    icon: "🚨",
    color: "#FF8E8E",
    bgGradient: "linear-gradient(135deg, rgba(255,142,142,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["Sub-7 Min Dispatch", "Trauma Bays", "Helipad Access"],
    stats: { label: "Emergency Bays", value: "30 Suites" },
    imagePlaceholder: "🏥",
    imageUrl: "/images/emergency_trauma.jpg",
  },
  {
    id: 2,
    index: "02",
    name: "Cardiology & Cardiac Surgery",
    tagline: "99.2% Surgical Success Rate",
    description: "State-of-the-art cath labs, hybrid cardiac operation theatres, 3D echocardiography, and minimally invasive coronary bypass.",
    icon: "🫀",
    color: "#D8F200",
    bgGradient: "linear-gradient(135deg, rgba(216,242,0,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["Hybrid Cath Lab", "Minimally Invasive", "3D Echo"],
    stats: { label: "Annual Procedures", value: "5,400+" },
    imagePlaceholder: "💓",
    imageUrl: "/images/cardiology.jpg",
  },
  {
    id: 3,
    index: "03",
    name: "Neurology & Brain Mapping",
    tagline: "Intraoperative MRI Navigation",
    description: "Advanced neurosurgical suites with real-time brain mapping, microsurgery robotics, and comprehensive stroke response teams.",
    icon: "🧠",
    color: "#A7D8FF",
    bgGradient: "linear-gradient(135deg, rgba(167,216,255,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["Brain Mapping", "Stroke Response", "Microsurgery"],
    stats: { label: "NeuroSurgeries", value: "2,100+" },
    imagePlaceholder: "🔬",
    imageUrl: "/images/neurology.jpg",
  },
  {
    id: 4,
    index: "04",
    name: "Orthopedics & Joint Robotics",
    tagline: "Robotic-Assisted Precision",
    description: "Custom 3D-printed joint implants, robotic total knee and hip replacements, and sports medicine rehabilitation units.",
    icon: "🦴",
    color: "#7AE582",
    bgGradient: "linear-gradient(135deg, rgba(122,229,130,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["Robotic Knee/Hip", "3D Implants", "Sports Rehab"],
    stats: { label: "Recovery Rate", value: "98.5%" },
    imagePlaceholder: "🏃",
    imageUrl: "/images/orthopedics.jpg",
  },
  {
    id: 5,
    index: "05",
    name: "Pediatrics & Neonatal Care",
    tagline: "Child-Centric Healing Environment",
    description: "Dedicated Level-4 NICU with family-centered rooms, pediatric cardiac care, and child psychologists fostering gentle recovery.",
    icon: "👶",
    color: "#FFD97A",
    bgGradient: "linear-gradient(135deg, rgba(255,217,122,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["Level-4 NICU", "Pediatric Surgery", "Child Friendly"],
    stats: { label: "NICU Beds", value: "40 Units" },
    imagePlaceholder: "🧸",
    imageUrl: "/images/pediatrics.jpg",
  },
  {
    id: 6,
    index: "06",
    name: "Radiology & 3D Imaging",
    tagline: "Low-Dose AI Scanning",
    description: "3T MRI scanners, 512-slice CT imaging, cone-beam radiography, and neural network organ segmentations.",
    icon: "📡",
    color: "#A7D8FF",
    bgGradient: "linear-gradient(135deg, rgba(167,216,255,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["3T MRI", "512-Slice CT", "AI Diagnostics"],
    stats: { label: "Daily Scans", value: "350+" },
    imagePlaceholder: "📷",
    imageUrl: "/images/radiology.jpg",
  },
  {
    id: 7,
    index: "07",
    name: "Intensive Care Unit (ICU)",
    tagline: "1:1 Patient-to-Nurse Ratio",
    description: "Continuous multi-parameter vital telemetry, isolated negative-pressure suites, and dedicated critical care intensivists.",
    icon: "💉",
    color: "#FF8E8E",
    bgGradient: "linear-gradient(135deg, rgba(255,142,142,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["1:1 Nurse Ratio", "Vital Telemetry", "Isolation Suites"],
    stats: { label: "ICU Beds", value: "16 Units" },
    imagePlaceholder: "🩺",
    imageUrl: "/images/icu.jpg",
  },
  {
    id: 8,
    index: "08",
    name: "Robotic Operation Theatre",
    tagline: "HEPA 0.3μ Air Filtration",
    description: "Ultra-clean laminar airflow surgical suites equipped with da Vinci surgical robotics, 4K endoscopic towers, and AI navigation.",
    icon: "🔪",
    color: "#D8F200",
    bgGradient: "linear-gradient(135deg, rgba(216,242,0,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["da Vinci Robotics", "Laminar Airflow", "4K Endoscopy"],
    stats: { label: "Active ORs", value: "12 Suites" },
    imagePlaceholder: "⚙️",
    imageUrl: "/images/robotic_or.jpg",
  },
  {
    id: 9,
    index: "09",
    name: "Pathology & Automated Lab",
    tagline: "High-Throughput Analyzers",
    description: "Fully automated blood robotic analyzer tracks processing over 2,000 samples daily with electronic verification.",
    icon: "🧪",
    color: "#7AE582",
    bgGradient: "linear-gradient(135deg, rgba(122,229,130,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["Robotic Analyzers", "2,000+ Daily Tests", "Instant Sync"],
    stats: { label: "Turnaround", value: "< 2 Hours" },
    imagePlaceholder: "🧫",
    imageUrl: "/images/pathology.jpg",
  },
  {
    id: 10,
    index: "10",
    name: "Oncology & Targeted Therapy",
    tagline: "Precision Molecular Medicine",
    description: "Comprehensive cancer care center featuring linear accelerator radiation, immunotherapy suites, and molecular tumor boards.",
    icon: "🧬",
    color: "#FF8E8E",
    bgGradient: "linear-gradient(135deg, rgba(255,142,142,0.15) 0%, rgba(15,15,18,0.92) 100%)",
    highlights: ["LINAC Radiation", "Immunotherapy", "Tumor Boards"],
    stats: { label: "Remission Rate", value: "88%" },
    imagePlaceholder: "💊",
    imageUrl: "/images/oncology.jpg",
  },
];

export default function HospitalGalleryCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = departmentSlides[activeIdx];

  // Autoplay functionality
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % departmentSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % departmentSlides.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev - 1 + departmentSlides.length) % departmentSlides.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNext = () => setActiveIdx((prev) => (prev + 1) % departmentSlides.length);
  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + departmentSlides.length) % departmentSlides.length);

  return (
    <section
      id="cinematic-gallery"
      ref={containerRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[740px] flex items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ─── DYNAMIC SHARP BACKGROUND WITH PHOTO OVERLAY ─── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {current.imageUrl ? (
            <div className="absolute inset-0">
              {/* Ultra-Sharp 2K Image Background (NO BLUR) */}
              <img
                src={current.imageUrl}
                alt={current.name}
                className="w-full h-full object-cover filter brightness-[0.55] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F12] via-[rgba(15,15,18,0.7)] to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-transparent to-[#0F0F12]" />
            </div>
          ) : (
            <div className="absolute inset-0" style={{ background: current.bgGradient }} />
          )}

          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* ─── LEFT SIDE: STORYTELLING CONTENT ─── */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Slide Progress Indicator Header */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl sm:text-4xl font-bold font-mono text-white tracking-wider">
                {current.index}
              </span>
              <span className="text-xs text-[#ABABAB] font-mono">/ {departmentSlides.length.toString().padStart(2, "0")}</span>
              
              {/* Progress Line */}
              <div className="flex-1 h-0.5 bg-[rgba(255,255,255,0.2)] rounded-full overflow-hidden max-w-[160px]">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: current.color }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${((activeIdx + 1) / departmentSlides.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Department Icon & Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + "-badge"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="flex items-center gap-3 mb-4"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg backdrop-blur-md"
                  style={{ background: `${current.color}30`, border: `1px solid ${current.color}50` }}
                >
                  {current.icon}
                </div>
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md"
                  style={{ background: "rgba(0,0,0,0.5)", color: current.color === "#D8F200" ? "#D8F200" : current.color, border: `1px solid ${current.color}40` }}
                >
                  {current.tagline}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* Department Name */}
            <AnimatePresence mode="wait">
              <motion.h2
                key={current.id + "-title"}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4 leading-tight drop-shadow-lg"
              >
                {current.name}
              </motion.h2>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id + "-desc"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-sm sm:text-base text-[#E5E5E5] leading-relaxed mb-6 max-w-xl drop-shadow"
              >
                {current.description}
              </motion.p>
            </AnimatePresence>

            {/* Highlights List & Stat */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + "-highlights"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="flex flex-wrap items-center gap-3 mb-8"
              >
                {current.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-xs px-3.5 py-1.5 rounded-xl font-semibold backdrop-blur-md"
                    style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.2)", color: "#FFFFFF" }}
                  >
                    ✦ {h}
                  </span>
                ))}
                <div className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[rgba(0,0,0,0.6)] border border-[rgba(255,255,255,0.2)] text-[#D8F200]">
                  {current.stats.label}: {current.stats.value}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Action Buttons & Arrows */}
            <div className="flex items-center gap-4 flex-wrap">
              <motion.a
                href="#booking"
                className="px-7 py-3.5 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-xl"
                style={{ background: current.color, color: "#181818" }}
                whileHover={{ scale: 1.05, boxShadow: `0 8px 30px ${current.color}50` }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Department →
              </motion.a>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2">
                <motion.button
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md text-white text-lg border border-[rgba(255,255,255,0.2)]"
                  style={{ background: "rgba(0,0,0,0.4)" }}
                  whileHover={{ scale: 1.1, background: "rgba(255,255,255,0.25)" }}
                  whileTap={{ scale: 0.9 }}
                >
                  ←
                </motion.button>
                <motion.button
                  onClick={handleNext}
                  className="w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md text-white text-lg border border-[rgba(255,255,255,0.2)]"
                  style={{ background: "rgba(0,0,0,0.4)" }}
                  whileHover={{ scale: 1.1, background: "rgba(255,255,255,0.25)" }}
                  whileTap={{ scale: 0.9 }}
                >
                  →
                </motion.button>
              </div>
            </div>
          </div>

          {/* ─── RIGHT SIDE: FULL-SHARP 2K PHOTO CARD STACK ─── */}
          <div className="lg:col-span-6 flex justify-center items-center relative min-h-[420px]">
            <div className="relative w-full max-w-md h-[400px]">
              {departmentSlides.map((slide, idx) => {
                const isCurrent = idx === activeIdx;
                const isNext = idx === (activeIdx + 1) % departmentSlides.length;
                const isPrev = idx === (activeIdx - 1 + departmentSlides.length) % departmentSlides.length;

                if (!isCurrent && !isNext && !isPrev) return null;

                let zIndex = 10;
                let scale = 0.85;
                let opacity = 0.4;
                let translateX = 40;
                let translateY = 20;

                if (isCurrent) {
                  zIndex = 30;
                  scale = 1;
                  opacity = 1;
                  translateX = 0;
                  translateY = 0;
                } else if (isNext) {
                  zIndex = 20;
                  scale = 0.92;
                  opacity = 0.6;
                  translateX = 30;
                  translateY = 15;
                } else if (isPrev) {
                  zIndex = 10;
                  scale = 0.85;
                  opacity = 0.3;
                  translateX = -30;
                  translateY = -15;
                }

                return (
                  <motion.div
                    key={slide.id}
                    className="absolute inset-0 cursor-pointer overflow-hidden rounded-[32px] border border-[rgba(255,255,255,0.25)] shadow-2xl flex flex-col justify-between"
                    style={{
                      background: "rgba(15,15,18,0.9)",
                      boxShadow: isCurrent ? `0 24px 80px ${slide.color}40, 0 12px 40px rgba(0,0,0,0.8)` : "none",
                    }}
                    animate={{
                      scale,
                      opacity,
                      x: translateX,
                      y: translateY,
                      zIndex,
                    }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
                    onClick={() => setActiveIdx(idx)}
                    whileHover={isCurrent ? { scale: 1.03 } : {}}
                  >
                    {/* Full Sharp 2K Photo Background (100% Opacity) */}
                    {slide.imageUrl ? (
                      <div className="absolute inset-0 z-0">
                        <img src={slide.imageUrl} alt={slide.name} className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.05]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F12] via-transparent to-black/30" />
                      </div>
                    ) : (
                      <div className="absolute inset-0 z-0" style={{ background: slide.bgGradient }} />
                    )}

                    <div className="relative z-10 flex flex-col h-full justify-between p-6">
                      {/* Top Slide Badge & Icon */}
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg backdrop-blur-md" style={{ background: `${slide.color}40`, border: `1px solid ${slide.color}60` }}>
                          {slide.icon}
                        </div>
                        <span className="text-xs font-mono font-bold text-white px-3 py-1 rounded-full bg-black/50 border border-white/20 backdrop-blur-md">{slide.index}</span>
                      </div>

                      {/* Title Overlay */}
                      <div className="mt-auto mb-2">
                        <h4 className="text-2xl font-bold text-white mb-1 drop-shadow-lg tracking-tight">{slide.name}</h4>
                        <p className="text-xs text-[#E5E5E5] font-medium drop-shadow-md">{slide.tagline}</p>
                      </div>

                      {/* Bottom Feature Pill */}
                      <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs text-white backdrop-blur-md bg-black/30 -mx-6 -mb-6 p-4">
                        <span className="font-medium">{slide.stats.label}</span>
                        <span className="font-bold text-sm px-2.5 py-0.5 rounded-lg" style={{ background: `${slide.color}30`, color: slide.color === "#D8F200" ? "#D8F200" : slide.color, border: `1px solid ${slide.color}40` }}>
                          {slide.stats.value}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
