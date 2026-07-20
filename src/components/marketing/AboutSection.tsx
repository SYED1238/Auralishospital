"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "25+", label: "Years of Excellence", icon: "🏆" },
  { value: "500+", label: "Expert Physicians", icon: "👨‍⚕️" },
  { value: "1M+", label: "Patients Treated", icon: "♡" },
  { value: "50+", label: "Departments", icon: "🏥" },
  { value: "99.2%", label: "Patient Satisfaction", icon: "⭐" },
  { value: "24/7", label: "Emergency Care", icon: "🚨" },
];

const values = [
  {
    title: "Patient-First Care",
    description: "Every decision we make starts with the patient. Our protocols, technologies, and teams are designed around delivering the most compassionate, effective care possible.",
    icon: "♡",
    color: "#FF8E8E",
  },
  {
    title: "Innovation-Driven",
    description: "From AI-powered diagnostics to robotic surgery, we invest in technologies that push the boundaries of what's medically possible.",
    icon: "✦",
    color: "#D8F200",
  },
  {
    title: "World-Class Team",
    description: "Our physicians have trained at the world's leading medical institutions, bringing decades of expertise across every specialty.",
    icon: "◈",
    color: "#A7D8FF",
  },
  {
    title: "Sustainable Health",
    description: "We believe in long-term wellness. Our preventive care programs and health monitoring help patients stay healthy, not just treat illness.",
    icon: "◎",
    color: "#7AE582",
  },
];

const accreditations = [
  "JCI Accredited",
  "NABH Certified",
  "ISO 9001:2015",
  "Green Hospital",
  "LEED Platinum",
  "Magnet Recognition",
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      {/* Section Divider */}
      <div className="section-divider absolute top-0 left-1/2 -translate-x-1/2 w-[80%]" />
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: "rgba(167,216,255,0.12)", border: "1px solid rgba(167,216,255,0.25)" }}
          >
            <span className="text-xs font-medium tracking-wide">ABOUT AURALIS HEALTH</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Redefining Healthcare
            <br />
            <span className="text-gradient-vivid">Since 2001</span>
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-2xl mx-auto leading-relaxed">
            For over two decades, Auralis Health has been at the forefront of medical innovation — combining compassionate care with cutting-edge technology to transform patient outcomes worldwide.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="floating-card stat-card-glow p-5 text-center"
              style={{ borderRadius: 24 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.08)" }}
            >
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <div className="text-2xl font-bold tracking-tight mb-0.5">{stat.value}</div>
              <p className="text-[10px] text-[#7A7A7A]">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Mission + Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          <motion.div
            className="floating-card-premium shimmer-border p-8"
            style={{
              borderRadius: 32,
              background: "linear-gradient(135deg, rgba(216,242,0,0.06), rgba(216,242,0,0.01))",
              borderColor: "rgba(216,242,0,0.15)",
            }}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-5" style={{ background: "rgba(216,242,0,0.15)" }}>
              🎯
            </div>
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-sm text-[#7A7A7A] leading-relaxed">
              To make world-class healthcare accessible, intelligent, and human. We leverage artificial intelligence, advanced robotics, and compassionate care teams to deliver medical outcomes that were once considered impossible — all within an experience that feels effortless for patients and their families.
            </p>
          </motion.div>

          <motion.div
            className="floating-card-premium shimmer-border p-8"
            style={{
              borderRadius: 32,
              background: "linear-gradient(135deg, rgba(167,216,255,0.06), rgba(167,216,255,0.01))",
              borderColor: "rgba(167,216,255,0.15)",
            }}
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
          >
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-5" style={{ background: "rgba(167,216,255,0.15)" }}>
              🔭
            </div>
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-sm text-[#7A7A7A] leading-relaxed">
              A world where every person has access to personalized, AI-powered healthcare that predicts, prevents, and heals. We envision hospitals as intelligent living systems — where technology anticipates needs, physicians are empowered with real-time insights, and patients feel cared for at every touchpoint.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              className="floating-card stat-card-glow p-6 group"
              style={{ borderRadius: 28 }}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, borderColor: `${value.color}25` }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-4"
                style={{ background: `${value.color}15`, border: `1px solid ${value.color}20` }}
              >
                {value.icon}
              </div>
              <h4 className="text-sm font-bold mb-2">{value.title}</h4>
              <p className="text-xs text-[#7A7A7A] leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Accreditations */}
        <motion.div
          className="floating-card shimmer-border p-8 text-center"
          style={{ borderRadius: 32 }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          whileHover={{ y: -2 }}
        >
          <p className="text-[11px] text-[#7A7A7A] font-medium tracking-wide mb-4">ACCREDITATIONS & CERTIFICATIONS</p>
          <div className="flex flex-wrap justify-center gap-3">
            {accreditations.map((cert) => (
              <motion.div
                key={cert}
                className="px-4 py-2 rounded-full text-xs font-medium"
                style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}
                whileHover={{ scale: 1.05, background: "rgba(216,242,0,0.1)", borderColor: "rgba(216,242,0,0.3)" }}
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
