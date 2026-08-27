/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, MotionValue, useScroll, useTransform } from "framer-motion";
import { X, FileText, ArrowUpRight, Sparkles } from "lucide-react";
import Lenis from "lenis";

const portfolioItems = [
  // Social Media
  { id: 1, title: 'Social Media Post 1', category: 'Social Media', type: 'image', src: '/Portfolio/social-media-1.jpg' },
  { id: 2, title: 'Social Media Post 2', category: 'Social Media', type: 'image', src: '/Portfolio/social-media-2.jpg' },
  { id: 3, title: 'Gym Post 1', category: 'Social Media', type: 'image', src: '/Portfolio/social media 3 gym.jpg' },
  { id: 4, title: 'Gym Post 2', category: 'Social Media', type: 'image', src: '/Portfolio/social media 3 gym 2.jpg' },
  
  // Outdoor
  { id: 5, title: 'Tree Info Sample', category: 'Outdoor', type: 'image', src: '/Portfolio/Outdoor/tree info sample.jpg' },
  { id: 6, title: 'Pillar 1', category: 'Outdoor', type: 'image', src: '/Portfolio/Outdoor/PILLAR 1.jpg' },
  { id: 7, title: 'Jubilee Hills Board 1', category: 'Outdoor', type: 'image', src: '/Portfolio/Outdoor/Jub-hills-board-110x53-inch--home.jpg' },
  { id: 8, title: 'Jubilee Hills Board 2', category: 'Outdoor', type: 'image', src: '/Portfolio/Outdoor/Jub hills board 110x53 inch-02.jpg' },
  { id: 9, title: 'Jubilee Hills Board 3', category: 'Outdoor', type: 'image', src: '/Portfolio/Outdoor/Jub hills board 110x53 inch 2-01.jpg' },
  { id: 10, title: 'Jubilee Hills Board 4', category: 'Outdoor', type: 'image', src: '/Portfolio/Outdoor/Jub hills board 110x53 inch 2-02.jpg' },
  
  // Logos
  { id: 11, title: 'Trinai Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/trinai logo R.jpg' },
  { id: 12, title: 'Techno Rack Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/techno rack logo final-03-01.jpg' },
  { id: 13, title: 'Sunrise Track Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/sunrise track-04.png' },
  { id: 14, title: 'SKY Vlot Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/SKY-Vlot-logo-color-2.jpg' },
  { id: 15, title: 'New Zinggy Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/new zinggy logo 1-01.jpg' },
  { id: 16, title: 'N Studio Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/N studio-02-01.jpg' },
  { id: 17, title: 'Fitness Freaks Logo', category: 'Logos', type: 'image', src: '/Portfolio/logos/fitness freaks final logo-01.jpg' },
  
  // Flyers
  { id: 18, title: 'New Flyer A5', category: 'Flyers', type: 'image', src: '/Portfolio/Flyers/new flyer A5.jpg' },
  { id: 19, title: 'BTL Spectra Flyer', category: 'Flyers', type: 'pdf', src: '/Portfolio/Flyers/BTL spectra flyer new.pdf' },
  { id: 20, title: 'BTL Flyer', category: 'Flyers', type: 'pdf', src: '/Portfolio/Flyers/BTL Flyer.pdf' },
  
  // Brochures
  { id: 21, title: 'Trinai Catalog', category: 'Brochures', type: 'pdf', src: '/Portfolio/Brochure/trinai catlog.pdf' },
  { id: 22, title: 'New Updated Brochure 4', category: 'Brochures', type: 'pdf', src: '/Portfolio/Brochure/new updated brochure 4.pdf' },
  { id: 23, title: 'BTL Indus Final Brochure', category: 'Brochures', type: 'pdf', src: '/Portfolio/Brochure/BTL Indus Final brochure.pdf' },
];

export default function MyWorkSection() {
  const gallery = useRef<HTMLDivElement>(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const { height } = dimension;
  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);

  useEffect(() => {
    const lenis = new Lenis();

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    requestAnimationFrame(raf);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Stop body scroll when offcanvas is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selectedItem]);

  // Split into 4 columns for the parallax layout
  const col1 = portfolioItems.slice(0, 6);
  const col2 = portfolioItems.slice(6, 12);
  const col3 = portfolioItems.slice(12, 18);
  const col4 = portfolioItems.slice(18, 23);

  return (
    <section id="my-work" className="relative w-full bg-[#FAF7F2] text-[#2D2338]">
      
      {/* Intro section */}
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6 pt-32 pb-16 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#FF5376]/10 border border-[#FF5376]/30 text-[#FF5376] text-xs font-black uppercase tracking-widest mb-4 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-[#FF5376]" />
          <span>Creative Showcase</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl lg:text-7xl font-black text-[#2D2338] tracking-tight leading-tight max-w-4xl mx-auto"
        >
          My Recent <br />
          <span className="text-[#FF5376] italic font-serif">Portfolio Work</span>
        </motion.h2>

        <span className="relative mt-12 max-w-[12ch] text-xs font-bold uppercase tracking-widest opacity-40 after:absolute after:left-1/2 after:top-full after:mt-4 after:h-24 after:w-px after:bg-gradient-to-b after:from-[#2D2338] after:to-transparent after:content-['']">
          Scroll down
        </span>
      </div>

      {/* Parallax Gallery (Desktop only) */}
      <div
        ref={gallery}
        className="relative box-border hidden md:flex h-[250vh] gap-[2vw] overflow-hidden bg-[#FAF7F2] p-[2vw]"
      >
        <Column items={col1} y={y} onOpen={setSelectedItem} />
        <Column items={col2} y={y2} onOpen={setSelectedItem} />
        <Column items={col3} y={y3} onOpen={setSelectedItem} />
        <Column items={col4} y={y4} onOpen={setSelectedItem} />
      </div>
      
      {/* Full Grid View (Mobile: Default, Desktop: After Parallax) */}
      <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-32">
        <div className="hidden md:block text-center mb-16">
          <h3 className="text-3xl md:text-5xl font-black text-[#2D2338]">Explore All Projects</h3>
          <p className="text-gray-500 mt-4 font-medium">Browse through the complete collection</p>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 md:gap-8 space-y-6 md:space-y-8">
          {portfolioItems.map((item) => (
             <div key={item.id} className="break-inside-avoid">
               <ProjectCard item={item} onOpen={setSelectedItem} />
             </div>
          ))}
        </div>
      </div>
      
      {/* Offcanvas Modal */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-[#2D2338]/80 backdrop-blur-md z-[99]"
            />
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-3xl bg-white z-[100] shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-100 shrink-0">
                <div>
                  <h3 className="text-2xl font-black text-[#2D2338]">{selectedItem.title}</h3>
                  <p className="text-sm text-[#FF5376] font-bold tracking-wider uppercase mt-1">
                    {selectedItem.category}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="p-3 rounded-full hover:bg-gray-100 transition-colors bg-gray-50 text-[#2D2338]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto bg-gray-50 p-6 sm:p-10 flex flex-col items-center justify-start">
                {selectedItem.type === 'image' ? (
                  <img 
                    src={encodeURI(selectedItem.src)} 
                    alt={selectedItem.title}
                    className="w-full h-auto rounded-xl shadow-xl border border-gray-200"
                  />
                ) : (
                  <div className="w-full h-full min-h-[60vh] flex flex-col">
                    <iframe 
                      src={encodeURI(selectedItem.src)} 
                      className="w-full flex-1 rounded-xl shadow-xl border border-gray-200"
                      title={selectedItem.title}
                    />
                    <div className="mt-8 flex justify-center pb-8">
                      <a 
                        href={encodeURI(selectedItem.src)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 px-8 py-4 rounded-full bg-[#8B5CF6] text-white text-sm font-bold shadow-lg shadow-[#8B5CF6]/30 hover:bg-[#7244E6] hover:scale-105 transition-all"
                      >
                        <span>Open PDF in New Tab</span>
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

type ColumnProps = {
  items: any[];
  y: MotionValue<number>;
  onOpen: (item: any) => void;
};

const Column = ({ items, y, onOpen }: ColumnProps) => {
  return (
    <motion.div
      className="relative -top-[45%] flex h-full w-1/4 flex-col gap-[2vw] first:top-[-45%] [&:nth-child(2)]:top-[-95%] [&:nth-child(3)]:top-[-45%] [&:nth-child(4)]:top-[-75%]"
      style={{ y }}
    >
      {items.map((item, i) => (
        <div 
          key={i} 
          className="relative w-full overflow-hidden rounded-xl sm:rounded-3xl cursor-pointer group shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/5 bg-white"
          onClick={() => onOpen(item)}
        >
          {item.type === 'image' ? (
             <div className="relative w-full">
               <img
                 src={encodeURI(item.src)}
                 alt={item.title}
                 className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#2D2338]/90 via-[#2D2338]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-end pb-8">
                  <span className="translate-y-4 group-hover:translate-y-0 transition-all duration-500 px-6 py-2.5 bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs uppercase tracking-widest font-bold rounded-full shadow-lg">
                    View Project
                  </span>
               </div>
             </div>
          ) : (
             <div className="relative w-full aspect-[3/4] bg-[#8B5CF6]/5 flex flex-col items-center justify-center p-4 sm:p-6 text-center group-hover:bg-[#8B5CF6]/10 transition-colors duration-300">
               <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center mb-4 shadow-md text-[#8B5CF6] group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                 <FileText className="w-5 h-5 sm:w-8 sm:h-8" />
               </div>
               <h4 className="font-black text-[#2D2338] text-xs sm:text-base mb-1 sm:mb-2 line-clamp-2">{item.title}</h4>
               <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-[#8B5CF6]">
                 {item.category} PDF
               </span>
               <div className="absolute inset-0 bg-gradient-to-t from-[#8B5CF6]/90 via-[#8B5CF6]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-end pb-8">
                  <span className="translate-y-4 group-hover:translate-y-0 transition-all duration-500 px-4 sm:px-6 py-2 sm:py-2.5 bg-white text-[#8B5CF6] text-[10px] sm:text-xs uppercase tracking-widest font-bold rounded-full shadow-lg">
                    Read PDF
                  </span>
               </div>
             </div>
          )}
        </div>
      ))}
    </motion.div>
  );
};

const ProjectCard = ({ item, onOpen }: { item: any, onOpen: (item: any) => void }) => {
  return (
    <div 
      className="relative w-full overflow-hidden rounded-2xl cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 bg-white"
      onClick={() => onOpen(item)}
    >
      {item.type === 'image' ? (
         <div className="relative w-full">
           <img
             src={encodeURI(item.src)}
             alt={item.title}
             className="w-full h-auto object-cover"
             loading="lazy"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#2D2338]/90 via-[#2D2338]/10 to-transparent flex flex-col items-start justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="px-3 py-1 mb-2 bg-white/20 backdrop-blur-md text-white border border-white/30 text-[10px] uppercase tracking-widest font-bold rounded-md">
                {item.category}
              </span>
              <h4 className="text-white font-black text-xl">{item.title}</h4>
           </div>
           
           {/* Persistent small badge for mobile discoverability */}
           <div className="absolute top-4 left-4 group-hover:opacity-0 transition-opacity duration-300">
              <span className="px-3 py-1 bg-white/80 backdrop-blur-md text-[#2D2338] border border-white/50 text-[10px] uppercase tracking-widest font-bold rounded-full shadow-sm">
                {item.category}
              </span>
           </div>
         </div>
      ) : (
         <div className="relative w-full h-56 bg-[#8B5CF6]/5 flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-[#8B5CF6]/30">
           <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-4 shadow-md text-[#8B5CF6]">
             <FileText className="w-7 h-7" />
           </div>
           <h4 className="font-black text-[#2D2338] text-lg mb-2">{item.title}</h4>
           <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B5CF6] bg-white px-3 py-1 rounded-full shadow-sm">
             {item.category} PDF
           </span>
         </div>
      )}
    </div>
  );
};
