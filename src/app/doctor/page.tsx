"use client";

import { motion } from "framer-motion";
import DoctorDashboard from "@/components/dashboard/DoctorDashboard";

export default function DoctorHomePage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <DoctorDashboard />
    </motion.div>
  );
}
