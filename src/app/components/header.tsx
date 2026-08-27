"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-[#FAF7F2] py-4 px-6 sm:px-10 lg:px-16 flex items-center justify-between relative z-50 border-b border-[#2D2338]/10">
      {/* Brand / Logo */}
      <div className="flex items-center space-x-3">
        <Link
          href="/"
          className="relative group flex items-center space-x-2"
        >
          {/* AR Designer Logo Badge */}
          <div className="w-11 h-11 rounded-full border-2 border-[#2D2338] bg-white flex flex-col items-center justify-center font-black tracking-tight leading-none text-[#2D2338] shadow-xs group-hover:scale-105 transition-transform relative">
            <span className="text-[12px] font-black text-[#8B5CF6]">AR</span>
            <span className="text-[9px] font-bold text-[#FF5376]">DESIGN</span>
            {/* Vector handle dots */}
            <span className="w-1.5 h-1.5 bg-[#8B5CF6] absolute -top-0.5 -left-0.5 rounded-full" />
            <span className="w-1.5 h-1.5 bg-[#FF5376] absolute -bottom-0.5 -right-0.5 rounded-full" />
          </div>

          <div className="flex flex-col">
            <span className="font-extrabold text-sm sm:text-base text-[#2D2338] tracking-wider uppercase leading-tight">
              AKHIL RENIKUNTA
            </span>
            <span className="text-[10px] font-bold text-[#8B5CF6] tracking-widest uppercase flex items-center space-x-1">
              <span>GRAPHIC DESIGNER</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FF5376] animate-pulse" />
            </span>
          </div>
        </Link>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center space-x-5 lg:space-x-8 text-sm font-semibold text-[#2D2338]">
        <Link
          href="#home"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          Home
        </Link>
        <Link
          href="#about"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          About
        </Link>
        <Link
          href="#skills"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          Skills
        </Link>
        <Link
          href="#my-work"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          Portfolio
        </Link>
        <Link
          href="#experience"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          Experience
        </Link>
        <Link
          href="#how-i-work"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          Process
        </Link>
        <Link
          href="#contact"
          className="hover:text-[#8B5CF6] transition-colors"
        >
          Contact
        </Link>
      </nav>

      {/* Right Quick Contact Details */}
      <div className="hidden md:flex items-center space-x-4">
        {/* Phone Pill */}
        <a
          href="tel:+918099099806"
          className="hidden lg:flex items-center space-x-2 px-4 py-1.5 text-xs font-bold text-[#2D2338] bg-white border border-[#2D2338]/30 rounded-full hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-all shadow-2xs"
        >
          <span className="text-base">📞</span>
          <span>+91 8099099806</span>
        </a>

        {/* Contact Me Button */}
        <a
          href="mailto:renikuntaakhil1996@gmail.com"
          className="px-5 py-2 text-xs font-extrabold text-white bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-full transition-all shadow-md shadow-purple-200 hover:scale-105 active:scale-95 flex items-center space-x-1.5"
        >
          <span>✉</span>
          <span>Hire Akhil</span>
        </a>
      </div>

      {/* Mobile Hamburger Menu Toggle */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden text-[#2D2338] p-2 focus:outline-none"
        aria-label="Toggle menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#FAF7F2] border-b border-[#2D2338]/20 p-6 flex flex-col space-y-4 shadow-xl md:hidden z-50">
          <nav className="flex flex-col space-y-3 font-semibold text-[#2D2338]">
            <Link
              href="#home"
              className="text-[#8B5CF6] font-bold"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="#about"
              className="hover:text-[#8B5CF6]"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="#skills"
              className="hover:text-[#8B5CF6]"
              onClick={() => setIsMenuOpen(false)}
            >
              Skills
            </Link>
            <Link
              href="#my-work"
              className="hover:text-[#8B5CF6]"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfolio
            </Link>
            <Link
              href="#experience"
              className="hover:text-[#8B5CF6]"
              onClick={() => setIsMenuOpen(false)}
            >
              Experience
            </Link>
            <Link
              href="#how-i-work"
              className="hover:text-[#8B5CF6]"
              onClick={() => setIsMenuOpen(false)}
            >
              Process
            </Link>
            <Link
              href="#contact"
              className="hover:text-[#8B5CF6]"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
          <div className="flex flex-col space-y-3 pt-2 border-t border-gray-200">
            <a
              href="tel:+918099099806"
              className="flex items-center space-x-2 text-sm font-bold text-[#2D2338]"
            >
              <span>📞</span>
              <span>+91 8099099806</span>
            </a>
            <a
              href="mailto:renikuntaakhil1996@gmail.com"
              className="flex items-center space-x-2 text-xs font-bold text-[#8B5CF6] truncate"
            >
              <span>✉</span>
              <span className="truncate">renikuntaakhil1996@gmail.com</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
