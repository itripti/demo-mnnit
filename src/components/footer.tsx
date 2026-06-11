"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Globe } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "About MNNIT", href: "/about" },
    { name: "Admissions 2026", href: "/admissions" },
    { name: "Academic Programs", href: "/academics" },
    { name: "Departments Explorer", href: "/departments" },
    { name: "Placements Stats", href: "/placements" },
  ];

  const portalLinks = [
    { name: "Student ERP Portal", href: "/services" },
    { name: "Hostels & Mess Portal", href: "/hostels" },
    { name: "Notice Board & Circulars", href: "/services#notices" },
    { name: "Grievance Redressal", href: "/services" },
    { name: "Anti-Ragging Cell", href: "/services" },
  ];

  const socialLinks = [
    { 
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
        </svg>
      ), 
      href: "#", 
      label: "Facebook" 
    },
    { 
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      ), 
      href: "#", 
      label: "Twitter" 
    },
    { 
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ), 
      href: "#", 
      label: "LinkedIn" 
    },
    { 
      icon: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ), 
      href: "#", 
      label: "YouTube" 
    },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-[#070a12] text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-primary p-2.5 rounded-xl text-white shadow-lg">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white leading-none tracking-tight">MNNIT</h3>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-400">Allahabad</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Motilal Nehru National Institute of Technology Allahabad is a premier technical institution committed to academic excellence, innovation, and leadership.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-primary hover:text-white transition-all text-slate-400"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wide uppercase text-sm border-l-4 border-primary pl-3">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-primary dark:hover:text-secondary transition-colors block py-0.5">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portals & Resources */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wide uppercase text-sm border-l-4 border-primary pl-3">
              Portals & Services
            </h3>
            <ul className="space-y-3">
              {portalLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-primary dark:hover:text-secondary transition-colors block py-0.5">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base mb-6 tracking-wide uppercase text-sm border-l-4 border-primary pl-3">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-primary dark:text-secondary shrink-0 mt-0.5" />
                <span>Teliarganj, Prayagraj, Uttar Pradesh - 211004, India</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="h-5 w-5 text-primary dark:text-secondary shrink-0" />
                <span>+91 532 2545341</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-primary dark:text-secondary shrink-0" />
                <span>registrar@mnnit.ac.in</span>
              </li>
            </ul>

            {/* Map Placeholder */}
            <div className="h-28 w-full bg-slate-800 rounded-xl overflow-hidden border border-slate-700 flex items-center justify-center relative group mt-4">
              <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400')" }} />
              <div className="absolute inset-0 bg-slate-900/60" />
              <a 
                href="https://maps.google.com/?q=MNNIT+Allahabad" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative z-10 text-xs font-bold bg-primary hover:bg-primary-hover text-white px-3.5 py-2 rounded-lg shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5" /> View on Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MNNIT Allahabad. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Web Administrator</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
