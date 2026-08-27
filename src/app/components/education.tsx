"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, School, Calendar, MapPin, Sparkles } from "lucide-react";

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  icon: React.ReactNode;
  accentColor: string;
  shadowColor: string;
}

const educationData: EducationItem[] = [
  {
    id: "bsc",
    degree: "BSc (Statistics)",
    institution: "Jagruthi Degree & PG College",
    period: "2013 – 2016",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    accentColor: "#8B5CF6", // Purple
    shadowColor: "rgba(139,92,246,0.6)",
  },
  {
    id: "inter",
    degree: "Higher Secondary",
    institution: "Chaitanya Junior College",
    period: "2011 – 2013",
    icon: <BookOpen className="w-6 h-6 text-white" />,
    accentColor: "#FF5376", // Pink
    shadowColor: "rgba(255,83,118,0.6)",
  },
  {
    id: "ssc",
    degree: "School Secondary",
    institution: "Krishnaveni Talent School",
    period: "2011",
    icon: <School className="w-6 h-6 text-[#2D2338]" />,
    accentColor: "#C2F84F", // Lime Green
    shadowColor: "rgba(194,248,79,0.6)",
  }
];

export default function EducationSection() {
  return (
    <section id="education" className="relative w-full bg-[#FAF7F2] py-32 overflow-hidden flex flex-col items-center">
      {/* Background Graphic Grid Rules */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d23380a_1px,transparent_1px),linear-gradient(to_bottom,#2d23380a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Header */}
      <div className="relative z-10 text-center mb-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
          <span>Academic Background</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#2D2338] tracking-tight leading-tight max-w-4xl mx-auto"
        >
          Educational <span className="text-[#FF5376] italic font-serif">Journey</span>
        </motion.h2>
      </div>

      {/* Timeline Layout */}
      <div className="relative w-full max-w-4xl px-4 sm:px-8 z-10">
        {/* Center Line for Desktop */}
        <div className="absolute left-8 sm:left-1/2 sm:-translate-x-1/2 top-4 bottom-4 w-1.5 bg-[#2D2338]/10 rounded-full hidden md:block" />
        
        {/* Left Line for Mobile */}
        <div className="absolute left-[39px] top-4 bottom-4 w-1 bg-[#2D2338]/10 rounded-full md:hidden" />

        <div className="flex flex-col gap-12 sm:gap-16">
          {educationData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={item.id} 
                className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:justify-start' : 'md:justify-end'} pl-16 md:pl-0`}
              >
                {/* Desktop Center Icon */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                  className="absolute left-[13px] md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full border-4 border-[#FAF7F2] z-20 shadow-[0_0_20px_rgba(0,0,0,0.15)] flex items-center justify-center"
                  style={{ backgroundColor: item.accentColor }}
                >
                  {item.icon}
                </motion.div>

                {/* Card Container */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
                  className={`w-full md:w-[calc(50%-3rem)] ${isEven ? 'md:text-right' : 'md:text-left'}`}
                >
                  <div 
                    className="relative bg-white/90 backdrop-blur-xl border border-white/50 rounded-3xl p-6 sm:p-8 transition-all duration-300 group"
                    style={{ 
                      boxShadow: `8px 8px 0px 0px #2D2338`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `12px 12px 0px 0px ${item.shadowColor}`;
                      e.currentTarget.style.transform = "translateY(-4px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = `8px 8px 0px 0px #2D2338`;
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    {/* Inner Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-2 rounded-t-3xl overflow-hidden opacity-80">
                      <div className="h-full w-full" style={{ background: `linear-gradient(to right, ${item.accentColor}, transparent)` }} />
                    </div>

                    <div className={`flex flex-col gap-2 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                      {/* Period Badge */}
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#2D2338]/10 text-xs font-bold text-[#2D2338] mb-2 w-max">
                        <Calendar className="w-3.5 h-3.5" style={{ color: item.accentColor }} />
                        <span>{item.period}</span>
                      </span>

                      {/* Degree */}
                      <h3 className="text-2xl sm:text-3xl font-black text-[#2D2338] leading-tight">
                        {item.degree}
                      </h3>

                      {/* Institution */}
                      <div className={`flex items-center space-x-2 text-sm sm:text-base font-semibold text-gray-600 mt-1`}>
                        <MapPin className="w-4 h-4" style={{ color: item.accentColor }} />
                        <span>{item.institution}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
