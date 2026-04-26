"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Culinary App",
    category: "Mobile Ordering",
    color: "bg-aurora-violet",
    imagePlaceholder: "linear-gradient(to bottom right, #7C3AED20, #0C0F1A)"
  },
  {
    id: 2,
    title: "MedSync Clinic",
    category: "Patient Scheduling",
    color: "bg-aurora-cyan",
    imagePlaceholder: "linear-gradient(to bottom right, #06B6D420, #0C0F1A)"
  },
  {
    id: 3,
    title: "FitCore Portal",
    category: "Member Dashboard",
    color: "bg-aurora-rose",
    imagePlaceholder: "linear-gradient(to bottom right, #EC489920, #0C0F1A)"
  },
  {
    id: 4,
    title: "Luxe E-Commerce",
    category: "Online Storefront",
    color: "bg-white",
    imagePlaceholder: "linear-gradient(to bottom right, #FFFFFF20, #0C0F1A)"
  }
];

export function Portfolio() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedProject = projects.find(p => p.id === selectedId);

  // Lock body scroll when modal is open
  if (typeof document !== "undefined") {
    if (selectedId !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }

  return (
    <section id="portfolio" className="pt-32 pb-20 px-4 md:px-8 min-h-screen max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-16"
      >
        <h1 className="font-clash text-4xl md:text-7xl font-bold mb-6">Selected Works</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            layoutId={`project-${project.id}`}
            onClick={() => setSelectedId(project.id)}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer border border-border"
            style={{ background: project.imagePlaceholder }}
          >
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex flex-col justify-end p-8">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
              >
                <p className="text-sm font-medium text-muted mb-2 uppercase tracking-wider">{project.category}</p>
                <h3 className="font-clash text-3xl font-semibold text-primary">{project.title}</h3>
              </motion.div>
            </div>

            {/* Subtle scale on hover */}
            <div className="absolute inset-0 w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700 ease-out" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/90 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={`project-${selectedId}`}
              className="relative w-full max-w-4xl bg-surface border border-border rounded-2xl overflow-hidden shadow-2xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-background/50 backdrop-blur-sm rounded-full text-white hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>

              <div
                className="w-full aspect-video relative"
                style={{ background: selectedProject.imagePlaceholder }}
              >
                 <div className="absolute inset-0 flex items-center justify-center text-muted/30 font-clash text-4xl font-bold">
                    [ Cinematic Showcase ]
                 </div>
              </div>

              <div className="p-6 md:p-12">
                <p className="text-sm font-medium text-muted mb-4 uppercase tracking-wider">{selectedProject.category}</p>
                <h2 className="font-clash text-3xl md:text-5xl font-bold mb-6">{selectedProject.title}</h2>
                <p className="text-lg text-muted max-w-2xl leading-relaxed mb-8">
                  A high-end cinematic experience tailored specifically for the {selectedProject.category.toLowerCase()} sector.
                  Leveraging cutting-edge web technologies to deliver smooth performance, intuitive user experience, and visually striking aesthetics.
                </p>

                <button className="px-8 py-4 bg-primary text-background font-medium rounded-full hover:bg-white/90 transition-colors">
                  View Live Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}