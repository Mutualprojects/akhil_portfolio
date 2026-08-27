"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const Dribbble = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
    <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72" />
  </svg>
);

const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  return (
    <footer id="contact" className="relative w-full bg-[#1F3A4B] text-white pt-20 pb-10 overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#8B5CF6]/10 rounded-full blur-[150px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#C2F84F]/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col space-y-6">
            <Link href="/" className="inline-flex items-center space-x-3 group w-max">
              <div className="w-12 h-12 rounded-full border-2 border-white/20 bg-white/5 flex flex-col items-center justify-center font-black tracking-tight leading-none text-white shadow-xs group-hover:bg-white group-hover:text-[#2D2338] transition-all relative overflow-hidden">
                <span className="text-[13px] font-black z-10">AR</span>
                <span className="text-[10px] font-bold text-[#FF5376] z-10 group-hover:text-[#FF5376]">DESIGN</span>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg text-white tracking-wider uppercase leading-tight">
                  AKHIL R.
                </span>
                <span className="text-xs font-medium text-gray-400 tracking-widest uppercase">
                  Graphic Designer
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Crafting visually stunning, high-converting digital and print assets that elevate brand identities globally. Let&apos;s create something extraordinary together.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-bold text-lg text-white mb-2">Quick Links</h4>
            <nav className="flex flex-col space-y-3 text-sm text-gray-400 font-medium">
              <Link href="#home" className="hover:text-[#8B5CF6] transition-colors w-max">Home</Link>
              <Link href="#about" className="hover:text-[#8B5CF6] transition-colors w-max">About Me</Link>
              <Link href="#experience" className="hover:text-[#8B5CF6] transition-colors w-max">Experience</Link>
              <Link href="#how-i-work" className="hover:text-[#8B5CF6] transition-colors w-max">How I Work</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-bold text-lg text-white mb-2">Get in Touch</h4>
            <div className="flex flex-col space-y-4 text-sm text-gray-400 font-medium">
              <a href="mailto:renikuntaakhil1996@gmail.com" className="flex items-center space-x-3 hover:text-[#FF5376] transition-colors">
                <Mail className="w-5 h-5 text-white/50" />
                <span>renikuntaakhil1996@gmail.com</span>
              </a>
              <a href="tel:+918099099806" className="flex items-center space-x-3 hover:text-[#C2F84F] transition-colors">
                <Phone className="w-5 h-5 text-white/50" />
                <span>+91 80990 99806</span>
              </a>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-white/50" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-bold text-lg text-white mb-2">Follow My Work</h4>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-all group">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#EA4C89] hover:border-[#EA4C89] transition-all group">
                <Dribbble className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#E1306C] hover:border-[#E1306C] transition-all group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
          
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} Akhil Renikunta. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
