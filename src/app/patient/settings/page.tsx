"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function PatientSettingsPage() {
  const [profile, setProfile] = useState({
    name: "Sarah Sharma",
    email: "sarah.sharma@example.com",
    phone: "+1 (555) 019-8821",
    bloodGroup: "O+ Positive",
    dob: "1994-08-14",
    emergencyContact: "John Sharma (+1 555-019-8822)",
    avatar: "👩",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("auralis_current_patient_profile");
      if (saved) {
        const parsed = JSON.parse(saved);
        setProfile({ ...profile, ...parsed });
        if (parsed.avatar && (parsed.avatar.startsWith("data:image") || parsed.avatar.startsWith("http"))) {
          setImagePreview(parsed.avatar);
        }
      }
    } catch (e) {
      console.error("Failed loading patient profile:", e);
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

    try {
      localStorage.setItem("auralis_current_patient_profile", JSON.stringify(updated));
      setSaveMsg("✅ Patient Profile & Photo updated across your portal!");
      setTimeout(() => setSaveMsg(null), 4000);
    } catch (err) {
      console.error("Storage save error:", err);
    }
  };

  const isImg = typeof (imagePreview || profile.avatar) === "string" && ((imagePreview || profile.avatar).startsWith("data:image") || (imagePreview || profile.avatar).startsWith("http") || (imagePreview || profile.avatar).startsWith("/"));

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-black/[0.06] pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A7D8FF]/20 text-[#1E88E5] text-[10px] font-extrabold uppercase mb-2">
            <span>👩 Patient Portal Console</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#181818]">Patient Profile & Portrait Settings</h2>
          <p className="text-xs text-[#7A7A7A]">Upload your patient ID photo and manage your emergency personal details</p>
        </div>

        {saveMsg && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="px-4 py-2 rounded-2xl bg-[#D8F200]/30 text-[#181818] text-xs font-bold border border-[#D8F200]">
            {saveMsg}
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Image Card */}
        <div className="floating-card p-6 bg-white border border-black/[0.06] shadow-md relative overflow-hidden" style={{ borderRadius: 32 }}>
          <h3 className="text-sm font-black text-[#181818] uppercase tracking-wider mb-4 flex items-center gap-2">
            <span>📸 Patient Portrait & Avatar (`Medical ID Badge`)</span>
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-[#FAFAF8] border-4 border-white shadow-xl flex items-center justify-center overflow-hidden shrink-0 relative">
              {isImg ? (
                <img src={imagePreview || profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-6xl">{profile.avatar}</span>
              )}
            </div>

            <div className="flex-1 space-y-3.5 w-full">
              <div>
                <label className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-2xl bg-[#181818] text-white text-xs sm:text-sm font-black cursor-pointer hover:bg-black transition-all shadow-lg w-full sm:w-auto">
                  <span>📁 Upload Portrait from Device</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <p className="text-[11px] text-[#7A7A7A] mt-2 font-medium">
                  Upload your portrait (`JPG, PNG, WebP`). Updates your live avatar in the top bar of the Patient Portal instantly.
                </p>
              </div>

              <div className="pt-3 border-t border-black/[0.06]">
                <span className="text-[11px] font-bold text-[#686868] block mb-2">Or switch icon preset:</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {["👩", "👨", "🧑", "👵", "👴", "👧", "👦", "🧑‍🦱"].map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => { setProfile({ ...profile, avatar: av }); setImagePreview(null); }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all border ${
                        !imagePreview && profile.avatar === av
                          ? "bg-[#A7D8FF] border-[#1E88E5] scale-110 shadow-md"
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

        {/* Personal Details Grid */}
        <div className="floating-card p-6 bg-white border border-black/[0.06] shadow-md space-y-4" style={{ borderRadius: 32 }}>
          <h3 className="text-sm font-black text-[#181818] uppercase tracking-wider mb-2">
            📋 Personal & Medical Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Phone Number</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Blood Group</label>
              <input
                type="text"
                value={profile.bloodGroup}
                onChange={(e) => setProfile({ ...profile, bloodGroup: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#181818] mb-1.5">Date of Birth</label>
              <input
                type="date"
                value={profile.dob}
                onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#181818] mb-1.5">Emergency Contact Person & Phone</label>
            <input
              type="text"
              value={profile.emergencyContact}
              onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-[#FAFAF8] border border-black/10 text-xs sm:text-sm font-semibold"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xl flex items-center justify-center gap-2.5 min-h-[48px]"
            style={{
              background: "linear-gradient(135deg, #1E88E5, #1565C0)",
              color: "#FFFFFF",
              boxShadow: "0 12px 32px rgba(30,136,229,0.35)",
            }}
          >
            <span>Save & Update Patient Profile</span>
            <span>✓</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
}
