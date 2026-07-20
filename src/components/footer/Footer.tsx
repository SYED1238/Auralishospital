"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const footerLinks = {
  Platform: ["Dashboard", "Patient Records", "AI Diagnostics", "Analytics", "Telemedicine", "Lab Reports"],
  Hospital: ["Departments", "Emergency", "Appointments", "Insurance", "Billing", "Pharmacy"],
  Company: ["About Auralis", "Careers", "Press", "Partners", "Contact", "Blog"],
  Legal: ["Privacy Policy", "Terms of Service", "HIPAA Compliance", "Data Security", "Accessibility"],
};

const locations = [
  { city: "San Francisco", address: "450 Medical Plaza, CA 94102" },
  { city: "New York", address: "200 Healthcare Ave, NY 10001" },
  { city: "London", address: "85 Harley Street, W1G 8QR" },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="px-4 sm:px-6 lg:px-8 pb-8" ref={ref}>
      <motion.div
        className="max-w-[1400px] mx-auto"
        style={{
          background: "#FFFFFF",
          borderRadius: 48,
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.03)",
          overflow: "hidden",
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Newsletter Section */}
        <div
          className="px-8 sm:px-12 py-12"
          style={{
            background: "linear-gradient(135deg, rgba(216,242,0,0.06), rgba(167,216,255,0.04))",
            borderBottom: "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2" style={{ letterSpacing: "-0.02em" }}>
                Stay ahead with Auralis
              </h3>
              <p className="text-sm text-[#7A7A7A] max-w-md">
                Get weekly insights on healthcare innovation, AI diagnostics updates, and platform features.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full lg:w-auto">
              <div
                className="flex-1 lg:w-72 flex items-center px-4 py-3 rounded-2xl"
                style={{
                  background: "rgba(255,255,255,0.8)",
                  border: "1px solid rgba(0,0,0,0.06)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ABABAB" strokeWidth="2" strokeLinecap="round" className="flex-shrink-0 mr-3">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#ABABAB]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <motion.button
                type="submit"
                className="px-6 py-3 rounded-2xl text-sm font-semibold flex-shrink-0"
                style={{
                  background: subscribed
                    ? "linear-gradient(135deg, #7AE582, #5DCA65)"
                    : "linear-gradient(135deg, #D8F200, #B8D000)",
                  color: "#181818",
                  border: "1px solid rgba(0,0,0,0.06)",
                }}
                whileHover={{ scale: 1.03, boxShadow: "0 4px 20px rgba(216,242,0,0.3)" }}
                whileTap={{ scale: 0.97 }}
              >
                {subscribed ? "✓ Subscribed" : "Subscribe"}
              </motion.button>
            </form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="px-8 sm:px-12 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
                >
                  <span className="text-base font-bold text-[#181818]">A</span>
                </div>
                <span className="text-base font-bold tracking-tight">Auralis Health</span>
              </div>
              <p className="text-xs text-[#7A7A7A] leading-relaxed mb-4">
                Next-generation hospital operating system. Built for the future of healthcare.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-2">
                {["𝕏", "in", "◉", "▶"].map((icon, i) => (
                  <motion.button
                    key={i}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-medium"
                    style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.04)" }}
                    whileHover={{
                      scale: 1.1,
                      background: "rgba(216,242,0,0.15)",
                      borderColor: "rgba(216,242,0,0.3)",
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {icon}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <p className="text-[11px] text-[#7A7A7A] font-medium mb-3 tracking-wide">
                  {category.toUpperCase()}
                </p>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-xs text-[#7A7A7A] hover:text-[#181818] transition-colors"
                        whileHover={{ x: 3 }}
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Locations */}
          <div className="mt-12 pt-8 border-t border-[rgba(0,0,0,0.06)]">
            <p className="text-[11px] text-[#7A7A7A] font-medium mb-4 tracking-wide">HOSPITAL LOCATIONS</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {locations.map((loc) => (
                <motion.div
                  key={loc.city}
                  className="p-4 rounded-2xl cursor-pointer"
                  style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.04)" }}
                  whileHover={{ y: -2, borderColor: "rgba(216,242,0,0.3)" }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs">📍</span>
                    <span className="text-sm font-semibold">{loc.city}</span>
                  </div>
                  <p className="text-[10px] text-[#7A7A7A]">{loc.address}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="px-8 sm:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ background: "#FAFAF8", borderTop: "1px solid rgba(0,0,0,0.04)" }}
        >
          <p className="text-[11px] text-[#ABABAB]">
            © 2026 Auralis Health. All rights reserved. Designed with precision.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-[#ABABAB] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7AE582]" />
              All systems operational
            </span>
            <span className="text-[10px] text-[#ABABAB]">HIPAA Compliant</span>
            <span className="text-[10px] text-[#ABABAB]">SOC 2 Certified</span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
