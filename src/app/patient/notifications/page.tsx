"use client";

import { motion } from "framer-motion";

const notifications = [
  { id: 1, title: "Medicine Reminder", desc: "Take Bisoprolol 5mg in 15 minutes", time: "10 mins ago", type: "medication", icon: "💊", read: false, color: "#D8F200" },
  { id: 2, title: "Appointment Confirmed", desc: "Dr. James Chen on July 25th at 10:00 AM", time: "2 hours ago", type: "appointment", icon: "📅", read: false, color: "#A7D8FF" },
  { id: 3, title: "Lab Report Ready", desc: "Complete Blood Count results are available for view", time: "5 hours ago", type: "lab", icon: "🧪", read: true, color: "#7AE582" },
  { id: 4, title: "AI Health Tip", desc: "Your BP has been stable for 7 days! Great work.", time: "1 day ago", type: "ai", icon: "✦", read: true, color: "#FFD97A" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } } };

export default function NotificationsPage() {
  return (
    <motion.div variants={container} initial="hidden" animate="visible">
      <motion.div variants={item} className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">Notifications</h2>
          <p className="text-xs text-[#7A7A7A]">Reminders, alerts, and health updates</p>
        </div>
        <button className="text-xs text-[#7A7A7A] hover:text-[#181818]">Mark all as read</button>
      </motion.div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            variants={item}
            className="floating-card p-4 flex items-center gap-4 cursor-pointer"
            style={{ borderRadius: 20, background: n.read ? "#FFFFFF" : "linear-gradient(135deg, rgba(216,242,0,0.06), #FFFFFF)" }}
            whileHover={{ y: -2 }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${n.color}15` }}>
              {n.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold">{n.title}</h4>
                {!n.read && <span className="w-2 h-2 rounded-full bg-[#D8F200]" />}
              </div>
              <p className="text-[11px] text-[#7A7A7A] mt-0.5">{n.desc}</p>
            </div>
            <span className="text-[10px] text-[#ABABAB] flex-shrink-0">{n.time}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
