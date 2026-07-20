"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const doctorNav = [
  { label: "Dashboard", href: "/doctor", icon: "🩺" },
  { label: "Patients", href: "/doctor/patients", icon: "👥" },
  { label: "Live Queue", href: "/doctor/queue", icon: "⏳" },
  { label: "Operations", href: "/doctor/schedule", icon: "🔪" },
  { label: "Prescriptions", href: "/doctor/prescriptions", icon: "💊" },
  { label: "Lab Review", href: "/doctor/lab-reports", icon: "🧪" },
  { label: "Analytics", href: "/doctor/analytics", icon: "📊" },
  { label: "Profile & Settings", href: "/doctor/settings", icon: "⚙️" },
];

const mobileDoctorTabs = [
  { label: "Console", href: "/doctor", icon: "🩺" },
  { label: "Patients", href: "/doctor/patients", icon: "👥" },
  { label: "Queue", href: "/doctor/queue", icon: "⏳" },
  { label: "Surgeries", href: "/doctor/schedule", icon: "🔪" },
  { label: "Settings", href: "/doctor/settings", icon: "⚙️" },
];

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProfile, setActiveProfile] = useState({
    name: "Dr. James Chen",
    specialty: "Senior Cardiologist · On Duty",
    avatar: "👨‍⚕️",
  });
  const pathname = usePathname();

  useEffect(() => {
    const loadDoctor = () => {
      try {
        const saved = localStorage.getItem("auralis_current_doctor_profile");
        if (saved) {
          const parsed = JSON.parse(saved);
          setActiveProfile({
            name: parsed.name || "Dr. James Chen",
            specialty: parsed.specialty || "Senior Cardiologist · On Duty",
            avatar: parsed.avatar || "👨‍⚕️",
          });
        }
      } catch (e) {
        console.error("Error loading active doctor:", e);
      }
    };

    loadDoctor();
    // Listen for storage changes if updated in settings
    window.addEventListener("storage", loadDoctor);
    return () => window.removeEventListener("storage", loadDoctor);
  }, [pathname]);

  const isImg = typeof activeProfile.avatar === "string" && (activeProfile.avatar.startsWith("data:image") || activeProfile.avatar.startsWith("http") || activeProfile.avatar.startsWith("/"));

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-x-hidden" style={{ background: "#F5F4F1" }}>
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden lg:flex flex-col fixed top-0 left-0 h-screen z-50"
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
        style={{ background: "#FFFFFF", borderRight: "1px solid rgba(0,0,0,0.06)" }}
      >
        <Link href="/doctor/settings">
          <div className="p-4 flex items-center gap-3 cursor-pointer hover:bg-black/[0.02] transition-colors">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm" style={{ background: isImg ? "transparent" : "linear-gradient(135deg, #FF8E8E, #E06060)" }}>
              {isImg ? (
                <img src={activeProfile.avatar} alt={activeProfile.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-sm font-bold text-white">Dr</span>
              )}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="min-w-0">
                  <span className="text-sm font-bold truncate block">{activeProfile.name}</span>
                  <p className="text-[10px] text-[#ABABAB] truncate">Cardiology Dept</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Link>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {doctorNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors"
                  style={{
                    background: active ? "rgba(255,142,142,0.12)" : "transparent",
                    color: active ? "#181818" : "#7A7A7A",
                  }}
                >
                  <span className="text-base">{item.icon}</span>
                  {!collapsed && <span className="text-xs font-medium">{item.label}</span>}
                </div>
              </Link>
            );
          })}
        </nav>
      </motion.aside>

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 left-0 right-0 z-40 glass-strong px-4 py-3 flex items-center justify-between border-b border-[rgba(0,0,0,0.06)]">
        <Link href="/doctor/settings" className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white overflow-hidden shadow-sm shrink-0" style={{ background: isImg ? "transparent" : "linear-gradient(135deg, #FF8E8E, #E06060)" }}>
            {isImg ? (
              <img src={activeProfile.avatar} alt="Dr" className="w-full h-full object-cover" />
            ) : (
              <span>Dr</span>
            )}
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold block leading-none truncate">{activeProfile.name}</span>
            <span className="text-[9px] text-[#7A7A7A] truncate block">Doctor Console · Profile</span>
          </div>
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[9px] px-2.5 py-1 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50] font-bold">● 3 Waiting</span>
          <motion.button onClick={() => setMobileOpen(!mobileOpen)} whileTap={{ scale: 0.9 }} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F5F4F1" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#181818" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? <><path d="M18 6L6 18" /><path d="M6 6l12 12" /></> : <><path d="M4 8h16" /><path d="M4 16h16" /></>}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.3)] backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="absolute top-14 left-3 right-3 glass-strong p-3 space-y-1 max-h-[80vh] overflow-y-auto"
              style={{ borderRadius: 24, border: "1px solid rgba(0,0,0,0.06)" }}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
            >
              <div className="px-3 py-2 border-b border-[rgba(0,0,0,0.06)] mb-2 flex items-center justify-between">
                <span className="text-xs font-bold">Clinical Modules</span>
                <Link href="/" className="text-[10px] text-[#7A7A7A] hover:text-[#181818]">Exit to Website →</Link>
              </div>
              {doctorNav.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                  <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium min-h-[44px]" style={{ color: pathname === item.href ? "#181818" : "#7A7A7A", background: pathname === item.href ? "rgba(255,142,142,0.15)" : "transparent" }}>
                    <span className="text-base">{item.icon}</span> {item.label}
                  </div>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 w-full min-h-screen pb-24 lg:pb-0">
        <div className="lg:ml-[260px]">
          {/* Top Desktop Bar */}
          <div className="hidden lg:flex items-center justify-between px-8 py-4 border-b border-[rgba(0,0,0,0.06)]" style={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)" }}>
            <div>
              <h1 className="text-lg font-bold">{activeProfile.name}</h1>
              <p className="text-xs text-[#7A7A7A]">{activeProfile.specialty}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] px-3 py-1.5 rounded-full bg-[rgba(122,229,130,0.15)] text-[#4CAF50] font-medium">● 3 Patients in Queue</span>
              <Link href="/doctor/settings">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm overflow-hidden border border-black/10 shadow-sm hover:scale-105 transition-transform" style={{ background: "#F5F4F1" }}>
                  {isImg ? (
                    <img src={activeProfile.avatar} alt={activeProfile.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{activeProfile.avatar}</span>
                  )}
                </div>
              </Link>
            </div>
          </div>
          <div className="p-4 sm:p-6 lg:p-8 max-w-full overflow-x-hidden">{children}</div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-strong border-t border-[rgba(0,0,0,0.06)] px-2 py-1.5 flex items-center justify-around">
        {mobileDoctorTabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link key={tab.href} href={tab.href} className="flex-1">
              <div className="flex flex-col items-center py-1 rounded-xl transition-all min-h-[44px] justify-center" style={{ color: active ? "#181818" : "#999999" }}>
                <span className="text-lg mb-0.5" style={{ transform: active ? "scale(1.15)" : "scale(1)" }}>{tab.icon}</span>
                <span className="text-[9px] font-semibold tracking-tight">{tab.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
