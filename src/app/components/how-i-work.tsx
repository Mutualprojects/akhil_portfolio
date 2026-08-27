"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Layers, Rocket, Sparkles } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Discover & Strategize",
    description: "I dive deep into your brand's core identity, target audience, and project goals to build a rock-solid creative strategy.",
    icon: Search,
    color: "#8B5CF6",
    bg: "bg-[#8B5CF6]/10",
  },
  {
    id: "02",
    title: "Conceptualize",
    description: "Translating ideas into visual concepts. I sketch, brainstorm, and create mood boards to find the perfect aesthetic direction.",
    icon: PenTool,
    color: "#FF5376",
    bg: "bg-[#FF5376]/10",
  },
  {
    id: "03",
    title: "Design & Refine",
    description: "Crafting pixel-perfect designs. We iterate through feedback loops to ensure every detail aligns perfectly with your vision.",
    icon: Layers,
    color: "#C2F84F",
    bg: "bg-[#C2F84F]/20",
  },
  {
    id: "04",
    title: "Deliver & Launch",
    description: "Finalizing and handing over high-quality, print-ready or digital assets, ready to make a massive impact.",
    icon: Rocket,
    color: "#2D2338",
    bg: "bg-[#2D2338]/10",
  }
];

export default function HowIWorkSection() {
  return (
    <section id="how-i-work" className="relative w-full py-24 lg:py-32 bg-white text-[#2D2338] overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8B5CF6]/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FF5376]/5 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
            <span>The Process</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2D2338] tracking-tight leading-tight max-w-3xl"
          >
            How I Bring Ideas <span className="text-[#8B5CF6] italic font-serif">To Life</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-gray-500 max-w-2xl text-sm sm:text-base font-medium"
          >
            A seamless, collaborative, and highly strategic workflow designed to transform your vision into scroll-stopping, high-converting visual masterpieces.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connecting Line (Desktop only) */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#8B5CF6]/20 via-[#FF5376]/20 to-[#2D2338]/20 z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                {/* Icon Container */}
                <div className={`w-24 h-24 rounded-3xl ${step.bg} border-2 border-white flex items-center justify-center mb-6 shadow-xl transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105`}>
                  <Icon className="w-10 h-10 transition-transform duration-300 group-hover:rotate-12" style={{ color: step.color }} />
                </div>
                
                {/* Step Number */}
                <div className="text-[#2D2338]/20 font-black text-6xl absolute top-0 -z-10 -translate-y-8 select-none transition-all duration-300 group-hover:text-[#2D2338]/30 group-hover:-translate-y-10">
                  {step.id}
                </div>

                {/* Content */}
                <h3 className="text-xl font-black text-[#2D2338] mb-3 group-hover:text-[#8B5CF6] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 font-medium leading-relaxed max-w-[260px]">
                  {step.description}
                </p>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}
