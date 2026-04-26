"use client";

import { motion } from "framer-motion";
import { Scene } from "@/components/canvas/Scene";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* Three.js Aurora Background (Phase 6) */}
      <Scene />

      {/* Content */}
      <div className="z-10 flex flex-col items-center justify-center px-4 w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-center w-full"
        >
          <h1 className="font-clash text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-center leading-[1.1]">
            We build digital<br />
            experiences that <span className="text-transparent bg-clip-text bg-gradient-to-r from-aurora-cyan to-aurora-violet">convert.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          <p className="mt-8 text-xl md:text-2xl text-muted max-w-2xl text-center font-light leading-relaxed">
            Premium web development, robust booking systems, and scalable e-commerce solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="mt-12 flex gap-6"
        >
          <Link href="/portfolio" className="px-8 py-4 bg-primary text-background font-medium rounded-full hover:bg-white/90 transition-colors block">
            View Our Work
          </Link>
          <Link href="/contact" className="px-8 py-4 bg-surface border border-border text-primary font-medium rounded-full hover:bg-white/5 transition-colors block">
            Start a Project
          </Link>
        </motion.div>
      </div>

    </div>
  );
}