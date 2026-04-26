"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent } from "react";

const services = [
  {
    title: "Websites",
    description: "High-performance, cinematic marketing sites that captivate audiences and drive conversions.",
    color: "from-aurora-violet/20 to-transparent"
  },
  {
    title: "Booking Systems",
    description: "Seamless scheduling and customer management solutions built for modern businesses.",
    color: "from-aurora-cyan/20 to-transparent"
  },
  {
    title: "E-Commerce",
    description: "Scalable online storefronts optimized for speed, conversion, and global reach.",
    color: "from-aurora-rose/20 to-transparent"
  },
  {
    title: "Dashboards",
    description: "Custom internal tools and analytics platforms turning complex data into actionable insights.",
    color: "from-primary/20 to-transparent"
  }
];

function ServiceCard({ service }: { service: typeof services[0] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={{ y: -5 }}
      className="group relative p-8 bg-surface border border-border rounded-2xl overflow-hidden glassmorphism"
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />

      <div className={`absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <h3 className="font-clash text-3xl font-semibold mb-4 text-primary group-hover:text-white transition-colors">
            {service.title}
          </h3>
          <p className="text-muted leading-relaxed group-hover:text-white/80 transition-colors">
            {service.description}
          </p>
        </div>
        <div className="mt-8">
          <span className="text-sm font-medium text-aurora-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 inline-block">
            Learn more &rarr;
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="pt-32 pb-20 px-4 md:px-8 min-h-screen max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-20"
      >
        <h1 className="font-clash text-4xl md:text-7xl font-bold mb-6">Our Expertise</h1>
        <p className="text-xl text-muted max-w-2xl">
          We don&apos;t just build software. We engineer premium digital experiences that elevate your brand and scale your business.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
          >
             <ServiceCard service={service} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}