"use client";

import { motion } from "framer-motion";
import AnalyticsSection from "@/components/analytics/AnalyticsSection";

export default function DoctorAnalyticsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <AnalyticsSection />
    </motion.div>
  );
}
