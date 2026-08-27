"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, Palette, Layout, Megaphone } from "lucide-react";

const projects = [
  {
    id: "wavcabs",
    title: "WavCabs",
    subtitle: "Aus-based cab company",
    description: "Social Media Marketing and Poster Design for brand awareness campaigns.",
    icon: Megaphone,
    accent: "#8B5CF6", // Purple
    tags: ["Social Media", "Poster Design", "Brand Awareness"]
  },
  {
    id: "ixperts",
    title: "iXperts Service Center",
    subtitle: "Mobile & Laptop Repair",
    description: "Social Media Poster Design and promotional creative production.",
    icon: Layout,
    accent: "#FF5376", // Pink/Red
    tags: ["Promotional Creatives", "Social Media", "Posters"]
  },
  {
    id: "real-estate",
    title: "Real Estate Clients",
    subtitle: "Property & Real Estate",
    description: "Branding collateral, property marketing creatives, and social media assets.",
    icon: Palette,
    accent: "#C2F84F", // Lime Green
    tags: ["Branding", "Marketing Creatives", "Social Media"]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative w-full bg-[#FAF7F2] py-32 px-6 sm:px-10 lg:px-16 overflow-hidden">
      {/* Background grids and gradients */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d23380a_1px,transparent_1px),linear-gradient(to_bottom,#2d23380a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B5CF6]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
            <span>Featured Work</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2D2338] tracking-tight leading-tight max-w-4xl mx-auto"
          >
            Best of the Best <br />
            <span className="text-[#8B5CF6] italic font-serif">Selected Projects</span>
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white/90 backdrop-blur-xl border border-white/50 rounded-3xl p-8 shadow-[12px_12px_0px_0px_#2D2338] hover:shadow-[16px_16px_0px_0px_rgba(139,92,246,0.6)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                {/* Accent Line */}
                <div 
                  className="absolute top-0 left-0 right-0 h-2 rounded-t-3xl transition-colors duration-300"
                  style={{ backgroundColor: project.accent }} 
                />

                <div className="mb-6 flex justify-between items-start">
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: `${project.accent}15` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: project.accent === '#C2F84F' ? '#2D2338' : project.accent }} />
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-[#2D2338] group-hover:text-white transition-all cursor-pointer"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </motion.div>
                </div>

                <div className="mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                    {project.subtitle}
                  </span>
                  <h3 className="text-2xl font-black text-[#2D2338] leading-tight mt-1">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-600 font-medium leading-relaxed mb-8 flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1.5 text-[10px] font-extrabold rounded-md bg-[#FAF7F2] border border-[#2D2338]/10 text-[#2D2338] group-hover:border-gray-300 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
