"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";

const publicNavItems = [
  { label: "About", id: "about" },
  { label: "Doctors", id: "doctors" },
  { label: "Treatments", id: "treatments" },
  { label: "Emergency", id: "emergency" },
  { label: "Departments", id: "departments" },
  { label: "Packages", id: "packages" },
  { label: "Contact", id: "contact" },
];

export default function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const handleNavClick = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center px-4"
        style={{ paddingTop: scrolled ? 8 : 20 }}
        animate={{ paddingTop: scrolled ? 8 : 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <motion.nav
          className="flex items-center gap-1 px-3 glass-strong"
          style={{
            borderRadius: 999,
            border: "1px solid rgba(0,0,0,0.06)",
          }}
          animate={{
            height: scrolled ? 52 : 60,
            boxShadow: scrolled
              ? "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)"
              : "0 4px 16px rgba(0,0,0,0.04)",
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 px-3">
            <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.02 }}>
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm text-[#181818]"
                style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
              >
                A
              </div>
              <span className="text-sm font-bold tracking-tight hidden sm:block">Auralis Health</span>
            </motion.div>
          </Link>

          <div className="w-px h-5 bg-[rgba(0,0,0,0.08)] hidden md:block mx-1" />

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-0.5">
            {publicNavItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors relative"
                style={{ color: activeId === item.id ? "#181818" : "#7A7A7A" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          <div className="w-px h-5 bg-[rgba(0,0,0,0.08)] hidden md:block mx-1" />

          {/* Login / Portal Access Button */}
          <motion.button
            onClick={() => setLoginModalOpen(true)}
            className="px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 ml-1"
            style={{
              background: "linear-gradient(135deg, #D8F200, #B8D000)",
              color: "#181818",
              boxShadow: "0 2px 12px rgba(216,242,0,0.3)",
            }}
            whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(216,242,0,0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            <span>🔐</span> Portal Login
          </motion.button>

          {/* Mobile hamburger */}
          <motion.button
            className="md:hidden p-2 rounded-full hover:bg-[rgba(0,0,0,0.04)] ml-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#181818" strokeWidth="2" strokeLinecap="round">
              {mobileOpen ? <><path d="M18 6L6 18" /><path d="M6 6l12 12" /></> : <><path d="M4 8h16" /><path d="M4 16h16" /></>}
            </svg>
          </motion.button>
        </motion.nav>
      </motion.header>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-[99] md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.2)]" onClick={() => setMobileOpen(false)} />
            <motion.div
              className="absolute top-20 left-4 right-4 glass-strong p-4 space-y-1"
              style={{ borderRadius: 24, border: "1px solid rgba(0,0,0,0.06)" }}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
            >
              {publicNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { handleNavClick(item.id); setMobileOpen(false); }}
                  className="w-full px-4 py-2.5 rounded-xl text-left text-xs font-semibold text-[#7A7A7A] hover:text-[#181818] hover:bg-[rgba(0,0,0,0.03)]"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-[rgba(0,0,0,0.06)]">
                <button
                  onClick={() => { setMobileOpen(false); setLoginModalOpen(true); }}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-center"
                  style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)", color: "#181818" }}
                >
                  🔐 Portal Login
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Role-Based Portal Switcher / Login Modal */}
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
              className="w-full max-w-md floating-card p-6 relative overflow-hidden"
              style={{ borderRadius: 32, background: "#FFFFFF" }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold">Select Portal Experience</h3>
                  <p className="text-xs text-[#7A7A7A]">Log in to your specialized operating system</p>
                </div>
                <button
                  onClick={() => setLoginModalOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  style={{ background: "#F5F4F1" }}
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 mb-6">
                <Link href="/patient" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] flex items-center gap-4 cursor-pointer mb-3"
                    style={{ background: "linear-gradient(135deg, rgba(167,216,255,0.1), rgba(167,216,255,0.02))" }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(167,216,255,0.4)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: "rgba(167,216,255,0.2)" }}>
                      👩
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold">Patient Portal</h4>
                      <p className="text-[11px] text-[#7A7A7A]">Personal health OS, vitals, prescriptions, AI doctor</p>
                    </div>
                    <span className="text-xs font-bold text-[#A7D8FF]">Enter →</span>
                  </motion.div>
                </Link>

                <Link href="/doctor" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] flex items-center gap-4 cursor-pointer mb-3"
                    style={{ background: "linear-gradient(135deg, rgba(255,142,142,0.1), rgba(255,142,142,0.02))" }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(255,142,142,0.4)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: "rgba(255,142,142,0.2)" }}>
                      👨‍⚕️
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold">Doctor Console</h4>
                      <p className="text-[11px] text-[#7A7A7A]">Live queue, surgical schedule, AI diagnosis</p>
                    </div>
                    <span className="text-xs font-bold text-[#FF8E8E]">Enter →</span>
                  </motion.div>
                </Link>

                <Link href="/admin" onClick={() => setLoginModalOpen(false)}>
                  <motion.div
                    className="p-4 rounded-2xl border border-[rgba(0,0,0,0.06)] flex items-center gap-4 cursor-pointer"
                    style={{ background: "linear-gradient(135deg, rgba(216,242,0,0.1), rgba(216,242,0,0.02))" }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(216,242,0,0.4)" }}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: "rgba(216,242,0,0.2)" }}>
                      🏛️
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold">Admin Executive Command</h4>
                      <p className="text-[11px] text-[#7A7A7A]">ICU telemetry, bed occupancy, pharmacy, billing</p>
                    </div>
                    <span className="text-xs font-bold text-[#8B8B00]">Enter →</span>
                  </motion.div>
                </Link>
              </div>

              <div className="text-center pt-3 border-t border-[rgba(0,0,0,0.06)]">
                <p className="text-[10px] text-[#ABABAB]">Protected by HIPAA & SOC2 Compliant Authentication</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
