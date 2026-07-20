"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/patient", icon: "⬡" },
  { label: "Appointments", href: "/patient/appointments", icon: "📅" },
  { label: "Medical Records", href: "/patient/health", icon: "♡" },
  { label: "Treatment Timeline", href: "/patient/timeline", icon: "◎" },
  { label: "Lab Reports", href: "/patient/lab-reports", icon: "🧪" },
  { label: "Prescriptions", href: "/patient/prescriptions", icon: "💊" },
  { label: "Medical Imaging", href: "/patient/imaging", icon: "🔬" },
  { label: "Billing", href: "/patient/bills", icon: "💰" },
  { label: "Insurance", href: "/patient/insurance", icon: "🛡️" },
  { label: "AI Health Assistant", href: "/patient/ai-doctor", icon: "✦" },
  { label: "Settings", href: "/patient/settings", icon: "⚙️" },
];

const mobileBottomTabs = [
  { label: "Home", href: "/patient", icon: "⬡" },
  { label: "Timeline", href: "/patient/timeline", icon: "◎" },
  { label: "AI Assistant", href: "/patient/ai-doctor", icon: "✦" },
  { label: "Appointments", href: "/patient/appointments", icon: "📅" },
  { label: "Settings", href: "/patient/settings", icon: "⚙️" },
];

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePatient, setActivePatient] = useState({
    name: "Sarah Sharma",
    avatar: "👩",
  });
  const pathname = usePathname();

  useEffect(() => {
    const loadPatient = () => {
      try {
        const saved = localStorage.getItem("auralis_current_patient_profile");
        if (saved) {
          const parsed = JSON.parse(saved);
          setActivePatient({
            name: parsed.name || "Sarah Sharma",
            avatar: parsed.avatar || "👩",
          });
        }
      } catch (e) {
        console.error("Error loading patient:", e);
      }
    };

    loadPatient();
    window.addEventListener("storage", loadPatient);
    return () => window.removeEventListener("storage", loadPatient);
  }, [pathname]);

  const isImg = typeof activePatient.avatar === "string" && (activePatient.avatar.startsWith("data:image") || activePatient.avatar.startsWith("http") || activePatient.avatar.startsWith("/"));

  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-x-hidden" style={{ background: "#F5F4F1" }}>
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden lg:flex flex-col fixed top-0 left-0 h-screen z-50"
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
        style={{ background: "#FFFFFF", borderRight: "1px solid rgba(0,0,0,0.06)" }}
      >
        <Link href="/patient/settings">
          <div className="p-4 flex items-center gap-3 cursor-pointer hover:bg-black/[0.02] transition-colors">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm" style={{ background: isImg ? "transparent" : "linear-gradient(135deg, #D8F200, #B8D000)" }}>
              {isImg ? (
                <img src={activePatient.avatar} alt={activePatient.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-sm font-bold">A</span>
              )}
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} exit={{ opacity: 0, width: 0 }} className="overflow-hidden min-w-0">
                  <span className="text-sm font-bold whitespace-nowrap block truncate">{activePatient.name}</span>
                  <p className="text-[9px] text-[#ABABAB] whitespace-nowrap">Patient Portal</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Link>

        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto hide-scrollbar">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors relative"
                  style={{
                    background: active ? "rgba(216,242,0,0.12)" : "transparent",
                    color: active ? "#181818" : "#7A7A7A",
                  }}
                  whileHover={{ background: active ? "rgba(216,242,0,0.15)" : "rgba(0,0,0,0.03)" }}
                >
                  {active && (
                    <motion.div
                      layoutId="patient-nav-indicator"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-full"
                      style={{ background: "#D8F200" }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                  <span className="text-base flex-shrink-0 w-6 text-center">{item.icon}</span>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="text-xs font-medium whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[rgba(0,0,0,0.06)]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center py-2 rounded-xl text-xs font-medium hover:bg-black/[0.03] transition-colors"
            style={{ color: "#7A7A7A" }}
          >
            {collapsed ? "→" : "← Collapse Sidebar"}
          </button>
        </div>
      </motion.aside>

      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 left-0 right-0 z-40 glass-strong px-4 py-3 flex items-center justify-between border-b border-[rgba(0,0,0,0.06)]">
        <Link href="/patient/settings" className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-[#181818] overflow-hidden shadow-sm shrink-0" style={{ background: isImg ? "transparent" : "linear-gradient(135deg, #D8F200, #B8D000)" }}>
            {isImg ? (
              <img src={activePatient.avatar} alt="P" className="w-full h-full object-cover" />
            ) : (
              <span>A</span>
            )}
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold block leading-none truncate">{activePatient.name}</span>
            <span className="text-[9px] text-[#7A7A7A] truncate block">Patient Console</span>
          </div>
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/patient/notifications" className="relative">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F5F4F1" }}>🔔</div>
            <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#FF8E8E] flex items-center justify-center border-2 border-white">
              <span className="text-[7px] text-white font-bold">3</span>
            </div>
          </Link>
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
                <span className="text-xs font-bold">All Modules</span>
                <Link href="/" className="text-[10px] text-[#7A7A7A] hover:text-[#181818]">Exit to Website →</Link>
              </div>
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                  <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium min-h-[44px]" style={{ color: pathname === item.href ? "#181818" : "#7A7A7A", background: pathname === item.href ? "rgba(216,242,0,0.15)" : "transparent" }}>
                    <span className="text-base">{item.icon}</span> {item.label}
                  </div>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 w-full min-h-screen pb-24 lg:pb-0">
        <div className="lg:ml-[260px]">
          {/* Top Desktop Header */}
          <div className="hidden lg:flex items-center justify-between px-8 py-4 border-b border-[rgba(0,0,0,0.06)]" style={{ background: "rgba(255,255,255,0.6)", backdropFilter: "blur(20px)" }}>
            <div>
              <h1 className="text-lg font-bold">Welcome back, {activePatient.name.split(" ")[0]}</h1>
              <p className="text-xs text-[#7A7A7A]">Here&apos;s your health overview and personal telemetry for today</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 rounded-xl text-[11px] font-medium text-[#7A7A7A]" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}>
                ⌘K Search
              </div>
              <Link href="/patient/notifications" className="relative">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#F5F4F1" }}>🔔</div>
                <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#FF8E8E] flex items-center justify-center border-2 border-white">
                  <span className="text-[7px] text-white font-bold">3</span>
                </div>
              </Link>
              <Link href="/patient/settings">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm overflow-hidden border border-black/10 shadow-sm hover:scale-105 transition-transform" style={{ background: "#F5F4F1" }}>
                  {isImg ? (
                    <img src={activePatient.avatar} alt={activePatient.name} className="w-full h-full object-cover" />
                  ) : (
                    <span>{activePatient.avatar}</span>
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
        {mobileBottomTabs.map((tab) => {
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
