"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const articles = [
  { title: "How AI is Revolutionizing Cardiac Diagnosis", category: "AI & Technology", readTime: "5 min", date: "Jul 15, 2026", excerpt: "Our neural network achieves 99.2% accuracy in detecting cardiac anomalies — outperforming traditional methods by 23%.", color: "#D8F200", featured: true },
  { title: "Understanding Hypertension: A Complete Guide", category: "Patient Education", readTime: "8 min", date: "Jul 12, 2026", excerpt: "Blood pressure management through lifestyle changes, medication, and continuous monitoring with smart devices.", color: "#A7D8FF", featured: false },
  { title: "Robotic Surgery Milestones at Auralis", category: "Innovation", readTime: "4 min", date: "Jul 10, 2026", excerpt: "Our robotic surgery program crosses 5,000 successful procedures with a 99.8% safety record.", color: "#7AE582", featured: false },
  { title: "New Pediatric Wing: A Child-Friendly Healing Space", category: "Hospital News", readTime: "3 min", date: "Jul 8, 2026", excerpt: "Designed with child psychologists, our new wing transforms hospital visits into positive experiences.", color: "#FFD97A", featured: false },
  { title: "Telemedicine: Healthcare Without Boundaries", category: "Digital Health", readTime: "6 min", date: "Jul 5, 2026", excerpt: "Over 50,000 virtual consultations delivered — bringing specialist care to remote areas across the country.", color: "#FF8E8E", featured: false },
  { title: "Nutrition and Recovery: Post-Surgery Diet Plans", category: "Wellness", readTime: "7 min", date: "Jul 2, 2026", excerpt: "Evidence-based nutrition protocols that accelerate healing and reduce recovery time by up to 30%.", color: "#A7D8FF", featured: false },
];

const galleryItems = [
  { label: "Main Lobby", emoji: "🏛️" },
  { label: "Operation Theatre", emoji: "🏥" },
  { label: "Patient Room", emoji: "🛏️" },
  { label: "MRI Center", emoji: "🔬" },
  { label: "Pediatric Wing", emoji: "👶" },
  { label: "Pharmacy", emoji: "💊" },
  { label: "Rehabilitation", emoji: "🏃" },
  { label: "Cafeteria", emoji: "🍽️" },
];

export default function NewsGalleryContact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      {/* Gallery */}
      <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="max-w-[1400px] mx-auto">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
            <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(167,216,255,0.12)", border: "1px solid rgba(167,216,255,0.25)" }}>
              <span className="text-xs font-medium tracking-wide">HOSPITAL GALLERY</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>World-Class Facilities</h2>
            <p className="text-base text-[#7A7A7A] max-w-lg mx-auto">State-of-the-art infrastructure designed for healing, comfort, and clinical excellence.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.label}
                className="floating-card aspect-[4/3] flex flex-col items-center justify-center cursor-pointer group"
                style={{ borderRadius: 24 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(0,0,0,0.08)" }}
              >
                <motion.span className="text-4xl mb-3 block" whileHover={{ scale: 1.2, rotate: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                  {item.emoji}
                </motion.span>
                <span className="text-xs font-medium text-[#7A7A7A] group-hover:text-[#181818] transition-colors">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Articles */}
      <section id="news" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(255,217,122,0.12)", border: "1px solid rgba(255,217,122,0.25)" }}>
              <span className="text-xs font-medium tracking-wide">INSIGHTS & NEWS</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>Latest from Auralis</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((article, i) => (
              <motion.article
                key={article.title}
                className={`floating-card p-6 cursor-pointer group ${article.featured ? "md:col-span-2 lg:col-span-1" : ""}`}
                style={{ borderRadius: 28 }}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] px-2.5 py-1 rounded-full font-medium" style={{ background: `${article.color}15`, color: article.color === "#D8F200" ? "#8B8B00" : article.color }}>
                    {article.category}
                  </span>
                  <span className="text-[10px] text-[#ABABAB]">{article.readTime} read</span>
                </div>

                {/* Content */}
                <h3 className="text-base font-bold mb-2 group-hover:text-[#181818] transition-colors">{article.title}</h3>
                <p className="text-xs text-[#7A7A7A] leading-relaxed mb-4">{article.excerpt}</p>

                <div className="flex items-center justify-between pt-3 border-t border-[rgba(0,0,0,0.06)]">
                  <span className="text-[10px] text-[#ABABAB]">{article.date}</span>
                  <motion.span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: article.color === "#D8F200" ? "#8B8B00" : article.color }} whileHover={{ x: 3 }}>
                    Read More →
                  </motion.span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(122,229,130,0.12)", border: "1px solid rgba(122,229,130,0.25)" }}>
              <span className="text-xs font-medium tracking-wide">GET IN TOUCH</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4" style={{ letterSpacing: "-0.03em" }}>Contact Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Contact Form */}
            <motion.div className="floating-card p-8" style={{ borderRadius: 32 }} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h3 className="text-lg font-bold mb-6">Send us a message</h3>
              <div className="space-y-4">
                {[
                  { label: "Full Name", placeholder: "John Doe", type: "text" },
                  { label: "Email", placeholder: "john@email.com", type: "email" },
                  { label: "Phone", placeholder: "+91 98765 43210", type: "tel" },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="text-[11px] text-[#7A7A7A] font-medium mb-1.5 block">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-2xl text-sm outline-none placeholder:text-[#ABABAB] transition-all focus:border-[rgba(216,242,0,0.4)]"
                      style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}
                    />
                  </div>
                ))}
                <div>
                  <label className="text-[11px] text-[#7A7A7A] font-medium mb-1.5 block">Message</label>
                  <textarea
                    placeholder="How can we help you?"
                    rows={4}
                    className="w-full px-4 py-3 rounded-2xl text-sm outline-none placeholder:text-[#ABABAB] resize-none transition-all focus:border-[rgba(216,242,0,0.4)]"
                    style={{ background: "#F5F4F1", border: "1px solid rgba(0,0,0,0.06)" }}
                  />
                </div>
                <motion.button
                  className="w-full py-3 rounded-2xl text-sm font-bold"
                  style={{ background: "linear-gradient(135deg, #D8F200, #B8D000)" }}
                  whileHover={{ scale: 1.02, boxShadow: "0 4px 20px rgba(216,242,0,0.3)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div className="flex flex-col gap-5" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              {[
                { icon: "📍", title: "Main Hospital", info: "450 Medical Plaza, San Francisco, CA 94102", sub: "Open 24/7" },
                { icon: "📞", title: "Emergency Helpline", info: "+1 (800) 108-108", sub: "Available around the clock" },
                { icon: "✉️", title: "Email", info: "care@auralishealth.com", sub: "Response within 2 hours" },
                { icon: "💬", title: "Live Chat", info: "Chat with our AI Assistant", sub: "Instant responses" },
              ].map((contact, i) => (
                <motion.div
                  key={contact.title}
                  className="floating-card p-5 flex items-center gap-4 cursor-pointer"
                  style={{ borderRadius: 24 }}
                  whileHover={{ y: -4, borderColor: "rgba(216,242,0,0.2)" }}
                >
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl" style={{ background: "#F5F4F1" }}>
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold">{contact.title}</p>
                    <p className="text-sm font-semibold mt-0.5">{contact.info}</p>
                    <p className="text-[10px] text-[#7A7A7A] mt-0.5">{contact.sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
