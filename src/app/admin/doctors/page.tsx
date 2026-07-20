"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const initialDoctorsData = [
  { name: "Dr. James Chen", dept: "Cardiology", role: "Head of Dept", status: "On Duty", patientsToday: 18, rating: 4.9, leaves: "0 Taken", avatar: "👨‍⚕️" },
  { name: "Dr. Sarah Kim", dept: "Neurology", role: "Senior Consultant", status: "On Duty", patientsToday: 14, rating: 4.8, leaves: "2 Days", avatar: "👩‍⚕️" },
  { name: "Dr. Michael Ross", dept: "Orthopedics", role: "Chief Surgeon", status: "In Surgery", patientsToday: 8, rating: 4.9, leaves: "1 Day", avatar: "👨‍⚕️" },
  { name: "Dr. Emily Park", dept: "Pediatrics", role: "Consultant", status: "On Duty", patientsToday: 22, rating: 4.9, leaves: "0 Taken", avatar: "👩‍⚕️" },
];

export default function AdminDoctorsPage() {
  const [doctorsList, setDoctorsList] = useState(initialDoctorsData);
  const [showModal, setShowModal] = useState(false);

  // Form states for onboarding
  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    credentials: "MD, PhD",
    department: "Cardiology",
    experience: "10 yrs",
    avatar: "👨‍⚕️",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("auralis_custom_doctors");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const formatted = parsed.map((doc: any) => ({
            name: doc.name,
            dept: doc.department || "Cardiology",
            role: doc.specialty || "Consultant",
            status: "On Duty",
            patientsToday: 12,
            rating: 5.0,
            leaves: "0 Taken",
            avatar: doc.avatar || "👨‍⚕️",
          }));
          setDoctorsList([...formatted, ...initialDoctorsData]);
        }
      }
    } catch (e) {
      console.error("Failed loading custom admin doctors:", e);
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.specialty) return;

    const newDocObj = {
      name: formData.name.startsWith("Dr.") ? formData.name : `Dr. ${formData.name}`,
      specialty: formData.specialty,
      credentials: formData.credentials,
      id: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      experience: formData.experience,
      rating: "5.0",
      patients: "1,200+",
      avatar: imagePreview || formData.avatar,
      available: true,
      color: "#D8F200",
      department: formData.department,
      tagline: `Newly onboarded ${formData.specialty} specialist.`,
    };

    // Save to shared localStorage so public view also sees it
    try {
      const saved = localStorage.getItem("auralis_custom_doctors");
      const existing = saved ? JSON.parse(saved) : [];
      localStorage.setItem("auralis_custom_doctors", JSON.stringify([newDocObj, ...existing]));
    } catch (err) {
      console.error("Save error:", err);
    }

    const newAdminRow = {
      name: newDocObj.name,
      dept: formData.department,
      role: formData.specialty,
      status: "On Duty",
      patientsToday: 0,
      rating: 5.0,
      leaves: "0 Taken",
      avatar: imagePreview || formData.avatar,
    };

    setDoctorsList([newAdminRow, ...doctorsList]);
    setShowModal(false);
    setFormData({
      name: "",
      specialty: "",
      credentials: "MD, PhD",
      department: "Cardiology",
      experience: "10 yrs",
      avatar: "👨‍⚕️",
    });
    setImagePreview(null);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#181818]">Doctor Management & Rosters</h2>
          <p className="text-xs text-[#7A7A7A]">Physician schedules, leaves, and live profile onboarding with portrait upload</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3 rounded-2xl text-xs sm:text-sm font-black flex items-center gap-2 shadow-lg transition-all"
          style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
        >
          <span>+ Onboard Doctor & Upload Photo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {doctorsList.map((d, i) => {
          const isImg = typeof d.avatar === "string" && (d.avatar.startsWith("data:image") || d.avatar.startsWith("http") || d.avatar.startsWith("/"));
          return (
            <motion.div
              key={d.name + i}
              className="floating-card p-5 bg-white border border-black/5 shadow-sm flex flex-col justify-between"
              style={{ borderRadius: 28 }}
              whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full font-bold" style={{ background: "rgba(122,229,130,0.18)", color: "#1F7A26" }}>
                    {d.status}
                  </span>
                  <span className="text-xs font-black">⭐ {d.rating}</span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F4F1] border border-black/10 flex items-center justify-center text-2xl overflow-hidden shrink-0">
                    {isImg ? (
                      <img src={d.avatar} alt={d.name} className="w-full h-full object-cover" />
                    ) : (
                      <span>{d.avatar}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#181818] truncate">{d.name}</h3>
                    <p className="text-[11px] font-semibold text-[#7A7A7A] truncate">{d.dept} · {d.role}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[rgba(0,0,0,0.06)] flex justify-between text-[11px] text-[#7A7A7A] font-medium">
                <span>Patients today: <strong className="text-[#181818]">{d.patientsToday}</strong></span>
                <span>Leave: {d.leaves}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ═══ ADMIN ONBOARD DOCTOR MODAL ═══ */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="w-full max-w-2xl bg-white rounded-[32px] sm:rounded-[40px] shadow-2xl overflow-hidden border border-black/10 max-h-[90vh] flex flex-col"
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 sm:p-7 bg-[#FAFAF8] border-b border-black/[0.06] flex items-center justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-[#181818]">Onboard & Register Doctor</h3>
                  <p className="text-xs text-[#7A7A7A]">Create faculty profile with portrait photo upload</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="w-9 h-9 rounded-full bg-[#EFECE6] hover:bg-[#E2DFD9] text-[#181818] font-bold text-sm flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleOnboard} className="p-5 sm:p-7 space-y-5 overflow-y-auto flex-1">
                <div className="p-4 rounded-3xl bg-[#F8F8F6] border border-black/[0.05]">
                  <label className="block text-xs font-black text-[#181818] uppercase tracking-wider mb-3">
                    📸 Doctor Profile Image Upload / Selection
                  </label>

                  <div className="flex flex-col sm:flex-row items-center gap-5">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white border-2 border-[#181818]/10 shadow-lg flex items-center justify-center overflow-hidden shrink-0">
                      {imagePreview ? (
                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-5xl">{formData.avatar}</span>
                      )}
                    </div>

                    <div className="flex-1 space-y-3 w-full">
                      <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#181818] text-white text-xs font-bold cursor-pointer hover:bg-black transition-all shadow-md w-full sm:w-auto">
                        <span>📁 Upload Photo from Device</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                      <p className="text-[10px] text-[#8A8A8A]">Supports PNG, JPG, or WebP portrait photos.</p>

                      <div className="pt-2 border-t border-black/[0.05] flex items-center gap-2 flex-wrap">
                        {["👨‍⚕️", "👩‍⚕️", "🧑‍⚕️", "👨‍🔬", "👩‍🔬", "🩺"].map((av) => (
                          <button
                            key={av}
                            type="button"
                            onClick={() => { setFormData({ ...formData, avatar: av }); setImagePreview(null); }}
                            className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg border ${
                              !imagePreview && formData.avatar === av ? "bg-[#D8F200] border-[#181818] scale-110" : "bg-white border-black/10"
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#181818] mb-1.5">Doctor Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Alexander Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#181818] mb-1.5">Department *</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
                    >
                      <option value="Cardiology">Cardiology</option>
                      <option value="Neurology">Neurology</option>
                      <option value="Orthopedics">Orthopedics</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Emergency">Emergency</option>
                      <option value="ICU">ICU</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#181818] mb-1.5">Specialty Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lead Cardiothoracic Surgeon"
                      value={formData.specialty}
                      onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#181818] mb-1.5">Experience</label>
                    <input
                      type="text"
                      placeholder="e.g. 15 yrs"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-black/[0.06] flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-6 py-3 rounded-2xl text-xs font-bold bg-[#F5F4F1] hover:bg-[#EBE9E4] text-[#181818]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-lg"
                    style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
                  >
                    Onboard & Register Profile →
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
