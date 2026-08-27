"use client";

import React from "react";
import OrbitingCircles from "@/components/ui/orbiting-circles";
import { Search, Megaphone, Target, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function SkillsSection() {
  return (
    <section id="skills" className="relative w-full bg-[#FAF7F2] py-32 overflow-hidden flex flex-col items-center justify-center">
      {/* Background Graphic Grid Rules */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d23380a_1px,transparent_1px),linear-gradient(to_bottom,#2d23380a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Header */}
      <div className="relative z-10 text-center mb-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
          <span>My Expertise</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2D2338] tracking-tight leading-tight max-w-4xl mx-auto"
        >
          Graphic Design & <br />
          <span className="text-[#8B5CF6] italic font-serif">Digital Marketing</span>
        </motion.h2>
      </div>

      <div className="relative flex h-[500px] w-full max-w-[800px] items-center justify-center overflow-hidden rounded-full z-10">
        
        {/* Center Logo/Text */}
        <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full bg-[#2D2338] text-white z-10 shadow-[0_0_40px_rgba(45,35,56,0.3)]">
          <span className="text-xl font-black">AR</span>
          <span className="text-[8px] font-bold text-[#FF5376] tracking-widest uppercase">Design</span>
        </div>

        {/* Inner Circle: Graphic Design Skills */}
        <OrbitingCircles className="h-[40px] w-[40px] border-none bg-transparent" duration={25} delay={20} radius={120}>
          {/* Adobe Photoshop */}
          <div className="flex items-center justify-center w-12 h-12 bg-[#001E36] rounded-xl shadow-lg border border-[#31A8FF]/30">
            <span className="text-[#31A8FF] font-bold text-lg font-sans">Ps</span>
          </div>
          {/* Adobe Illustrator */}
          <div className="flex items-center justify-center w-12 h-12 bg-[#330000] rounded-xl shadow-lg border border-[#FF9A00]/30">
            <span className="text-[#FF9A00] font-bold text-lg font-sans">Ai</span>
          </div>
          {/* Adobe InDesign */}
          <div className="flex items-center justify-center w-12 h-12 bg-[#2D001B] rounded-xl shadow-lg border border-[#FF3366]/30">
            <span className="text-[#FF3366] font-bold text-lg font-sans">Id</span>
          </div>
          {/* CorelDraw */}
          <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-lg border border-[#26B14C]/30">
            <span className="text-[#26B14C] font-bold text-lg font-sans">Cd</span>
          </div>
          {/* After Effects */}
          <div className="flex items-center justify-center w-12 h-12 bg-[#00005B] rounded-xl shadow-lg border border-[#D291FF]/30">
            <span className="text-[#D291FF] font-bold text-lg font-sans">Ae</span>
          </div>
          {/* MS Office */}
          <div className="flex flex-col items-center justify-center w-12 h-12 bg-[#D83B01] rounded-xl shadow-lg border border-[#D83B01]/30">
            <span className="text-white font-bold text-[10px] leading-none font-sans">MS</span>
            <span className="text-white font-bold text-xs leading-none font-sans mt-0.5">Office</span>
          </div>

        </OrbitingCircles>

        {/* Outer Circle: Digital Marketing Skills */}
        <OrbitingCircles className="h-[60px] w-[60px] border-none bg-transparent" radius={220} duration={35} reverse>
          {/* SEO | SMM */}
          <div className="flex flex-col items-center justify-center p-3 w-max bg-white rounded-2xl shadow-xl border border-gray-100">
            <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/10 flex items-center justify-center mb-1 text-[#8B5CF6]">
              <Search className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#2D2338]">SEO | SMM</span>
          </div>
          
          {/* Social Media Ads */}
          <div className="flex flex-col items-center justify-center p-3 w-max bg-white rounded-2xl shadow-xl border border-gray-100">
            <div className="w-10 h-10 rounded-full bg-[#FF5376]/10 flex items-center justify-center mb-1 text-[#FF5376]">
              <Megaphone className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#2D2338]">Social Media Ads</span>
          </div>

          {/* Google Ads */}
          <div className="flex flex-col items-center justify-center p-3 w-max bg-white rounded-2xl shadow-xl border border-gray-100">
            <div className="w-10 h-10 rounded-full bg-[#C2F84F]/20 flex items-center justify-center mb-1 text-[#4285F4]">
              <Target className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#2D2338]">Google Ads</span>
          </div>

          {/* Email Marketing */}
          <div className="flex flex-col items-center justify-center p-3 w-max bg-white rounded-2xl shadow-xl border border-gray-100">
            <div className="w-10 h-10 rounded-full bg-[#31A8FF]/10 flex items-center justify-center mb-1 text-[#31A8FF]">
              <Mail className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#2D2338]">Email Marketing</span>
          </div>
        </OrbitingCircles>
      </div>
    </section>
  );
}
