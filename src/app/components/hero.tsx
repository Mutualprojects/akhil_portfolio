"use client";

import React from "react";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="home" className="relative w-full min-h-[calc(100vh-80px)] bg-[#FAF7F2] overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-16 py-12 lg:py-8">

            {/* ================= BACKGROUND: DESIGN CANVAS GRID & RULERS ================= */}
            <div
                className="absolute inset-0 z-0 pointer-events-none opacity-30"
                style={{
                    backgroundImage: 'radial-gradient(#2D2338 1.5px, transparent 1.5px)',
                    backgroundSize: '28px 28px'
                }}
            />

            {/* Top Ruler */}
            <div className="absolute top-0 left-0 right-0 h-7 bg-[#F0F0F0] border-b border-[#2D2338]/20 flex items-end justify-between text-[10px] font-mono text-gray-500 px-6 z-20 pointer-events-none hidden sm:flex">
                {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <span className="w-[1px] h-2.5 bg-[#2D2338]/40" />
                        <span className="mt-0.5">{i * 100}</span>
                    </div>
                ))}
            </div>

            {/* Left Ruler */}
            <div className="absolute top-7 left-0 bottom-0 w-7 bg-[#F0F0F0] border-r border-[#2D2338]/20 flex flex-col justify-between items-end text-[10px] font-mono text-gray-500 py-6 z-20 pointer-events-none hidden sm:flex">
                {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="flex flex-row items-center">
                        <span className="h-[1px] w-2.5 bg-[#2D2338]/40" />
                        <span className="ml-1 -rotate-90 origin-center">{i * 100}</span>
                    </div>
                ))}
            </div>

            {/* Cyan Guide Line */}
            <div className="absolute top-1/3 left-0 right-0 border-b border-cyan-400/50 border-dashed pointer-events-none z-10 hidden lg:block">
                <span className="absolute left-10 -top-3 text-[10px] font-mono text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200 shadow-sm">
                    Y: 333px (Guide)
                </span>
            </div>

            {/* Main Content Grid */}
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 pt-8 lg:pt-0">

                {/* ================= LEFT COLUMN: TYPOGRAPHY & CONTENT ================= */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-6">

                    {/* Animated Availability Badge */}
                    <div className="inline-flex items-center space-x-2 self-start">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5376] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF5376]"></span>
                        </span>
                        <span className="px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#2D2338] bg-white border border-[#2D2338]/20 rounded-full shadow-sm">
                            Available for Freelance & Full-time
                        </span>
                    </div>

                    {/* MASSIVE NAME HIGHLIGHT with Vector Bounding Box */}
                    <div className="space-y-1 relative">
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-500 tracking-widest uppercase flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-[#8B5CF6]"></span>
                            HI, I&apos;M
                        </h2>
                        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#FF5376] to-[#FFDE59]">
                                AKHIL
                            </span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFDE59] via-[#54A0FF] to-[#8B5CF6]">
                                RENIKUNTA
                            </span>

                            {/* Vector Bounding Box around Name */}
                            <svg className="absolute -inset-2 sm:-inset-4 w-[calc(100%+16px)] sm:w-[calc(100%+32px)] h-[calc(100%+24px)] sm:h-[calc(100%+48px)] pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                                <rect x="1" y="1" width="98" height="98" fill="none" stroke="#8B5CF6" strokeWidth="0.5" strokeDasharray="4 4" className="opacity-60" />
                                <rect x="0" y="0" width="6" height="6" fill="#8B5CF6" />
                                <rect x="94" y="0" width="6" height="6" fill="#8B5CF6" />
                                <rect x="0" y="94" width="6" height="6" fill="#8B5CF6" />
                                <rect x="94" y="94" width="6" height="6" fill="#8B5CF6" />
                            </svg>
                        </h1>
                    </div>

                    {/* Engaging Subheadline with Slanted Graphic & Bounding Box */}
                    <div className="flex flex-wrap items-baseline gap-3 sm:gap-4 mt-2 relative">
                        <span className="text-2xl sm:text-4xl font-bold text-[#2D2338]">
                            NEED A
                        </span>
                        <span className="text-3xl sm:text-5xl font-black italic text-[#FF5376] transform -skew-x-6 bg-[#FF5376]/10 px-3 py-1 rounded-xl border border-[#FF5376]/20">
                            GRAPHIC
                        </span>
                        <div className="relative inline-block border-2 border-[#2D2338] px-3 sm:px-4 py-1 sm:py-2 bg-white shadow-sm">
                            {/* 8 Bounding Box Handles */}
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute -top-1 -left-1" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute -top-1 left-1/2 -translate-x-1/2" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute -top-1 -right-1" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute top-1/2 -translate-y-1/2 -left-1" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute top-1/2 -translate-y-1/2 -right-1" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute -bottom-1 -left-1" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute -bottom-1 left-1/2 -translate-x-1/2" />
                            <span className="w-2 h-2 bg-[#2D2338] border border-white absolute -bottom-1 -right-1" />

                            <span className="text-2xl sm:text-4xl font-black text-[#8B5CF6] tracking-wider uppercase">
                                DESIGNER?
                            </span>
                        </div>

                        {/* Decorative Bezier Curve floating nearby */}
                        <svg className="absolute -right-12 top-0 w-24 h-24 text-[#8B5CF6] opacity-40 hidden lg:block pointer-events-none" viewBox="0 0 100 100" fill="none">
                            <path d="M 10 80 Q 50 10 90 80" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                            <circle cx="10" cy="80" r="3" fill="currentColor" />
                            <circle cx="90" cy="80" r="3" fill="currentColor" />
                            <circle cx="50" cy="30" r="3" fill="#FF5376" />
                        </svg>
                    </div>

                    {/* Bio */}
                    <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed font-medium">
                        I transform complex ideas into <span className="text-[#2D2338] font-bold border-b-2 border-[#FFDE59]">high-impact visual designs</span>, brand identity systems, and pixel-perfect digital experiences. Precision meets creativity in every vector.
                    </p>

                    {/* PROFESSIONAL LOGOS (Crisp SVGs) */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">Expert In:</span>

                        {/* Adobe Illustrator */}
                        <div className="group flex items-center space-x-2 px-3 py-2 bg-[#330000] border border-[#FF9A00]/30 rounded-lg hover:border-[#FF9A00] hover:scale-105 transition-all cursor-default shadow-md">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="24" height="24" rx="5" fill="#FF9A00" />
                                <path d="M14.5 17H16.5V12.5H14.5V17ZM12 17H14V7H12V17ZM7.5 17H9.5V12.5H7.5V17ZM9.5 12.5H12V7H9.5V12.5Z" fill="#330000" />
                                <path d="M7 18H17V19H7V18Z" fill="#330000" />
                            </svg>
                            <span className="text-white font-bold text-xs">Illustrator</span>
                        </div>

                        {/* Adobe Photoshop */}
                        <div className="group flex items-center space-x-2 px-3 py-2 bg-[#001E36] border border-[#31A8FF]/30 rounded-lg hover:border-[#31A8FF] hover:scale-105 transition-all cursor-default shadow-md">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="24" height="24" rx="5" fill="#31A8FF" />
                                <path d="M7 7H10.5C13.5 7 15 8.5 15 11C15 13.5 13.5 15 10.5 15H9V18H7V7ZM9 13H10.5C12 13 12.5 12 12.5 11C12.5 10 12 9 10.5 9H9V13Z" fill="#001E36" />
                                <path d="M16 7H18V18H16V7Z" fill="#001E36" />
                            </svg>
                            <span className="text-white font-bold text-xs">Photoshop</span>
                        </div>

                        {/* Figma */}
                        <div className="group flex items-center space-x-2 px-3 py-2 bg-[#2C2C2C] border border-purple-500/30 rounded-lg hover:border-purple-500 hover:scale-105 transition-all cursor-default shadow-md">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8 24C10.2091 24 12 22.2091 12 20V16H8C5.79086 16 4 17.7909 4 20C4 22.2091 5.79086 24 8 24Z" fill="#0ACF83" />
                                <path d="M4 12C4 9.79086 5.79086 8 8 8H12V16H8C5.79086 16 4 14.2091 4 12Z" fill="#A259FF" />
                                <path d="M4 4C4 1.79086 5.79086 0 8 0H12V8H8C5.79086 8 4 6.20914 4 4Z" fill="#F24E1E" />
                                <path d="M12 0H16C18.2091 0 20 1.79086 20 4C20 6.20914 18.2091 8 16 8H12V0Z" fill="#FF7262" />
                                <path d="M20 12C20 14.2091 18.2091 16 16 16C13.7909 16 12 14.2091 12 12C12 9.79086 13.7909 8 16 8C18.2091 8 20 9.79086 20 12Z" fill="#1ABCFE" />
                            </svg>
                            <span className="text-white font-bold text-xs">Figma</span>
                        </div>

                        {/* PNG Transparency Badge */}
                        <div className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm">
                            <div className="w-5 h-5 rounded border border-gray-400 bg-[linear-gradient(45deg,#ccc_25%,transparent_25%),linear-gradient(-45deg,#ccc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ccc_75%),linear-gradient(-45deg,transparent_75%,#ccc_75%)] bg-[length:8px_8px] bg-[position:0_0,0_4px,4px_-4px,-4px_0px]" />
                            <span className="text-[11px] font-bold text-gray-600">PNG Ready</span>
                        </div>
                    </div>

                    {/* Contact & CTA */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
                        <a
                            href="mailto:renikuntaakhil1996@gmail.com"
                            className="group relative px-8 py-4 bg-[#2D2338] text-white rounded-full font-bold text-sm sm:text-base shadow-lg shadow-[#2D2338]/20 hover:shadow-xl hover:shadow-[#8B5CF6]/40 hover:bg-[#8B5CF6] transition-all duration-300 flex items-center space-x-2 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center space-x-2">
                                <span>Let&apos;s Work Together</span>
                                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                            </span>
                        </a>

                        <a
                            href="tel:+918099099806"
                            className="flex items-center space-x-2 px-6 py-4 bg-white border-2 border-[#2D2338] rounded-full hover:border-[#FF5376] hover:text-[#FF5376] hover:shadow-md transition-all text-sm font-bold text-[#2D2338]"
                        >
                            <span className="text-lg">📞</span>
                            <span>+91 8099099806</span>
                        </a>
                    </div>

                    {/* Bottom Toolbar Decoration */}
                    <div className="flex items-center justify-between pt-6 border-t border-[#2D2338]/10 mt-4">
                        <div className="flex items-center space-x-3 bg-white/80 backdrop-blur-sm border border-[#2D2338]/10 px-4 py-2.5 rounded-full shadow-sm">
                            <span className="text-base text-[#2D2338] cursor-pointer hover:text-[#8B5CF6] hover:scale-110 transition-all" title="Selection Tool (V)">↖</span>
                            <span className="text-gray-300">|</span>
                            <span className="text-base text-[#2D2338] cursor-pointer hover:text-[#8B5CF6] hover:scale-110 transition-all" title="Pen Tool (P)">✒</span>
                            <span className="text-gray-300">|</span>
                            <span className="text-base text-[#2D2338] cursor-pointer hover:text-[#8B5CF6] hover:scale-110 transition-all" title="Eyedropper (I)">💧</span>
                            <span className="text-gray-300">|</span>
                            <span className="text-base text-[#2D2338] cursor-pointer hover:text-[#8B5CF6] hover:scale-110 transition-all" title="Artboard (Shift+O)">🖼</span>
                        </div>

                        <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 border border-[#2D2338] relative flex items-center justify-center bg-white/50 hidden sm:flex rounded-sm">
                                <div className="w-7 h-7 rounded-full border border-[#2D2338]" />
                                <span className="w-1.5 h-1.5 bg-[#2D2338] absolute -top-0.5 -left-0.5" />
                                <span className="w-1.5 h-1.5 bg-[#2D2338] absolute -top-0.5 -right-0.5" />
                                <span className="w-1.5 h-1.5 bg-[#2D2338] absolute -bottom-0.5 -left-0.5" />
                                <span className="w-1.5 h-1.5 bg-[#2D2338] absolute -bottom-0.5 -right-0.5" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= RIGHT COLUMN: ARTBOARD & IMAGE ================= */}
                <div className="lg:col-span-5 flex justify-center items-center relative mt-8 lg:mt-0">
                    <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg aspect-[4/5]">

                        {/* Floating CMYK Overlapping Circles Background */}
                        <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-[#FFDE59] mix-blend-multiply opacity-80 animate-pulse" style={{ animationDuration: '4s' }} />
                        <div className="absolute top-20 -right-10 w-40 h-40 rounded-full bg-[#54A0FF] mix-blend-multiply opacity-80 animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
                        <div className="absolute -bottom-10 left-20 w-40 h-40 rounded-full bg-[#FF5376] mix-blend-multiply opacity-80 animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />

                        {/* Yellow Offset Backdrop Box (Brutalist Touch) */}
                        <div className="absolute inset-0 bg-[#FFDE59] translate-x-4 translate-y-4 sm:translate-x-6 sm:translate-y-6 border-2 border-[#2D2338]/30 rounded-sm" />

                        {/* Artboard Container (Looks like Adobe Window) */}
                        <div className="relative w-full h-full bg-[#F0F0F0] border-2 border-[#2D2338] shadow-2xl overflow-hidden rounded-sm z-10">
                            {/* Window Header */}
                            <div className="h-9 bg-[#E0E0E0] border-b border-[#2D2338]/20 flex items-center px-4 space-x-2">
                                <div className="w-3 h-3 rounded-full bg-[#FF5F57] border border-[#E0443E]/30" />
                                <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/30" />
                                <div className="w-3 h-3 rounded-full bg-[#28CA41] border border-[#1AAB29]/30" />
                                <span className="ml-4 text-[11px] font-mono text-gray-500 truncate">akhil_portrait.png @ 100% (RGB/8) *</span>
                            </div>

                            {/* Image Area with Transparency Grid */}
                            <div className="relative w-full h-[calc(100%-36px)] bg-[#E0E0E0] flex items-center justify-center overflow-hidden">
                                {/* Checkerboard Background */}
                                <div className="absolute inset-0 opacity-40"
                                    style={{
                                        backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
                                        backgroundSize: '16px 16px',
                                        backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px'
                                    }}
                                />

                                {/* The Actual Image */}
                                <div className="relative z-10 w-full h-full shadow-xl">
                                    <Image
                                        src="/akhil.png"
                                        alt="Akhil Renikunta - Graphic Designer"
                                        fill
                                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                        priority
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                    />
                                </div>

                                {/* Selection Marquee (Dotted Blue Line) around image */}
                                <div className="absolute z-20 inset-2 border border-dashed border-[#31A8FF] pointer-events-none">
                                    <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-[#31A8FF]" />
                                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-[#31A8FF]" />
                                    <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-[#31A8FF]" />
                                    <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-[#31A8FF]" />
                                </div>
                            </div>
                        </div>

                        {/* Floating Starburst Badge */}
                        <div className="absolute -top-8 -right-8 z-30 w-28 h-28 sm:w-36 sm:h-36 drop-shadow-xl transform rotate-12 hover:rotate-45 transition-transform duration-500" style={{ animation: 'float 6s ease-in-out infinite' }}>
                            <svg viewBox="0 0 100 100" fill="#8B5CF6" className="w-full h-full">
                                <polygon points="50,0 62,35 98,20 75,50 98,80 62,65 50,100 38,65 2,80 25,50 2,20 38,35" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-white font-black text-xs sm:text-sm text-center leading-tight px-2 drop-shadow-md">
                                OPEN TO<br />WORK
                            </div>
                        </div>

                        {/* Floating Info Badge */}
                        <div className="absolute -bottom-6 -left-6 z-30 bg-white border border-[#2D2338] px-4 py-3 rounded-xl shadow-xl flex items-center space-x-3" style={{ animation: 'float 7s ease-in-out infinite reverse' }}>
                            <div className="w-10 h-10 rounded-full bg-[#8B5CF6]/10 flex items-center justify-center text-[#8B5CF6] font-black text-lg border border-[#8B5CF6]/20">
                                A
                            </div>
                            <div>
                                <p className="text-sm font-bold text-[#2D2338]">Akhil Renikunta</p>
                                <p className="text-[11px] text-gray-500 font-mono">Lead Visual Designer</p>
                            </div>
                        </div>

                        {/* Decorative Pen Tool Curve */}
                        <svg className="absolute -bottom-12 -right-12 w-32 h-32 text-[#FF5376] opacity-80" viewBox="0 0 100 100" fill="none">
                            <path d="M10 90 Q 50 10 90 90" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                            <circle cx="10" cy="90" r="4" fill="currentColor" />
                            <circle cx="90" cy="90" r="4" fill="currentColor" />
                            <circle cx="50" cy="50" r="4" fill="#8B5CF6" />
                        </svg>

                    </div>
                </div>
            </div>

            {/* Global Float Animation Style */}
            <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-15px) rotate(12deg); }
        }
      `}</style>
        </section>
    );
}