"use client";

import { motion } from "framer-motion";
import { Scene } from "@/components/canvas/Scene";
import Link from "next/link";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

        {/* Three.js Aurora Background (Fixed Position behind everything) */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Scene />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center justify-center px-4 w-full max-w-5xl mt-24 md:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-center w-full"
          >
            <h1 className="font-clash text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight text-center leading-[1.1]">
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
            className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4 sm:px-0"
          >
            <Link href="#portfolio" className="px-8 py-4 bg-primary text-background font-medium rounded-full hover:bg-white/90 transition-colors text-center w-full sm:w-auto block">
              View Our Work
            </Link>
            <Link href="#contact" className="px-8 py-4 bg-surface border border-border text-primary font-medium rounded-full hover:bg-white/5 transition-colors text-center w-full sm:w-auto block">
              Start a Project
            </Link>
          </motion.div>
        </div>
      </section>

      <Services />
      <Portfolio />
      <Contact />
    </>
  );
}