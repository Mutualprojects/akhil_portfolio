"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full min-h-screen bg-[#FAF7F2] text-[#2D2338] overflow-hidden flex items-center py-20 lg:py-32">
      {/* Background Graphic Grid Rules - similar to experience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d23380a_1px,transparent_1px),linear-gradient(to_bottom,#2d23380a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

          {/* Left Column: Image with "top to middle" scroll animation */}
          <motion.div
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.3 }}
            viewport={{ once: false, margin: "-100px" }}
            className="lg:col-span-5 relative flex justify-start"
          >
            {/* Styling tailored for a transparent isometric illustration */}
            <div className="relative w-full aspect-square max-w-xl mx-auto lg:mx-0 flex items-center justify-center scale-110 lg:scale-125 lg:origin-left">
              {/* Decorative background blocks to make the transparent image pop */}
              <div className="absolute inset-4 bg-[#8B5CF6] rounded-full blur-3xl opacity-20 animate-pulse" />
              <div className="absolute inset-4 bg-[#FFDE59] rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />

              <div className="relative w-full h-full z-10 group flex items-center justify-center">
                <Image
                  src="/graphic-designer-creating-his-artwork-vector-flat-isometric-illustration.png"
                  alt="Graphic Designer Illustration"
                  fill
                  className="object-contain hover:scale-105 transition-transform duration-700 drop-shadow-2xl"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Floating tooltip on hover */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
                  <p className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl text-[#2D2338] font-black text-sm tracking-widest uppercase shadow-lg border border-[#2D2338]/10">
                    Visual <span className="text-[#FF5376]">Impact</span> Expert
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.3, delay: 0.2 }}
            viewport={{ once: false, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col justify-center space-y-8 lg:ml-auto w-full lg:max-w-2xl"
          >
            <div>
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-6 shadow-sm">
                <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                <span>About Me</span>
              </div>
              <h2 className="text-5xl lg:text-6xl font-black text-[#2D2338] tracking-tight leading-tight mb-4">
                Designing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#FF5376]">Identity</span> <br />
                <span className="italic font-serif text-gray-500 text-4xl lg:text-5xl">Beyond Graphics</span>
              </h2>
            </div>

            <div className="bg-white/90 backdrop-blur-xl border border-white/50 rounded-3xl p-8 sm:p-10 shadow-[12px_12px_0px_0px_#2D2338] relative hover:-translate-y-2 hover:shadow-[16px_16px_0px_0px_rgba(139,92,246,0.6)] transition-all duration-300">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-2 rounded-t-3xl overflow-hidden bg-gradient-to-r from-[#8B5CF6] via-[#FF5376] to-[#C2F84F]" />

              <p className="text-lg sm:text-xl text-gray-800 font-semibold leading-relaxed">
                <strong className="text-[#8B5CF6] font-black text-xl sm:text-2xl block mb-2">Creative and results-driven Graphic Designer</strong>
                with 6+ years of experience producing impactful visual content for social media, print, and digital platforms.
              </p>

              <div className="w-16 h-1 bg-gradient-to-r from-gray-200 to-transparent my-6 rounded-full" />

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
                Passionate about building strong brand identities and delivering compelling creatives across diverse industries including technology, hospitality, fitness, real estate, and automotive.
              </p>

              {/* Experience Stats */}
              <div className="grid grid-cols-2 gap-6 mt-8 pt-8 border-t border-gray-100">
                <div className="flex items-center space-x-3">
                  <p className="text-4xl font-black text-[#8B5CF6]">6+</p>
                  <p className="text-[10px] sm:text-xs uppercase font-bold text-gray-400">Years of<br />Experience</p>
                </div>
                <div className="flex items-center space-x-3">
                  <p className="text-4xl font-black text-[#FF5376]">5+</p>
                  <p className="text-[10px] sm:text-xs uppercase font-bold text-gray-400">Diverse<br />Industries</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
