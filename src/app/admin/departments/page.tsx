"use client";

import { motion } from "framer-motion";
import DepartmentsSection from "@/components/departments/DepartmentsSection";

export default function AdminDepartmentsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <DepartmentsSection />
    </motion.div>
  );
}
