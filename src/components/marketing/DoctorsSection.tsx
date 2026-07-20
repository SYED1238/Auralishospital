"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const doctors = [
  { name: "Dr. James Chen", specialty: "Senior Cardiologist", experience: "15 years", rating: 4.9, patients: "12,400+", avatar: "👨‍⚕️", available: true, color: "#FF8E8E", department: "Cardiology" },
  { name: "Dr. Sarah Kim", specialty: "Neurologist", experience: "12 years", rating: 4.8, patients: "9,200+", avatar: "👩‍⚕️", available: true, color: "#A7D8FF", department: "Neurology" },
  { name: "Dr. Michael Ross", specialty: "Orthopedic Surgeon", experience: "18 years", rating: 4.9, patients: "15,600+", avatar: "👨‍⚕️", available: false, color: "#D8F200", department: "Orthopedics" },
  { name: "Dr. Emily Park", specialty: "Pediatrician", experience: "10 years", rating: 4.9, patients: "8,300+", avatar: "👩‍⚕️", available: true, color: "#7AE582", department: "Pediatrics" },
  { name: "Dr. Robert Hayes", specialty: "Emergency Medicine", experience: "14 years", rating: 4.9, patients: "20,100+", avatar: "👨‍⚕️", available: true, color: "#FF8E8E", department: "Emergency" },
  { name: "Dr. Lisa Patel", specialty: "Intensivist", experience: "11 years", rating: 4.8, patients: "7,800+", avatar: "👩‍⚕️", available: true, color: "#FFD97A", department: "ICU" },
  { name: "Dr. Thomas Wright", specialty: "Radiologist", experience: "16 years", rating: 4.8, patients: "25,400+", avatar: "👨‍⚕️", available: false, color: "#A7D8FF", department: "Radiology" },
  { name: "Dr. Anna White", specialty: "Dental Surgeon", experience: "9 years", rating: 4.7, patients: "6,500+", avatar: "👩‍⚕️", available: true, color: "#7AE582", department: "Dental" },
];

export default function DoctorsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="doctors" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(167,216,255,0.12)", border: "1px solid rgba(167,216,255,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">EXPERT PHYSICIANS</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>
            Meet Our Doctors
          </h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">World-class specialists trained at leading medical institutions, dedicated to delivering exceptional patient care.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.name}
              className="floating-card p-6 cursor-pointer group"
              style={{ borderRadius: 28 }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, boxShadow: `0 20px 60px ${doc.color}15, 0 4px 16px rgba(0,0,0,0.04)` }}
            >
              {/* Avatar */}
              <div className="relative mb-4">
                <div
                  className="w-20 h-20 mx-auto rounded-3xl flex items-center justify-center text-3xl"
                  style={{ background: `${doc.color}12`, border: `2px solid ${doc.color}25` }}
                >
                  {doc.avatar}
                </div>
                <div
                  className="absolute bottom-0 right-1/2 translate-x-8 w-5 h-5 rounded-lg flex items-center justify-center"
                  style={{ background: doc.available ? "#7AE582" : "#ABABAB", border: "3px solid white" }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-sm font-bold mb-0.5">{doc.name}</h3>
                <p className="text-xs text-[#7A7A7A] mb-1">{doc.specialty}</p>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${doc.color}15`, color: doc.color === "#D8F200" ? "#8B8B00" : doc.color }}>
                  {doc.department}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="text-center py-2 rounded-xl" style={{ background: "#F5F4F1" }}>
                  <div className="text-xs font-bold">{doc.experience}</div>
                  <div className="text-[9px] text-[#ABABAB]">Exp</div>
                </div>
                <div className="text-center py-2 rounded-xl" style={{ background: "#F5F4F1" }}>
                  <div className="text-xs font-bold">⭐ {doc.rating}</div>
                  <div className="text-[9px] text-[#ABABAB]">Rating</div>
                </div>
                <div className="text-center py-2 rounded-xl" style={{ background: "#F5F4F1" }}>
                  <div className="text-xs font-bold">{doc.patients}</div>
                  <div className="text-[9px] text-[#ABABAB]">Patients</div>
                </div>
              </div>

              <motion.div
                className="mt-4 w-full py-2.5 rounded-2xl text-center text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                style={{ background: doc.available ? "linear-gradient(135deg, #D8F200, #B8D000)" : "#F5F4F1", color: doc.available ? "#181818" : "#7A7A7A" }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {doc.available ? "Book Appointment" : "Currently Unavailable"}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
