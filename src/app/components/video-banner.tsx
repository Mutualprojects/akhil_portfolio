"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function VideoBanner() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress through this component
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scale and opacity transformations for the "AR" text
  // As you scroll down into the section, it scales down from huge to normal and fades in fully
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [3, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-[80vh] lg:h-screen bg-[#111] overflow-hidden flex items-center justify-center"
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          src="/GettyImages-1355053103.mov"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-80"
        />
        {/* Subtle dark gradient for contrast instead of multiply overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Parallax & Scaling Text Overlay */}
      <motion.div 
        style={{ scale, opacity, y }}
        className="relative z-10 flex flex-col items-center justify-center pointer-events-none text-center"
      >
        <h2 className="text-[120px] sm:text-[180px] lg:text-[250px] font-black leading-none tracking-tighter text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.7)]">
          AR
        </h2>
        <p className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-[0.4em] text-white mt-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
          AKHIL RENIKUNTA
        </p>
      </motion.div>

      {/* Additional Decorative Elements */}
      <div className="absolute top-10 right-10 z-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: false }}
          className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md"
        >
          <div className="w-2 h-2 bg-[#FFDE59] rounded-full animate-ping" />
        </motion.div>
      </div>
    </section>
  );
}
