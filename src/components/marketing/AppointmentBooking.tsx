"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const departments = ["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "ENT", "Dental", "Emergency", "General"];
const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"];

export default function AppointmentBooking() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [step, setStep] = useState(1);
  const [selectedDept, setSelectedDept] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() + i + 1);
    return { day: d.toLocaleDateString("en", { weekday: "short" }), date: d.getDate(), full: d.toISOString().split("T")[0] };
  });

  return (
    <section id="booking" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(216,242,0,0.12)", border: "1px solid rgba(216,242,0,0.25)" }}>
            <span className="text-xs font-medium tracking-wide">SCHEDULE A VISIT</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>Book an Appointment</h2>
          <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">Schedule your visit in seconds. Choose your department, pick a date, and select a time that works for you.</p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto floating-card"
          style={{ borderRadius: 32, padding: "clamp(24px, 4vw, 40px)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <motion.div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                  style={{
                    background: step >= s ? "linear-gradient(135deg, #D8F200, #B8D000)" : "#F5F4F1",
                    color: step >= s ? "#181818" : "#ABABAB",
                    border: `2px solid ${step >= s ? "#D8F200" : "rgba(0,0,0,0.06)"}`,
                  }}
                  animate={step >= s ? { scale: [1, 1.1, 1] } : {}}
                >
                  {step > s ? "✓" : s}
                </motion.div>
                {s < 3 && <div className="w-12 h-0.5 rounded-full" style={{ background: step > s ? "#D8F200" : "rgba(0,0,0,0.06)" }} />}
              </div>
            ))}
          </div>

          {/* Step 1: Department */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h3 className="text-lg font-bold mb-1">Select Department</h3>
              <p className="text-xs text-[#7A7A7A] mb-6">Choose the specialization you need</p>
              <div className="grid grid-cols-2 gap-3">
                {departments.map((dept) => (
                  <motion.button
                    key={dept}
                    onClick={() => { setSelectedDept(dept); setStep(2); }}
                    className="p-4 rounded-2xl text-left text-sm font-medium transition-all"
                    style={{
                      background: selectedDept === dept ? "rgba(216,242,0,0.15)" : "#F5F4F1",
                      border: `1px solid ${selectedDept === dept ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.04)"}`,
                    }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(216,242,0,0.2)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {dept}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Date */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h3 className="text-lg font-bold mb-1">Select Date</h3>
              <p className="text-xs text-[#7A7A7A] mb-6">{selectedDept} · Next 7 days</p>
              <div className="grid grid-cols-7 gap-2 mb-6">
                {dates.map((d) => (
                  <motion.button
                    key={d.full}
                    onClick={() => { setSelectedDate(d.full); setStep(3); }}
                    className="p-3 rounded-2xl text-center transition-all"
                    style={{
                      background: selectedDate === d.full ? "linear-gradient(135deg, #D8F200, #B8D000)" : "#F5F4F1",
                      border: `1px solid ${selectedDate === d.full ? "#D8F200" : "rgba(0,0,0,0.04)"}`,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-[10px] text-[#7A7A7A] mb-1">{d.day}</div>
                    <div className="text-lg font-bold">{d.date}</div>
                  </motion.button>
                ))}
              </div>
              <button onClick={() => setStep(1)} className="text-xs text-[#7A7A7A] hover:text-[#181818]">← Back</button>
            </motion.div>
          )}

          {/* Step 3: Time */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
              <h3 className="text-lg font-bold mb-1">Select Time</h3>
              <p className="text-xs text-[#7A7A7A] mb-6">{selectedDept} · {selectedDate}</p>
              <div className="grid grid-cols-3 gap-2 mb-6">
                {timeSlots.map((time) => (
                  <motion.button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className="py-2.5 rounded-xl text-xs font-medium transition-all"
                    style={{
                      background: selectedTime === time ? "linear-gradient(135deg, #D8F200, #B8D000)" : "#F5F4F1",
                      border: `1px solid ${selectedTime === time ? "#D8F200" : "rgba(0,0,0,0.04)"}`,
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {time}
                  </motion.button>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="text-xs text-[#7A7A7A] hover:text-[#181818]">← Back</button>
                {selectedTime && (
                  <motion.button
                    className="flex-1 py-3 rounded-2xl text-sm font-bold"
                    style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
                    whileHover={{ scale: 1.02, boxShadow: "0 4px 20px rgba(216,242,0,0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    Confirm Appointment →
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
