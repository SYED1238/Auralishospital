"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  time: string;
};

const chatHistory: ChatMessage[] = [
  { role: "assistant", content: "Hello Sarah! I'm your AI health assistant. How can I help you today?", time: "Now" },
];

const suggestions = [
  "Explain my blood pressure readings",
  "What are the side effects of Bisoprolol?",
  "When should I take my medications?",
  "What diet helps lower cholesterol?",
  "Explain my latest ECG results",
  "What exercises are safe for me?",
];

export default function AIDoctorPage() {
  const [messages, setMessages] = useState(chatHistory);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { role: "user", content: text, time: "Now" };
    const aiResponses: Record<string, string> = {
      "Explain my blood pressure readings": "Your blood pressure has been on a great downward trend!\n\n• January: 130/85 mmHg (Stage 1 Hypertension)\n• Current: 118/76 mmHg (Normal)\n\nThis represents a 12 mmHg systolic decrease, which significantly reduces your cardiovascular risk. The combination of Bisoprolol and lifestyle changes appears to be highly effective.\n\nKeep monitoring daily and maintain your current medication schedule.",
      "What are the side effects of Bisoprolol?": "Common side effects of Bisoprolol (5mg) include:\n\n• Fatigue or tiredness (most common)\n• Cold hands and feet\n• Dizziness\n• Nausea\n• Slow heartbeat\n\nBased on your vitals, you're tolerating it very well — no signs of bradycardia or hypotension. If you notice any unusual symptoms, contact Dr. Chen immediately.",
    };
    const aiContent = aiResponses[text] || "Based on your medical records, I can provide personalized guidance. Your health metrics are looking positive overall. I'd recommend discussing any specific concerns with Dr. Chen during your next appointment on July 25th.";
    const aiMsg: ChatMessage = { role: "assistant", content: aiContent, time: "Now" };
    setMessages([...messages, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col" style={{ height: "calc(100vh - 140px)" }}>
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-1">AI Doctor</h2>
        <p className="text-xs text-[#7A7A7A]">Your personal AI health assistant — ask about medications, symptoms, or health insights</p>
      </div>

      <div className="flex-1 floating-card flex flex-col overflow-hidden" style={{ borderRadius: 28 }}>
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between" style={{ background: "linear-gradient(135deg, rgba(216,242,0,0.06), rgba(167,216,255,0.04))", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-3">
            <motion.div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }} animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}>
              <span className="text-base">✦</span>
            </motion.div>
            <div>
              <h3 className="text-sm font-semibold">Auralis AI</h3>
              <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#7AE582] animate-pulse" /><span className="text-[10px] text-[#7A7A7A]">Personalized to your health data</span></div>
            </div>
          </div>
          <div className="flex gap-2">
            <motion.button className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,0,0,0.04)" }} whileHover={{ scale: 1.1 }}>🎙️</motion.button>
            <motion.button className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,0,0,0.04)" }} whileHover={{ scale: 1.1 }}>📎</motion.button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <motion.div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <div className="max-w-[85%] px-4 py-3" style={{
                borderRadius: msg.role === "user" ? "20px 20px 6px 20px" : "20px 20px 20px 6px",
                background: msg.role === "user" ? "linear-gradient(135deg, #D8F200, #C8E200)" : "#F5F4F1",
                border: `1px solid ${msg.role === "user" ? "rgba(216,242,0,0.3)" : "rgba(0,0,0,0.04)"}`,
              }}>
                <p className="text-xs leading-relaxed whitespace-pre-line">{msg.content}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="px-6 py-3 flex gap-2 overflow-x-auto hide-scrollbar">
            {suggestions.map((s) => (
              <motion.button key={s} onClick={() => sendMessage(s)} className="flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium"
                style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.06)" }}
                whileHover={{ scale: 1.05, background: "rgba(216,242,0,0.1)" }}
              >{s}</motion.button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="px-6 pb-5 pt-2">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}>
            <input type="text" placeholder="Ask about your health..." className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#ABABAB]" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage(input)} />
            <motion.button onClick={() => sendMessage(input)} className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: input ? "linear-gradient(135deg, #D8F200, #B8D000)" : "rgba(0,0,0,0.06)" }}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={input ? "#181818" : "#ABABAB"} strokeWidth="2" strokeLinecap="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
