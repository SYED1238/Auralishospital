"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

const publicNavItems = [
  { label: "Overview", icon: "🏥", href: "/" },
  { label: "Doctors", icon: "👨‍⚕️", href: "/doctors" },
  { label: "Treatments", icon: "🔬", href: "/treatments" },
  { label: "Departments", icon: "🧬", href: "/departments" },
  { label: "Emergency", icon: "🚨", href: "/emergency" },
  { label: "Packages", icon: "📦", href: "/packages" },
  { label: "About", icon: "ℹ️", href: "/about" },
  { label: "Contact", icon: "💬", href: "/contact" },
];

export default function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const { scrollY } = useScroll();
  const router = useRouter();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  const handleNavClick = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
  };

  // Find active tab title
  const activeItem = publicNavItems.find((item) =>
    pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
  ) || publicNavItems[0];

  return (
    <>
      {/* ═══ DESKTOP & TABLET: SCULPTED PILL ISLAND NAVIGATION BAR ═══ */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center px-3 sm:px-6 transition-all duration-300"
        style={{ paddingTop: scrolled ? 10 : 18 }}
      >
        <motion.nav
          className="max-w-[1400px] w-full flex items-center justify-between p-2 sm:p-2.5 transition-all duration-400 relative overflow-hidden"
          style={{
            background: scrolled
              ? "rgba(240, 238, 233, 0.95)"
              : "rgba(248, 246, 242, 0.9)",
            backdropFilter: "blur(20px)",
            borderRadius: scrolled ? 36 : 40,
            border: "1px solid rgba(0, 0, 0, 0.08)",
            boxShadow: scrolled
              ? "0 12px 40px rgba(0, 0, 0, 0.12), 0 2px 10px rgba(0, 0, 0, 0.04)"
              : "0 6px 24px rgba(0, 0, 0, 0.06)",
          }}
        >
          {/* Left: Brand Badge & Current Section Title */}
          <div className="flex items-center gap-2 sm:gap-3 pl-1 sm:pl-2">
            <Link href="/" className="flex items-center gap-2.5 group">
              <motion.div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center font-black text-sm text-[#181818] shadow-sm relative overflow-hidden border border-black/[0.06] shrink-0"
                style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
                whileHover={{ scale: 1.05, rotate: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                A
              </motion.div>
              <div className="hidden lg:flex flex-col">
                <span className="text-xs sm:text-sm font-extrabold tracking-tight text-[#181818] leading-none">
                  Auralis Health
                </span>
                <span className="text-[10px] font-bold text-[#8A8A8A] tracking-wider uppercase mt-0.5">
                  Operating System
                </span>
              </div>
            </Link>

            {/* Active Pill Breadcrumb Indicator (Visible on Mobile & Desktop top bar) */}
            <div className="h-5 w-px bg-black/[0.08] hidden sm:block mx-0.5" />
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-black/[0.05] shadow-2xs text-[#181818] text-xs font-bold tracking-wide shrink-0">
              <span>{activeItem.icon}</span>
              <span>{activeItem.label}</span>
            </div>
          </div>

          {/* Center / Right: Desktop Pill Navigation Tabs (No Scrolling Needed!) */}
          <div className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-black/[0.04] border border-black/[0.03]">
            {publicNavItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all relative"
                  style={{
                    color: isActive ? "#FFFFFF" : "#5A5A5A",
                    background: isActive ? "#181818" : "transparent",
                    boxShadow: isActive ? "0 4px 16px rgba(0,0,0,0.2)" : "none",
                  }}
                  whileHover={{
                    scale: isActive ? 1 : 1.03,
                    background: isActive ? "#181818" : "rgba(255,255,255,0.7)",
                    color: isActive ? "#FFFFFF" : "#181818",
                  }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Medium Tablet Screen Horizontal Scrollable Tabs */}
          <div className="hidden md:flex xl:hidden items-center gap-1 overflow-x-auto no-scrollbar py-0.5 px-1 max-w-[50vw]">
            {publicNavItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shrink-0 transition-all"
                  style={{
                    color: isActive ? "#FFFFFF" : "#5A5A5A",
                    background: isActive ? "#181818" : "rgba(255,255,255,0.6)",
                    boxShadow: isActive ? "0 2px 10px rgba(0,0,0,0.18)" : "0 1px 3px rgba(0,0,0,0.02)",
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action: Portal Login */}
          <div className="flex items-center gap-1.5 pr-1 sm:pr-1.5">
            <motion.button
              onClick={() => setLoginModalOpen(true)}
              className="px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs font-black flex items-center gap-1.5 sm:gap-2 tracking-wide transition-all shrink-0 border border-black/[0.08]"
              style={{
                background: "linear-gradient(135deg, #D8F200, #B8D000)",
                color: "#181818",
                boxShadow: "0 4px 16px rgba(216,242,0,0.35)",
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 6px 24px rgba(216,242,0,0.5)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span>🔐</span>
              <span className="hidden sm:inline">Portal Login</span>
              <span className="sm:hidden">Login</span>
            </motion.button>
          </div>
        </motion.nav>
      </motion.header>

      {/* ═══ MOBILE BOTTOM NATIVE APP DOCK (Visible on phones < 768px) ═══ */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-[110]">
        <nav
          className="flex items-center justify-around p-1.5 rounded-full border border-white/10 shadow-2xl transition-all"
          style={{
            background: "rgba(24, 24, 24, 0.92)",
            backdropFilter: "blur(24px)",
            boxShadow: "0 16px 48px rgba(0,0,0,0.4), 0 4px 12px rgba(0,0,0,0.2)",
          }}
        >
          {/* 1. Home / Overview Tab */}
          <button
            onClick={() => handleNavClick("/")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-all shrink-0"
            style={{
              background: pathname === "/" ? "#D8F200" : "transparent",
              color: pathname === "/" ? "#181818" : "#A0A0A0",
            }}
          >
            <span className="text-base">🏥</span>
            {pathname === "/" && <span className="text-[11px] font-black tracking-wide">Home</span>}
          </button>

          {/* 2. Doctors Tab */}
          <button
            onClick={() => handleNavClick("/doctors")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-all shrink-0"
            style={{
              background: pathname === "/doctors" ? "#D8F200" : "transparent",
              color: pathname === "/doctors" ? "#181818" : "#A0A0A0",
            }}
          >
            <span className="text-base">👨‍⚕️</span>
            {pathname === "/doctors" && <span className="text-[11px] font-black tracking-wide">Doctors</span>}
          </button>

          {/* 3. Treatments Tab */}
          <button
            onClick={() => handleNavClick("/treatments")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-all shrink-0"
            style={{
              background: pathname === "/treatments" ? "#D8F200" : "transparent",
              color: pathname === "/treatments" ? "#181818" : "#A0A0A0",
            }}
          >
            <span className="text-base">🔬</span>
            {pathname === "/treatments" && <span className="text-[11px] font-black tracking-wide">Care</span>}
          </button>

          {/* 4. Emergency Tab */}
          <button
            onClick={() => handleNavClick("/emergency")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-all shrink-0"
            style={{
              background: pathname === "/emergency" ? "#FF4D4D" : "transparent",
              color: pathname === "/emergency" ? "#FFFFFF" : "#A0A0A0",
            }}
          >
            <span className="text-base">🚨</span>
            {pathname === "/emergency" && <span className="text-[11px] font-black tracking-wide">ER</span>}
          </button>

          {/* 5. Menu / More Bottom Sheet Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-1 px-3 py-2 rounded-full transition-all shrink-0"
            style={{
              background: mobileMenuOpen ? "rgba(255,255,255,0.2)" : "transparent",
              color: mobileMenuOpen ? "#FFFFFF" : "#A0A0A0",
            }}
          >
            <span className="text-base">📑</span>
            <span className="text-[10px] font-bold">More</span>
          </button>
        </nav>
      </div>

      {/* Spacer to prevent bottom mobile dock from obscuring footer content */}
      <div className="h-24 md:hidden pointer-events-none" />

      {/* ═══ MOBILE MORE MENU (iOS Style Bottom Sheet) ═══ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[120] md:hidden flex items-end justify-center p-3 sm:p-4 bg-[rgba(0,0,0,0.5)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              className="w-full max-w-lg p-6 rounded-[36px] bg-white shadow-2xl relative overflow-hidden border border-black/10 max-h-[85vh] overflow-y-auto"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Pill Drag Indicator */}
              <div className="w-12 h-1.5 bg-black/15 rounded-full mx-auto mb-6" />

              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-xl font-black text-[#181818]">Auralis Hospital Menu</h3>
                  <p className="text-xs text-[#7A7A7A]">Navigate departments, packages & support</p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#F5F4F1] font-bold text-sm flex items-center justify-center text-[#181818]"
                >
                  ✕
                </button>
              </div>

              {/* Quick Navigation Grid */}
              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {publicNavItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
                  return (
                    <button
                      key={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="p-3.5 rounded-2xl flex items-center gap-2.5 text-left transition-all border border-black/[0.04]"
                      style={{
                        background: isActive ? "#181818" : "#FAFAF8",
                        color: isActive ? "#FFFFFF" : "#181818",
                      }}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-xs font-extrabold">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Priority ER Call Card */}
              <a
                href="tel:911"
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#D32F2F] to-[#E53935] text-white flex items-center justify-between shadow-lg mb-6 block"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl animate-pulse">🚨</span>
                  <div>
                    <div className="text-xs font-black tracking-wide uppercase">Emergency Ambulance</div>
                    <div className="text-[11px] opacity-90">Instant priority dispatch • Dial 911</div>
                  </div>
                </div>
                <span className="text-sm font-black bg-white/20 px-3 py-1.5 rounded-xl">Call →</span>
              </a>

              {/* Portal Login Direct Links */}
              <div className="pt-4 border-t border-black/[0.06]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8A8A8A] mb-3">
                  Specialized Operating Consoles
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => { setMobileMenuOpen(false); setLoginModalOpen(true); }}
                    className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-[#D8F200] to-[#B8D000] text-[#181818] font-black text-xs flex items-center justify-center gap-2 shadow-sm"
                  >
                    <span>🔐</span> Open Portal Switcher (Patient / Doctor / Admin)
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ ROLE-BASED PORTAL SWITCHER MODAL ═══ */}
      <AnimatePresence>
        {loginModalOpen && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[rgba(0,0,0,0.4)] backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLoginModalOpen(false)}
          >
            <motion.div
              className="w-full max-w-md floating-card p-6 sm:p-8 relative overflow-hidden"
              style={{ borderRadius: 36, background: "#FFFFFF", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D8F200]/20 text-[#181818] text-[10px] font-extrabold uppercase mb-2">
                    <span>✦ Secure Access</span>
                  </div>
                  <h3 className="text-xl font-black text-[#181818]">Select Operating Portal</h3>
                  <p className="text-xs text-[#7A7A7A]">Choose your clinical or patient console view</p>
                </div>
                <button
                  onClick={() => setLoginModalOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm bg-[#F5F4F1] hover:bg-[#EAE8E3] text-[#181818] transition-colors font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <Link href="/patient" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] flex items-center gap-4 cursor-pointer mb-3 bg-[#FAFAF8] hover:bg-white transition-all"
                    whileHover={{ scale: 1.02, borderColor: "rgba(167,216,255,0.6)", boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#A7D8FF]/20 border border-[#A7D8FF]/30">
                      👩
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#181818]">Patient Portal</h4>
                      <p className="text-[11px] text-[#7A7A7A]">Personal health OS, vitals, prescriptions, AI doctor</p>
                    </div>
                    <span className="text-xs font-bold text-[#1E88E5] px-3 py-1.5 rounded-xl bg-[#A7D8FF]/20">Enter →</span>
                  </motion.div>
                </Link>

                <Link href="/doctor" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] flex items-center gap-4 cursor-pointer mb-3 bg-[#FAFAF8] hover:bg-white transition-all"
                    whileHover={{ scale: 1.02, borderColor: "rgba(255,142,142,0.6)", boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#FF8E8E]/20 border border-[#FF8E8E]/30">
                      👨‍⚕️
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#181818]">Doctor Console</h4>
                      <p className="text-[11px] text-[#7A7A7A]">Live queue, surgical schedule, AI diagnosis</p>
                    </div>
                    <span className="text-xs font-bold text-[#D32F2F] px-3 py-1.5 rounded-xl bg-[#FF8E8E]/20">Enter →</span>
                  </motion.div>
                </Link>

                <Link href="/admin" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] flex items-center gap-4 cursor-pointer bg-[#FAFAF8] hover:bg-white transition-all"
                    whileHover={{ scale: 1.02, borderColor: "rgba(216,242,0,0.6)", boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#D8F200]/20 border border-[#D8F200]/30">
                      🏛️
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-[#181818]">Admin Executive Command</h4>
                      <p className="text-[11px] text-[#7A7A7A]">ICU telemetry, bed occupancy, pharmacy, billing</p>
                    </div>
                    <span className="text-xs font-bold text-[#6B6B00] px-3 py-1.5 rounded-xl bg-[#D8F200]/25">Enter →</span>
                  </motion.div>
                </Link>
              </div>

              <div className="text-center pt-3 border-t border-[rgba(0,0,0,0.06)]">
                <p className="text-[10px] font-bold text-[#ABABAB]">Protected by HIPAA & SOC2 Compliant Authentication</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
