"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const defaultDoctors = [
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

  const [doctorsList, setDoctorsList] = useState(defaultDoctors);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states for new doctor
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    credentials: "MD, PhD",
    department: "Cardiology",
    experience: "10 yrs",
    tagline: "Leading clinical specialist and researcher in advanced patient care.",
    avatar: "👨‍⚕️",
    color: "#FF8E8E",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Load saved custom doctors from localStorage
    try {
      const saved = localStorage.getItem("auralis_custom_doctors");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setDoctorsList([...parsed, ...defaultDoctors]);
        }
      }
    } catch (e) {
      console.error("Error loading custom doctors:", e);
    }

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const initialLimit = isMobile ? 3 : 6;
  const visibleDoctors = isExpanded ? doctorsList : doctorsList.slice(0, initialLimit);
  const hasMore = doctorsList.length > initialLimit;

  const handleToggle = () => {
    if (isExpanded) {
      setIsExpanded(false);
      document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setIsExpanded(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.specialty) return;

    const departmentColors: Record<string, string> = {
      Cardiology: "#FF8E8E",
      Neurology: "#A7D8FF",
      Orthopedics: "#D8F200",
      Pediatrics: "#7AE582",
      Emergency: "#FF8E8E",
      ICU: "#FFD97A",
      Radiology: "#A7D8FF",
      Dental: "#7AE582",
    };

    const newDoc = {
      name: formData.name.startsWith("Dr.") ? formData.name : `Dr. ${formData.name}`,
      specialty: formData.specialty,
      credentials: formData.credentials,
      id: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      experience: formData.experience,
      rating: "5.0",
      patients: "1,200+",
      avatar: imagePreview || formData.avatar,
      available: true,
      color: departmentColors[formData.department] || "#D8F200",
      department: formData.department,
      tagline: formData.tagline || "Committed to delivering world-class personalized medical care.",
    };

    const updatedList = [newDoc, ...doctorsList];
    setDoctorsList(updatedList);

    // Save custom doctors to localStorage
    try {
      const saved = localStorage.getItem("auralis_custom_doctors");
      const existingCustom = saved ? JSON.parse(saved) : [];
      const newCustom = [newDoc, ...existingCustom];
      localStorage.setItem("auralis_custom_doctors", JSON.stringify(newCustom));
    } catch (err) {
      console.error("Failed to save custom doctor:", err);
    }

    // Reset and close
    setShowAddModal(false);
    setFormData({
      name: "",
      specialty: "",
      credentials: "MD, PhD",
      department: "Cardiology",
      experience: "10 yrs",
      tagline: "Leading clinical specialist and researcher in advanced patient care.",
      avatar: "👨‍⚕️",
      color: "#FF8E8E",
    });
    setImagePreview(null);
  };

  return (
    <section id="doctors" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header with Add Doctor Action */}
        <motion.div className="text-center mb-16 relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <div className="flex-1 text-center sm:text-left">
              <motion.div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-4 shimmer-border" style={{ background: "rgba(255, 255, 255, 0.08)", backdropFilter: "blur(12px)" }}>
                <span className="w-2 h-2 rounded-full bg-[#D8F200] glow-dot" />
                <span className="text-xs font-bold tracking-[0.15em] text-white uppercase">Auralis Clinical Faculty</span>
              </motion.div>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-2 text-white" style={{ letterSpacing: "-0.03em" }}>
                Meet Our <span className="text-gradient-vivid">Doctors</span>
              </h2>
            </div>

            {/* Jaw-Dropping Add Faculty Profile Button */}
            <motion.button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-black flex items-center gap-2.5 shadow-xl transition-all relative overflow-hidden group shrink-0 border border-white/20"
              style={{
                background: "linear-gradient(135deg, #D8F200, #B8D000)",
                color: "#181818",
                boxShadow: "0 12px 32px rgba(216,242,0,0.3)",
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 16px 48px rgba(216,242,0,0.45)" }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="w-6 h-6 rounded-full bg-[#181818] text-[#D8F200] flex items-center justify-center font-black text-sm">+</span>
              <span>Onboard & Add Doctor Profile</span>
            </motion.button>
          </div>

          <p className="text-base sm:text-lg text-[#7A7A7A] max-w-2xl mx-auto sm:mx-0 leading-relaxed text-center sm:text-left">
            World-class specialists trained at leading medical institutions, equipped with AI-powered diagnostic suites. You can now onboard and add custom clinical faculty profiles with uploaded portraits.
          </p>
        </motion.div>

        {/* ═══ JAW-DROPPING FACULTY CREDENTIAL CARDS GRID ═══ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleDoctors.map((doc, i) => {
              const isBase64OrUrl = doc.avatar.startsWith("data:image") || doc.avatar.startsWith("http") || doc.avatar.startsWith("/");
              return (
                <motion.div
                  key={doc.id + doc.name}
                  className="floating-card-premium stat-card-glow cursor-pointer group flex flex-col justify-between overflow-hidden relative shimmer-border"
                  style={{
                    borderRadius: 32,
                    background: "#1C222C",
                    boxShadow: "0 16px 48px rgba(0,0,0,0.4), 0 2px 12px rgba(0,0,0,0.2)",
                  }}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 30 }}
                  transition={{ delay: i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -10 }}
                >
                  {/* Upper Luminous Banner / ID Badge Header */}
                  <div
                    className="relative p-5 pt-6 pb-12 overflow-hidden border-b border-white/10"
                    style={{
                      background: `linear-gradient(135deg, ${doc.color}25 0%, ${doc.color}05 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                    {/* Top Status & ID Header Strip */}
                    <div className="relative z-10 flex items-center justify-between gap-2 mb-6">
                      <div
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide"
                        style={{
                          background: doc.available ? "rgba(122,229,130,0.2)" : "rgba(171,171,171,0.2)",
                          color: doc.available ? "#7AE582" : "#A0A8B8",
                          border: `1px solid ${doc.available ? "rgba(122,229,130,0.5)" : "rgba(171,171,171,0.4)"}`,
                        }}
                      >
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: doc.available ? "#7AE582" : "#A0A8B8" }}
                        />
                        <span>{doc.available ? "AVAILABLE NOW" : "IN SURGERY"}</span>
                      </div>

                      <div className="text-[10px] font-mono font-bold tracking-wider text-[#A0A8B8] px-2.5 py-0.5 rounded bg-[#141820]/80 backdrop-blur-sm border border-white/10">
                        {doc.id}
                      </div>
                    </div>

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
                        className="w-22 h-22 rounded-3xl flex items-center justify-center text-4xl shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500 bg-[#141820]"
                        style={{
                          border: "3px solid #1C222C",
                          boxShadow: `0 12px 32px ${doc.color}35`,
                        }}
                      >
                        {isBase64OrUrl ? (
                          <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-4xl">{doc.avatar}</span>
                        )}
                      </motion.div>
                      <div className="absolute -bottom-2 -right-3 px-2 py-0.5 rounded-md bg-[#D8F200] text-[#181818] text-[9px] font-mono font-bold shadow">
                        {doc.credentials.split(",")[0]}
                      </div>
                    </div>
                  </div>

                  {/* Card Body Content */}
                  <div className="p-6 pt-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="mb-3">
                        <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#D8F200] transition-colors">
                          {doc.name}
                        </h3>
                        <p className="text-xs font-semibold tracking-wide text-[#A0A8B8]">
                          {doc.specialty} • <span className="font-mono text-[11px] text-[#A0A8B8]">{doc.credentials}</span>
                        </p>
                      </div>

                      <p className="text-xs text-[#A0A8B8] leading-relaxed line-clamp-2 min-h-[36px] bg-[#141820] p-2.5 rounded-xl border border-white/10 mb-5 font-medium">
                        "{doc.tagline}"
                      </p>
                    </div>

                    {/* Luxury Glass Stat Strip */}
                    <div className="grid grid-cols-3 gap-2 p-2 rounded-2xl bg-[#161B22] border border-white/10 mb-5">
                      <div className="text-center py-2 px-1 rounded-xl bg-[#1C222C]/80 shadow-2xs border border-white/5">
                        <div className="text-xs sm:text-sm font-black text-white">{doc.experience}</div>
                        <div className="text-[9px] font-bold text-[#A0A8B8] uppercase tracking-wider mt-0.5">Experience</div>
                      </div>
                      <div className="text-center py-2 px-1 rounded-xl bg-[#1C222C]/80 shadow-2xs border border-white/5">
                        <div className="text-xs sm:text-sm font-black text-white flex items-center justify-center gap-0.5">
                          <span className="text-[#E5B800] text-sm">★</span> {doc.rating}
                        </div>
                        <div className="text-[9px] font-bold text-[#A0A8B8] uppercase tracking-wider mt-0.5">Rating</div>
                      </div>
                      <div className="text-center py-2 px-1 rounded-xl bg-[#1C222C]/80 shadow-2xs border border-white/5">
                        <div className="text-xs sm:text-sm font-black text-white">{doc.patients}</div>
                        <div className="text-[9px] font-bold text-[#A0A8B8] uppercase tracking-wider mt-0.5">Patients</div>
                      </div>
                    </div>

                    {/* Always Visible High-Impact CTA Button */}
                    <motion.a
                      href="#booking"
                      className="w-full py-3.5 rounded-2xl text-xs font-bold tracking-wide flex items-center justify-center gap-2 transition-all relative overflow-hidden shadow-sm"
                      style={{
                        background: doc.available
                          ? "linear-gradient(135deg, #D8F200 0%, #B8D000 100%)"
                          : "#222A36",
                        color: doc.available ? "#181818" : "#A0A8B8",
                        border: doc.available ? "1px solid rgba(216,242,0,0.5)" : "1px solid rgba(255,255,255,0.1)",
                      }}
                      whileHover={doc.available ? { scale: 1.02, boxShadow: "0 8px 24px rgba(216,242,0,0.4)" } : {}}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>{doc.available ? "📅 Book Priority Appointment" : "🔔 Notify When Available"}</span>
                      <span className="text-sm font-bold opacity-70">→</span>
                    </motion.a>
                  </div>
                </motion.div>
              );
            })}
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
              <span>{isExpanded ? "Show Fewer Specialists" : `View All ${doctorsList.length} Faculty Doctors`}</span>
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

      {/* ═══ ADD DOCTOR PROFILE & IMAGE UPLOAD MODAL (Responsive for Mobile & Desktop) ═══ */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              className="w-full max-w-2xl bg-[#1C222C] rounded-[32px] sm:rounded-[40px] shadow-2xl overflow-hidden border border-white/15 max-h-[90vh] flex flex-col text-white"
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-5 sm:p-7 bg-[#161B22] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#D8F200] text-[#181818] flex items-center justify-center text-xl font-bold shadow-md">
                    +
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white">Onboard Faculty Doctor</h3>
                    <p className="text-xs text-[#A0A8B8]">Add a specialist profile with portrait image upload</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Form Body */}
              <form onSubmit={handleAddDoctor} className="p-5 sm:p-7 space-y-5 overflow-y-auto flex-1">
                {/* Image Upload Option / Avatar Selection */}
                <div className="p-4 rounded-3xl bg-[#161B22] border border-white/10">
                  <label className="block text-xs font-black text-white uppercase tracking-wider mb-3">
                    📸 Doctor Profile Image Upload or Avatar Selection
                  </label>

                  <div className="flex flex-col sm:flex-row items-center gap-5">
                    {/* Live Preview Squircle */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#141820] border-2 border-white/10 shadow-lg flex items-center justify-center overflow-hidden shrink-0 relative group">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-5xl">{formData.avatar}</span>
                      )}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-[10px] font-bold text-center p-1">
                        Live Preview
                      </div>
                    </div>

                    {/* Image File Picker & Avatar Options */}
                    <div className="flex-1 space-y-3 w-full">
                      <div>
                        <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#D8F200] text-[#181818] text-xs font-black cursor-pointer hover:bg-[#C2DA00] transition-all shadow-md w-full sm:w-auto">
                          <span>📁 Upload Photo from Device</span>
                          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                        </label>
                        <p className="text-[10px] text-[#A0A8B8] mt-1.5">Supports PNG, JPG, or WebP. Automatically scales to profile frame.</p>
                      </div>

                      <div className="pt-2 border-t border-white/10">
                        <span className="text-[11px] font-bold text-[#A0A8B8] block mb-2">Or pick a clinical icon avatar:</span>
                        <div className="flex items-center gap-2 flex-wrap">
                          {["👨‍⚕️", "👩‍⚕️", "🧑‍⚕️", "👨‍🔬", "👩‍🔬", "🩺", "🧠", "🫀"].map((av) => (
                            <button
                              key={av}
                              type="button"
                              onClick={() => { setFormData({ ...formData, avatar: av }); setImagePreview(null); }}
                              className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all border ${
                                !imagePreview && formData.avatar === av
                                  ? "bg-[#D8F200] border-[#181818] scale-110 shadow-md"
                                  : "bg-[#141820] border-white/10 hover:bg-white/10"
                              }`}
                            >
                              {av}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grid Inputs for Name & Department */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white mb-1.5">Doctor Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Alexander Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#141820] border border-white/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D8F200] text-white placeholder:text-[#6A7282]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white mb-1.5">Clinical Department *</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#141820] border border-white/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D8F200] text-white"
                    >
                      <option value="Cardiology">🫀 Cardiology</option>
                      <option value="Neurology">🧠 Neurology</option>
                      <option value="Orthopedics">🦴 Orthopedics</option>
                      <option value="Pediatrics">👶 Pediatrics</option>
                      <option value="Emergency">🚨 Emergency</option>
                      <option value="ICU">💉 Intensive Care (ICU)</option>
                      <option value="Radiology">📡 Radiology</option>
                      <option value="Dental">🦷 Dental</option>
                    </select>
                  </div>
                </div>

                {/* Grid Inputs for Specialty & Credentials */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-white mb-1.5">Specialty Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lead Cardiothoracic Surgeon"
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#141820] border border-white/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D8F200] text-white placeholder:text-[#6A7282]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white mb-1.5">Credentials</label>
                    <input
                      type="text"
                      placeholder="e.g. MD, FACS"
                      value={formData.credentials}
                      onChange={(e) => setFormData({ ...formData, credentials: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#141820] border border-white/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D8F200] text-white placeholder:text-[#6A7282]"
                    />
                  </div>
                </div>

                {/* Experience & Tagline */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white mb-1.5">Experience</label>
                    <input
                      type="text"
                      placeholder="e.g. 15 yrs"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#141820] border border-white/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D8F200] text-white placeholder:text-[#6A7282]"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-white mb-1.5">Clinical Philosophy / Tagline</label>
                    <input
                      type="text"
                      placeholder="e.g. Dedicated to minimally invasive precision and rapid recovery."
                      value={formData.tagline}
                      onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#141820] border border-white/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#D8F200] text-white placeholder:text-[#6A7282]"
                    />
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-6 py-3 rounded-2xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-lg flex items-center gap-2"
                    style={{
                      background: "linear-gradient(135deg, #D8F200, #B8D000)",
                      color: "#181818",
                      boxShadow: "0 8px 24px rgba(216,242,0,0.35)",
                    }}
                  >
                    <span>Add Faculty Profile to Roster</span>
                    <span>✓</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
