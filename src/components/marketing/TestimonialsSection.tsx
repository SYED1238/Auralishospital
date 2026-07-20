"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  { name: "Priya Sharma", age: 42, rating: 5, department: "Cardiology", doctor: "Dr. James Chen", text: "The care I received at Auralis was extraordinary. From the AI-powered diagnosis to the minimally invasive surgery, every step was handled with precision and compassion. I'm fully recovered and back to my normal life.", avatar: "👩", date: "March 2026" },
  { name: "Rajesh Kumar", age: 55, rating: 5, department: "Neurology", doctor: "Dr. Sarah Kim", text: "After years of chronic migraines, Dr. Kim's team found the root cause within a week using their advanced imaging technology. The treatment plan was personalized and I'm now pain-free for the first time in decades.", avatar: "👨", date: "January 2026" },
  { name: "Ananya Patel", age: 28, rating: 5, department: "Orthopedics", doctor: "Dr. Michael Ross", text: "The robotic-assisted knee surgery was incredible. I was walking within days and running within months. The patient dashboard let me track my recovery in real-time. Truly futuristic healthcare.", avatar: "👩", date: "February 2026" },
  { name: "Mohammed Ali", age: 63, rating: 5, department: "Cardiology", doctor: "Dr. James Chen", text: "The bypass surgery saved my life. The team's expertise was evident from the first consultation. The AI assistant helped me understand my condition and the post-operative care was exceptional.", avatar: "👨", date: "April 2026" },
  { name: "Sunita Reddy", age: 35, rating: 5, department: "Pediatrics", doctor: "Dr. Emily Park", text: "Dr. Park is a miracle worker. My daughter's complex heart condition was diagnosed and treated with such gentleness and expertise. The children's ward feels like a completely different world — warm and comforting.", avatar: "👩", date: "May 2026" },
  { name: "David Chen", age: 48, rating: 4, department: "Dental", doctor: "Dr. Anna White", text: "The 3D-guided dental implant procedure was painless and precise. The digital workflow from scanning to placement was seamless. Best dental experience I've ever had.", avatar: "👨", date: "March 2026" },
];

const awards = [
  { title: "Best Hospital", org: "Healthcare Excellence Awards", year: "2025", icon: "🏆" },
  { title: "Top AI Innovation", org: "Medical Technology Forum", year: "2025", icon: "🤖" },
  { title: "Patient Safety Award", org: "National Health Board", year: "2024", icon: "🛡️" },
  { title: "Green Hospital", org: "Environmental Health Org", year: "2024", icon: "🌿" },
  { title: "Best Cardiac Center", org: "Cardiology Society", year: "2025", icon: "🫀" },
  { title: "Digital Transformation", org: "HealthTech Summit", year: "2025", icon: "💻" },
];

const insurancePartners = [
  "Star Health", "ICICI Lombard", "Max Bupa", "HDFC Ergo", "Bajaj Allianz",
  "New India Assurance", "United India", "Tata AIG", "Reliance General", "Care Health",
  "Niva Bupa", "Aditya Birla Health",
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        {/* Testimonials */}
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(255,217,122,0.12)", border: "1px solid rgba(255,217,122,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">PATIENT STORIES</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>What Our Patients Say</h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">Real stories from real patients who experienced the Auralis difference.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="floating-card p-6"
              style={{ borderRadius: 28 }}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }, (_, j) => (<span key={j} className="text-sm">⭐</span>))}
              </div>
              <p className="text-xs text-[#3A3A3A] leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="pt-3 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background: "#F5F4F1" }}>{t.avatar}</div>
                  <div>
                    <p className="text-xs font-semibold">{t.name}, {t.age}</p>
                    <p className="text-[10px] text-[#ABABAB]">{t.department} · {t.date}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Awards */}
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(216,242,0,0.12)", border: "1px solid rgba(216,242,0,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">AWARDS & RECOGNITION</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>Excellence Recognized</h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-24">
          {awards.map((a, i) => (
            <motion.div
              key={a.title}
              className="floating-card p-5 text-center"
              style={{ borderRadius: 24 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.06, duration: 0.5 }}
              whileHover={{ y: -6, boxShadow: "0 12px 40px rgba(216,242,0,0.1)" }}
            >
              <span className="text-3xl mb-2 block">{a.icon}</span>
              <h4 className="text-xs font-bold mb-1">{a.title}</h4>
              <p className="text-[9px] text-[#7A7A7A]">{a.org}</p>
              <span className="text-[9px] px-2 py-0.5 rounded-full mt-2 inline-block" style={{ background: "rgba(216,242,0,0.12)" }}>{a.year}</span>
            </motion.div>
          ))}
        </div>

        {/* Insurance Partners */}
        <motion.div className="text-center mb-8" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(122,229,130,0.12)", border: "1px solid rgba(122,229,130,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">INSURANCE PARTNERS</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>Accepted Insurance</h2>
          <p className="text-sm text-[#7A7A7A] max-w-md mx-auto mb-8">Cashless treatment available across all major insurance providers.</p>
        </motion.div>

        <motion.div
          className="floating-card p-8 text-center"
          style={{ borderRadius: 32 }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="flex flex-wrap justify-center gap-3">
            {insurancePartners.map((partner, i) => (
              <motion.div
                key={partner}
                className="px-5 py-3 rounded-2xl text-sm font-medium"
                style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.04)" }}
                whileHover={{ scale: 1.05, background: "rgba(122,229,130,0.08)", borderColor: "rgba(122,229,130,0.25)" }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.03 }}
              >
                🛡️ {partner}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
