"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const publicNavItems = [
  { label: "Overview", href: "/", icon: "⬡" },
  { label: "Doctors", href: "/doctors", icon: "👨‍⚕️" },
  { label: "Treatments", href: "/treatments", icon: "⚡" },
  { label: "Departments", href: "/departments", icon: "🏥" },
  { label: "Emergency", href: "/emergency", icon: "🚨" },
  { label: "Packages", href: "/packages", icon: "🛡️" },
  { label: "About", href: "/about", icon: "✦" },
  { label: "Contact", href: "/contact", icon: "📍" },
];

export default function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    router.push(href);
  };

  const activeItem =
    publicNavItems.find(
      (item) => item.href !== "/" && pathname?.startsWith(item.href)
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
              ? "rgba(22, 27, 36, 0.94)"
              : "rgba(28, 34, 44, 0.88)",
            backdropFilter: "blur(24px)",
            borderRadius: scrolled ? 36 : 40,
            border: "1px solid rgba(255, 255, 255, 0.12)",
            boxShadow: scrolled
              ? "0 12px 40px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.3)"
              : "0 6px 24px rgba(0, 0, 0, 0.35)",
          }}
        >
          {/* Left: Brand Badge & Current Section Title */}
          <div className="flex items-center gap-2 sm:gap-3 pl-1 sm:pl-2">
            <Link href="/" className="flex items-center gap-2.5 group">
              <motion.div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center font-black text-sm text-[#181818] shadow-sm relative overflow-hidden shrink-0 border border-white/20"
                style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
                whileHover={{ scale: 1.05, rotate: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                A
              </motion.div>
              <div className="hidden lg:flex flex-col">
                <span className="text-xs sm:text-sm font-extrabold tracking-tight text-white leading-none">
                  Auralis Health
                </span>
                <span className="text-[10px] font-bold text-[#A0A8B8] tracking-wider uppercase mt-0.5">
                  Operating System
                </span>
              </div>
            </Link>

            {/* Active Pill Breadcrumb Indicator */}
            <div className="h-5 w-px bg-white/15 hidden sm:block mx-0.5" />
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-bold tracking-wide shrink-0">
              <span>{activeItem.icon}</span>
              <span>{activeItem.label}</span>
            </div>
          </div>

          {/* Center / Right: Desktop Pill Navigation Tabs */}
          <div className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-black/30 border border-white/10">
            {publicNavItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all relative"
                  style={{
                    color: isActive ? "#181818" : "#A0A8B8",
                    background: isActive ? "#D8F200" : "transparent",
                    boxShadow: isActive ? "0 4px 16px rgba(216, 242, 0, 0.35)" : "none",
                  }}
                  whileHover={{
                    scale: isActive ? 1 : 1.03,
                    background: isActive ? "#D8F200" : "rgba(255,255,255,0.12)",
                    color: isActive ? "#181818" : "#FFFFFF",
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
          <div className="hidden md:flex xl:hidden items-center gap-1 overflow-x-auto hide-scrollbar py-0.5 px-1 max-w-[50vw]">
            {publicNavItems.map((item) => {
              const isActive =
                pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shrink-0 transition-all"
                  style={{
                    color: isActive ? "#181818" : "#A0A8B8",
                    background: isActive ? "#D8F200" : "rgba(255,255,255,0.1)",
                    boxShadow: isActive ? "0 2px 10px rgba(216, 242, 0, 0.3)" : "none",
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Island */}
          <div className="flex items-center gap-2 pr-1 sm:pr-2">
            <motion.button
              onClick={() => handleNavClick("/emergency")}
              className="px-3.5 sm:px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 transition-all shadow-sm shrink-0"
              style={{
                background: "linear-gradient(135deg, #FF8E8E, #E06060)",
                color: "#FFFFFF",
                border: "1px solid rgba(255, 142, 142, 0.4)",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="animate-pulse">🚨</span>
              <span className="hidden sm:inline">SOS</span>
              <span>911</span>
            </motion.button>

            <motion.button
              onClick={() => setLoginModalOpen(true)}
              className="px-3.5 sm:px-5 py-2 rounded-full text-xs font-black transition-all flex items-center gap-2 shrink-0"
              style={{
                background: "linear-gradient(135deg, #A7D8FF, #7BC4FF)",
                color: "#181818",
                boxShadow: "0 4px 16px rgba(167, 216, 255, 0.3)",
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>🔐</span>
              <span className="hidden sm:inline">Portal Consoles</span>
            </motion.button>
          </div>
        </motion.nav>
      </motion.header>

      {/* ═══ MOBILE: THUMB-FRIENDLY BOTTOM APP DOCK ═══ */}
      <div className="fixed bottom-3 left-3 right-3 z-[110] md:hidden">
        <motion.nav
          className="p-2 rounded-3xl flex items-center justify-around shadow-2xl border border-white/15"
          style={{
            background: "rgba(22, 27, 36, 0.94)",
            backdropFilter: "blur(24px)",
          }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 28 }}
        >
          {publicNavItems.slice(0, 4).map((item) => {
            const isActive =
              pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="flex-1 flex flex-col items-center justify-center py-1.5 rounded-2xl transition-all relative min-h-[44px]"
                style={{
                  color: isActive ? "#D8F200" : "#A0A8B8",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-dock-active"
                    className="absolute inset-0 rounded-2xl -z-10"
                    style={{ background: "rgba(216, 242, 0, 0.15)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="text-lg mb-0.5" style={{ transform: isActive ? "scale(1.15)" : "scale(1)" }}>
                  {item.icon}
                </span>
                <span className="text-[9px] font-black tracking-tight">{item.label}</span>
              </button>
            );
          })}

          {/* More / Menu Switcher Trigger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex-1 flex flex-col items-center justify-center py-1.5 rounded-2xl transition-all relative min-h-[44px]"
            style={{ color: mobileMenuOpen ? "#D8F200" : "#A0A8B8" }}
          >
            {mobileMenuOpen && (
              <motion.div
                layoutId="mobile-dock-active"
                className="absolute inset-0 rounded-2xl -z-10"
                style={{ background: "rgba(216, 242, 0, 0.15)" }}
              />
            )}
            <span className="text-lg mb-0.5">{mobileMenuOpen ? "✕" : "🍔"}</span>
            <span className="text-[9px] font-black tracking-tight">{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </motion.nav>
      </div>

      {/* ═══ MOBILE FULL BOTTOM SHEET DRAWER ═══ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[105] md:hidden flex flex-col justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="relative z-10 p-5 pb-24 rounded-t-[36px] max-h-[85vh] overflow-y-auto border-t border-white/15"
              style={{
                background: "#1C222C",
                boxShadow: "0 -16px 48px rgba(0, 0, 0, 0.6)",
              }}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 32 }}
            >
              <div className="w-12 h-1.5 rounded-full bg-white/20 mx-auto mb-6" />

              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-black text-white">All Hospital Routes</h3>
                  <p className="text-xs text-[#A0A8B8]">Select clinical division or page</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-[#D8F200]/20 text-[#D8F200] text-[10px] font-bold">
                  ● System Live
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {publicNavItems.map((item) => {
                  const isActive =
                    pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
                  return (
                    <button
                      key={item.href}
                      onClick={() => handleNavClick(item.href)}
                      className="p-3.5 rounded-2xl flex items-center gap-3 text-left transition-all border border-white/10"
                      style={{
                        background: isActive ? "#D8F200" : "rgba(255,255,255,0.05)",
                        color: isActive ? "#181818" : "#FFFFFF",
                      }}
                    >
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <div className="text-xs font-black">{item.label}</div>
                        <div className="text-[9px] opacity-70">View division →</div>
                      </div>
                    </button>
                  );
                })}
              </div>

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
              <div className="pt-4 border-t border-white/10">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#A0A8B8] mb-3">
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
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLoginModalOpen(false)}
          >
            <motion.div
              className="w-full max-w-md p-6 sm:p-8 relative overflow-hidden border border-white/15"
              style={{ borderRadius: 36, background: "#1C222C", boxShadow: "0 24px 64px rgba(0,0,0,0.6)", color: "#FFFFFF" }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D8F200]/20 text-[#D8F200] text-[10px] font-extrabold uppercase mb-2">
                    <span>✦ Secure Access</span>
                  </div>
                  <h3 className="text-xl font-black text-white">Select Operating Portal</h3>
                  <p className="text-xs text-[#A0A8B8]">Choose your clinical or patient console view</p>
                </div>
                <button
                  onClick={() => setLoginModalOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm bg-white/10 hover:bg-white/20 text-white transition-colors font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <Link href="/patient" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer mb-3 bg-[#161B22] hover:bg-[#202732] transition-all"
                    whileHover={{ scale: 1.02, borderColor: "rgba(167,216,255,0.6)", boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#A7D8FF]/20 border border-[#A7D8FF]/30">
                      👩
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white">Patient Portal</h4>
                      <p className="text-[11px] text-[#A0A8B8]">Personal health OS, vitals, prescriptions, AI doctor</p>
                    </div>
                    <span className="text-xs font-bold text-[#A7D8FF] px-3 py-1.5 rounded-xl bg-[#A7D8FF]/20">Enter →</span>
                  </motion.div>
                </Link>

                <Link href="/doctor" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer mb-3 bg-[#161B22] hover:bg-[#202732] transition-all"
                    whileHover={{ scale: 1.02, borderColor: "rgba(255,142,142,0.6)", boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#FF8E8E]/20 border border-[#FF8E8E]/30">
                      👨‍⚕️
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white">Doctor Console</h4>
                      <p className="text-[11px] text-[#A0A8B8]">Live queue, surgical schedule, AI diagnosis</p>
                    </div>
                    <span className="text-xs font-bold text-[#FF8E8E] px-3 py-1.5 rounded-xl bg-[#FF8E8E]/20">Enter →</span>
                  </motion.div>
                </Link>

                <Link href="/admin" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer bg-[#161B22] hover:bg-[#202732] transition-all"
                    whileHover={{ scale: 1.02, borderColor: "rgba(216,242,0,0.6)", boxShadow: "0 8px 24px rgba(0,0,0,0.3)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-[#D8F200]/20 border border-[#D8F200]/30">
                      🏛️
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-white">Admin Executive Command</h4>
                      <p className="text-[11px] text-[#A0A8B8]">ICU telemetry, bed occupancy, pharmacy, billing</p>
                    </div>
                    <span className="text-xs font-bold text-[#D8F200] px-3 py-1.5 rounded-xl bg-[#D8F200]/20">Enter →</span>
                  </motion.div>
                </Link>
              </div>

              <div className="text-center pt-3 border-t border-white/10">
                <p className="text-[10px] font-bold text-[#A0A8B8]">Protected by HIPAA & SOC2 Compliant Authentication</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
