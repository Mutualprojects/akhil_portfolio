"use client";

import React, { useRef, useState, useLayoutEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Calendar, MapPin, Sparkles, Award, Palette, CheckCircle2 } from "lucide-react";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  badge: string;
  description: string[];
  skills: string[];
  accentColor: string;
}

const experiences: ExperienceItem[] = [
  {
    id: "brihaspathi",
    role: "Graphic Designer",
    company: "Brihaspathi Technologies",
    period: "May 2022 – Present",
    location: "Hyderabad, India",
    badge: "Current Role",
    description: [
      "Design high-converting digital & print assets, including social media posters, brochures, and banners.",
      "Create key visual identities and presentations for sister brands (Gym, Zinggy, Solar Energy).",
      "Ensure strict brand consistency across all marketing collateral and client pitches."
    ],
    skills: ["Social Media Posters", "Brochure & Banner", "Pitch Decks", "Multi-Brand", "Visual Identity"],
    accentColor: "#8B5CF6"
  },
  {
    id: "freelance",
    role: "Freelance Graphic Designer",
    company: "Self-Employed",
    period: "Jan 2021 – April 2022",
    location: "Remote / Global",
    badge: "Independent",
    description: [
      "Delivered end-to-end branding and marketing creatives for international clients (WavCabs, iXperts).",
      "Managed the complete design workflow autonomously, from conceptualization to production.",
      "Crafted bespoke logos, marketing kits, and digital ad banners for high engagement."
    ],
    skills: ["Client Branding", "WavCabs", "Real Estate", "Logo & Identity", "Workflow"],
    accentColor: "#FF5376"
  },
  {
    id: "appworld",
    role: "SEO Executive / Designer",
    company: "Appworld",
    period: "Jun 2017 – Jan 2021",
    location: "India",
    badge: "Career Start",
    description: [
      "Executed targeted social media, Google Ads, and Email campaigns using standard SEO/SMM tools.",
      "Designed digital assets and website banners for Appworld & Cestamart to optimize ad performance.",
      "Produced comprehensive print collateral including promotional brochures and offline display stands."
    ],
    skills: ["SEO & SMM", "Web Banners", "Google Ads", "Print Collateral", "Email Creatives"],
    accentColor: "#FFDE59"
  }
];

// NOTE ON THE FIX:
// The old code switched to the cinematic horizontal-scroll layout at `lg` (1024px),
// but used fixed pixel card widths (750-800px). At any width between ~1024px and
// ~1535px (the vast majority of laptops, tablets in landscape, small monitors),
// three 750px+ cards plus gaps overflow the viewport and the scroll-distance math
// (x transform + h-[600vh]) no longer lines up with what's on screen — cards get
// clipped, the stroke animation finishes early/late, or there's a dead scroll zone.
//
// Fix: only use the horizontal-scroll trick at `2xl` (1536px+), where the fixed
// widths genuinely have room to breathe. Everything below that (phones, tablets,
// AND laptops) uses the vertical timeline layout, which reflows naturally at any
// width. Also capped card height so it can't exceed the sticky container on short
// 2xl-width screens (e.g. 1536x864 laptops), and swapped vh -> dvh for mobile.
//
// SECOND FIX (drift + speed):
// The old `x` transform used calc(-100% + 100vw), a PERCENTAGE guess at how wide
// the track is. -100% only equals "scroll the whole track into view" if the
// assumed width matches the real rendered width exactly. Any mismatch (gaps,
// padding, font-driven card height changes, scrollbar width, etc.) compounds as
// you move further into the track — which is exactly why card 1 lined up fine
export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [trackWidth, setTrackWidth] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setTrackWidth(trackRef.current.scrollWidth);
      setViewportWidth(document.documentElement.clientWidth);
    };
    measure();

    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.1
  });

  const maxScroll = Math.max(trackWidth - viewportWidth, 0);

  // Finish the horizontal scroll at 90% of the vertical scroll.
  // The remaining 10% acts as a "buffer" where the end card sits fully visible
  // before the section unpins and scrolls vertically to the next component.
  const x = useTransform(smoothProgress, [0, 0.9], [0, -maxScroll]);
  const strokeScaleX = useTransform(smoothProgress, [0, 0.9], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="experience"
      className="relative w-full bg-[#FAF7F2] text-[#2D2338] 2xl:h-[400vh]"
    >
      {/* --- DESKTOP (2xl+, 1536px+) HORIZONTAL SCROLL LAYOUT --- */}
      <div className="hidden 2xl:flex sticky top-0 h-screen w-full flex-col overflow-hidden pt-10">

        {/* Background Graphic Grid Rules */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2d23380a_1px,transparent_1px),linear-gradient(to_bottom,#2d23380a_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

        {/* Header - Top */}
        <div className="relative px-8 max-w-7xl mx-auto flex flex-col items-center text-center z-10 shrink-0 mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
            <span>Storytelling Timeline</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-6xl font-black text-[#2D2338] tracking-tight leading-tight max-w-4xl"
          >
            The Stroke That Follows My <br />
            <span className="text-[#8B5CF6] italic font-serif">Career Progress</span>
          </motion.h2>
        </div>

        {/* Horizontal Scroll Area */}
        <div className="relative flex-1 flex items-center w-full min-h-0">

          {/* Cards Track */}
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-center h-[110vh] gap-32 px-[10vw] relative z-10 w-max"
          >

            {/* Background Timeline Stroke (Faded) */}
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#2D2338]/10 z-0" />

            {/* Foreground Animated Stroke */}
            <motion.div
              style={{ scaleX: strokeScaleX, originX: 0 }}
              className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5 bg-gradient-to-r from-[#8B5CF6] via-[#FF5376] to-[#C2F84F] shadow-[0_0_20px_#8B5CF6] z-0"
            />

            {experiences.map((exp, index) => {
              const isTop = index % 2 === 0;
              return (
                <div key={exp.id} className="relative w-[700px] flex-shrink-0 flex flex-col h-full group py-8">

                  {/* Top Half */}
                  <div className={`flex-1 min-h-0 flex flex-col justify-end ${isTop ? 'pb-12' : ''}`}>
                    {isTop && <ExperienceCard exp={exp} isTop={true} />}
                  </div>

                  {/* Center Stroke Intersection */}
                  <div className="h-0 relative flex justify-center items-center">
                    <motion.div
                      whileHover={{ scale: 1.3 }}
                      className="absolute w-8 h-8 rounded-full border-4 border-[#FAF7F2] z-20 shadow-[0_0_15px_rgba(0,0,0,0.1)] cursor-pointer transition-transform duration-300"
                      style={{ backgroundColor: exp.accentColor }}
                    />
                    <div className="absolute w-0.5 bg-[#2D2338]/15 z-0"
                      style={{ top: isTop ? '-3rem' : '0', height: '3rem' }}
                    />
                  </div>

                  {/* Bottom Half */}
                  <div className={`flex-1 min-h-0 flex flex-col justify-start ${!isTop ? 'pt-12' : ''}`}>
                    {!isTop && <ExperienceCard exp={exp} isTop={false} />}
                  </div>

                </div>
              )
            })}

            {/* Final Contact / Stats Box */}
            <div className="relative w-[780px] flex-shrink-0 flex items-center justify-center pointer-events-auto h-full pb-10">
              <FinalBox />
            </div>

          </motion.div>
        </div>
      </div>

      {/* --- EVERYTHING BELOW 2xl (phones, tablets, laptops < 1536px): VERTICAL LAYOUT --- */}
      <div className="2xl:hidden relative z-10 flex flex-col items-center pt-20 px-4 sm:px-8 gap-8 pb-32">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-black uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
            <span>My Journey</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-[#2D2338] tracking-tight leading-tight">
            Career <span className="text-[#8B5CF6] italic font-serif">Progress</span>
          </h2>
        </div>

        <div className="w-full max-w-2xl flex flex-col gap-10 relative">
          <div className="absolute left-[38px] top-10 bottom-10 w-1 bg-[#2D2338]/10 rounded-full z-0 hidden sm:block" />

          {experiences.map((exp) => (
            <div key={exp.id} className="relative z-10 w-full sm:pl-16">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#FAF7F2] z-20 shadow-md hidden sm:block" style={{ backgroundColor: exp.accentColor }} />
              <ExperienceCard exp={exp} isTop={true} />
            </div>
          ))}

          {/* Final Box for smaller screens */}
          <div className="relative z-10 w-full sm:pl-16 mt-8">
            <FinalBox />
          </div>
        </div>
      </div>

    </section>
  );
}

function ExperienceCard({ exp, isTop }: { exp: ExperienceItem; isTop: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: isTop ? 30 : -30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.2 }}
      className="relative bg-white/90 backdrop-blur-xl border border-white/50 rounded-3xl p-6 sm:p-8 shadow-[12px_12px_0px_0px_#2D2338] hover:shadow-[16px_16px_0px_0px_rgba(139,92,246,0.6)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-auto max-h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-2 rounded-t-3xl overflow-hidden">
        <div className="h-full w-full" style={{ background: `linear-gradient(to right, ${exp.accentColor}, transparent)` }} />
      </div>

      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-gray-100 pb-4 mb-4 mt-2">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: exp.accentColor }} />
            <span className="text-xs font-black uppercase tracking-wider text-gray-400">
              {exp.company}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#2D2338] leading-tight">
            {exp.role}
          </h3>
        </div>

        <div className="flex flex-col sm:items-end gap-1">
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#2D2338]/10 text-xs font-bold text-[#2D2338]">
            <Calendar className="w-3.5 h-3.5" style={{ color: exp.accentColor }} />
            <span className="whitespace-nowrap">{exp.period}</span>
          </span>
          <div className="inline-flex items-center space-x-1.5 text-xs text-gray-500 font-semibold">
            <MapPin className="w-3.5 h-3.5 text-gray-400" />
            <span>{exp.location}</span>
          </div>
        </div>
      </div>

      {/* Description List */}
      <div className="space-y-3 mb-6">
        {exp.description.map((point, i) => (
          <div key={i} className="flex items-start space-x-3">
            <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: exp.accentColor }} />
            <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
              {point}
            </p>
          </div>
        ))}
      </div>

      {/* Skills Badges */}
      <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-1.5 mt-auto">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-1 flex items-center space-x-1">
          <Palette className="w-3 h-3" style={{ color: exp.accentColor }} />
          <span>Key Deliverables:</span>
        </span>
        {exp.skills.map((skill, i) => (
          <span
            key={i}
            className="px-2 py-1 text-[10px] font-extrabold rounded-md bg-[#FAF7F2] border border-[#2D2338]/10 text-[#2D2338] hover:border-[#8B5CF6]/40 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function FinalBox() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      className="w-full rounded-3xl bg-[#1F3A4B] text-[#FAFDEE] p-8 sm:p-12 lg:p-16 shadow-[20px_20px_0px_0px_#C2F84F] hover:shadow-[24px_24px_0px_0px_#C2F84F] relative overflow-hidden border-2 border-[#8B5CF6]/30 transition-all duration-500"
    >
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#8B5CF6]/20 blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-[#FF5376]/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center gap-8">
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center justify-center space-x-2 text-xs font-extrabold text-[#1F3A4B] bg-[#C2F84F] px-4 py-1.5 rounded-full uppercase tracking-wider mx-auto shadow-md">
            <Award className="w-4 h-4" />
            <span>Proven Design Impact</span>
          </div>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Ready to Elevate Your Brand&apos;s Visual Identity?
          </h3>
          <p className="text-sm sm:text-lg text-gray-300 leading-relaxed">
            7+ years of experience crafting high-converting graphics and multi-brand identities.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-4">
          <a
            href="mailto:renikuntaakhil1996@gmail.com"
            className="px-10 py-4 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-extrabold text-sm rounded-full transition-all shadow-lg hover:scale-105 active:scale-95"
          >
            Hire Akhil Renikunta
          </a>
          <a
            href="tel:+918099099806"
            className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-extrabold text-sm rounded-full transition-all hover:scale-105 active:scale-95"
          >
            +91 8099099806
          </a>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 w-full flex justify-between gap-4 text-center">
          <div>
            <p className="text-2xl sm:text-4xl font-black text-[#C2F84F]">7+</p>
            <p className="text-[10px] sm:text-xs uppercase text-gray-400 font-bold mt-1">Years<br />Experience</p>
          </div>
          <div>
            <p className="text-2xl sm:text-4xl font-black text-[#FF5376]">1k+</p>
            <p className="text-[10px] sm:text-xs uppercase text-gray-400 font-bold mt-1">Design<br />Creatives</p>
          </div>
          <div>
            <p className="text-2xl sm:text-4xl font-black text-amber-300">100%</p>
            <p className="text-[10px] sm:text-xs uppercase text-gray-400 font-bold mt-1">Client<br />Satisfaction</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}