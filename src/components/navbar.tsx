"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "./theme-provider";
import { Sun, Moon, Menu, X, Phone, Bell } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Admissions", path: "/admissions" },
    { name: "Academics", path: "/academics" },
    { name: "Departments", path: "/departments" },
    { name: "Hostels", path: "/hostels" },
    { name: "Placements", path: "/placements" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 glass">
      {/* Top Banner (MIT / Stanford style) */}
      <div className="bg-primary text-white text-xs py-1.5 px-4 sm:px-6 md:px-8 flex justify-between items-center font-medium">
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">NIRF 2025: Ranked Among Top Engineering Institutes</span>
          <span className="sm:hidden">NIRF Ranked Top Institute</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/contact" className="hover:text-secondary flex items-center gap-1 transition-colors">
            <Phone className="h-3 w-3" /> Emergency Helpdesk
          </Link>
          <span className="text-white/30">|</span>
          <Link href="/services#notices" className="hover:text-secondary flex items-center gap-1 transition-colors">
            <Bell className="h-3 w-3" /> Notices
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 transition-all duration-300 group-hover:scale-105 shrink-0">
              <Image
                src="/logo.png"
                alt="MNNIT Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-none tracking-tight text-primary dark:text-foreground">
                MNNIT
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground mt-0.5">
                Allahabad
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-primary dark:text-secondary bg-primary/5 dark:bg-secondary/5 font-bold shadow-sm"
                      : "text-muted-foreground hover:text-primary dark:hover:text-secondary hover:bg-muted"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Section Actions */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-border/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Quick Portal CTA */}
            <Link
              href="/services"
              className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover dark:bg-secondary dark:hover:bg-secondary-hover text-white dark:text-background font-semibold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
            >
              Student Portal
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border/50 hover:bg-muted text-muted-foreground transition-all cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-border/50 hover:bg-muted text-muted-foreground transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-border/40 bg-card/95 backdrop-blur-md">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? "text-primary dark:text-secondary bg-primary/5 dark:bg-secondary/5 font-bold"
                      : "text-muted-foreground hover:text-primary dark:hover:text-secondary hover:bg-muted"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-border/40 mt-4 px-4">
              <Link
                href="/services"
                onClick={() => setIsOpen(false)}
                className="w-full flex justify-center py-3 rounded-xl bg-primary hover:bg-primary-hover dark:bg-secondary dark:hover:bg-secondary-hover text-white dark:text-background font-semibold text-center text-sm shadow-md"
              >
                Student Portal (ERP)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
