"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="pt-32 pb-32 px-4 md:px-8 min-h-screen max-w-3xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="font-clash text-4xl md:text-7xl font-bold mb-8">Start a Project</h1>
        <p className="text-muted mb-12 text-xl max-w-2xl">
          Ready to elevate your digital presence? Reach out to discuss your next big idea. We build digital experiences that convert.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="space-y-6 bg-surface border border-border p-8 md:p-10 rounded-2xl relative overflow-hidden"
        onSubmit={handleSubmit}
      >
        {/* Subtle internal glow */}
        {/* Subtle internal glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-aurora-cyan/10 blur-[80px] pointer-events-none" />

        <div className="relative z-10">
          <label className="block text-sm font-medium mb-3 text-muted">Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-background border border-border rounded-xl p-4 text-primary outline-none focus:border-aurora-violet/60 focus:ring-1 focus:ring-aurora-violet/60 transition-all"
            placeholder="John Doe"
          />
        </div>
        <div className="relative z-10">
          <label className="block text-sm font-medium mb-3 text-muted">Email</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-background border border-border rounded-xl p-4 text-primary outline-none focus:border-aurora-cyan/60 focus:ring-1 focus:ring-aurora-cyan/60 transition-all"
            placeholder="john@example.com"
          />
        </div>
        <div className="relative z-10">
          <label className="block text-sm font-medium mb-3 text-muted">Message</label>
          <textarea
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-background border border-border rounded-xl p-4 text-primary outline-none focus:border-aurora-rose/60 focus:ring-1 focus:ring-aurora-rose/60 transition-all min-h-[160px] resize-y"
            placeholder="Tell us about your project..."
          ></textarea>
        </div>
        <div className="relative z-10 pt-4">
          <button
            disabled={status === "loading"}
            className="bg-primary text-background font-medium py-4 px-8 rounded-xl w-full hover:bg-white/90 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {status === "loading" ? "Sending..." : "Send Message"}
          </button>
        </div>

        <AnimatePresence>
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="relative z-10 text-green-400 text-center mt-4 p-4 bg-green-400/10 rounded-xl border border-green-400/20"
            >
              Thank you! Your message has been sent successfully.
            </motion.div>
          )}
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="relative z-10 text-red-400 text-center mt-4 p-4 bg-red-400/10 rounded-xl border border-red-400/20"
            >
              Something went wrong. Please try again or contact us directly.
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </section>
  );
}