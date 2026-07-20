"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function DoctorSettingsPage() {
  const [profile, setProfile] = useState({
    name: "Dr. James Chen",
    specialty: "Senior Cardiologist & Robotic Surgery Lead",
    credentials: "MD, FACC, PhD - Harvard Medical School",
    department: "Cardiology",
    experience: "15+ Years",
    fee: "$250 / session",
    email: "j.chen@auralishospital.org",
    phone: "+1 (555) 019-2834",
    tagline: "Pioneer in robotic minimally invasive coronary procedures and precision cardiac telemetry.",
    avatar: "👨‍⚕️",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("auralis_current_doctor_profile");
      if (saved) {
        const parsed = JSON.parse(saved);
        setProfile({ ...profile, ...parsed });
        if (parsed.avatar && (parsed.avatar.startsWith("data:image") || parsed.avatar.startsWith("http"))) {
          setImagePreview(parsed.avatar);
        }
      }
    } catch (e) {
      console.error("Failed loading doctor profile:", e);
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImagePreview(base64);
        setProfile({ ...profile, avatar: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...profile,
      avatar: imagePreview || profile.avatar,
    };
    setProfile(updated);

    // Save to active doctor portal state
    try {
      localStorage.setItem("auralis_current_doctor_profile", JSON.stringify(updated));

      // Also sync to shared public custom doctors roster so main site (/doctors) reflects their photo
      const savedRoster = localStorage.getItem("auralis_custom_doctors");
      const existing = savedRoster ? JSON.parse(savedRoster) : [];
      
      const docObj = {
        name: updated.name,
        specialty: updated.specialty.split("&")[0].trim(),
        credentials: updated.credentials.split("-")[0].trim(),
        id: "AUR-1042",
        experience: updated.experience,
        rating: "4.9",
        patients: "12,400+",
        avatar: updated.avatar,
        available: true,
        color: "#FF8E8E",
        department: updated.department,
        tagline: updated.tagline,
      };

      const filtered = existing.filter((d: any) => d.name !== updated.name && d.id !== "AUR-1042");
      localStorage.setItem("auralis_custom_doctors", JSON.stringify([docObj, ...filtered]));

      setSaveStatus("✅ Profile & Photo saved! Live across portal and hospital directory.");
      setTimeout(() => setSaveStatus(null), 4000);
    } catch (err) {
      console.error("Error saving doctor profile:", err);
      setSaveStatus("❌ Error saving to browser storage.");
    }
  };

  const isImg = typeof (imagePreview || profile.avatar) === "string" && ((imagePreview || profile.avatar).startsWith("data:image") || (imagePreview || profile.avatar).startsWith("http") || (imagePreview || profile.avatar).startsWith("/"));

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-black/[0.06] pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF8E8E]/15 text-[#D32F2F] text-[10px] font-extrabold uppercase mb-2">
            <span>🩺 Doctor Portal Console</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#181818]">Clinical Profile & Portrait Settings</h2>
          <p className="text-xs text-[#7A7A7A]">Update your professional medical credentials, bio, and upload your faculty portrait</p>
        </div>

        {saveStatus && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="px-4 py-2 rounded-2xl bg-[#D8F200]/30 text-[#181818] text-xs font-bold border border-[#D8F200]">
            {saveStatus}
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Image & Badge Card */}
        <div className="floating-card p-6 bg-white border border-black/[0.06] shadow-md relative overflow-hidden" style={{ borderRadius: 32 }}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#FF8E8E]/10 to-transparent rounded-full -mr-20 -mt-20 pointer-events-none" />

          <h3 className="text-sm font-black text-[#181818] uppercase tracking-wider mb-4 flex items-center gap-2">
            <span>📸 Faculty Portrait Photo Upload (`Doctor Portal ID Badge`)</span>
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Live Portrait Preview Box */}
            <div className="relative group shrink-0">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-[#FAFAF8] border-4 border-white shadow-xl flex items-center justify-center overflow-hidden relative">
                {isImg ? (
                  <img src={imagePreview || profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-6xl">{profile.avatar}</span>
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-xl bg-[#181818] text-white text-[9px] font-mono font-bold shadow-md">
                AUR-1042
              </div>
            </div>

            <div className="flex-1 space-y-3.5 w-full">
              <div>
                <label className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl bg-[#181818] text-white text-xs sm:text-sm font-black cursor-pointer hover:bg-black transition-all shadow-lg w-full sm:w-auto">
                  <span>📁 Upload Portrait from Device</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <p className="text-[11px] text-[#7A7A7A] mt-2 font-medium">
                  Upload your high-resolution clinical portrait (`JPG, PNG, WebP`). Automatically crops and syncs across your Doctor Console top header and public faculty directory (`/doctors`).
                </p>
              </div>

              <div className="pt-3 border-t border-black/[0.06]">
                <span className="text-[11px] font-bold text-[#686868] block mb-2">Or switch clinical icon preset:</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {["👨‍⚕️", "👩‍⚕️", "🧑‍⚕️", "👨‍🔬", "👩‍🔬", "🩺", "🧠", "🫀"].map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => { setProfile({ ...profile, avatar: av }); setImagePreview(null); }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all border ${
                        !imagePreview && profile.avatar === av
                          ? "bg-[#D8F200] border-[#181818] scale-110 shadow-md"
                          : "bg-[#FAFAF8] border-black/10 hover:bg-[#F0EEEA]"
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

        {/* Professional Details & Credentials */}
        <div className="floating-card p-6 bg-white border border-black/[0.06] shadow-md space-y-4" style={{ borderRadius: 32 }}>
          <h3 className="text-sm font-black text-[#181818] uppercase tracking-wider mb-2">
            👨‍⚕️ Professional Details & Qualifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Full Name & Title *</label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Clinical Department *</label>
              <select
                value={profile.department}
                onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Specialty Designation *</label>
              <input
                type="text"
                required
                value={profile.specialty}
                onChange={(e) => setProfile({ ...profile, specialty: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Medical Degrees & Qualifications</label>
              <input
                type="text"
                value={profile.credentials}
                onChange={(e) => setProfile({ ...profile, credentials: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Experience</label>
              <input
                type="text"
                value={profile.experience}
                onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Consultation Fee</label>
              <input
                type="text"
                value={profile.fee}
                onChange={(e) => setProfile({ ...profile, fee: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Direct Clinical Phone</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#181818] mb-1.5">Clinical Philosophy & Tagline</label>
            <textarea
              rows={3}
              value={profile.tagline}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#181818]"
            />
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-4 pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xl flex items-center justify-center gap-2.5 min-h-[48px]"
            style={{
              background: "linear-gradient(135deg, #D8F200, #B8D000)",
              color: "#181818",
              boxShadow: "0 12px 32px rgba(216,242,0,0.35)",
            }}
          >
            <span>Save & Update Portal Profile</span>
            <span>✓</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
}
