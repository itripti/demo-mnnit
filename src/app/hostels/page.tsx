"use client";

import React from "react";
import { Home as HomeIcon, ShieldCheck, Coffee, Users, ShieldAlert, Award } from "lucide-react";

export default function HostelsPage() {
  const hostels = [
    { name: "Swami Vivekanand Boys Hostel (SVBH)", type: "Boys Hostel (Mega Block)", capacity: "800 Triple Seaters", desc: "Our largest hostel block primarily housing second-year students. Features state-of-the-art sports facilities and computing halls." },
    { name: "Barrister M.P. Tandon Hostel", type: "Boys Hostel", capacity: "250 Single Seaters", desc: "Reserved exclusively for final-year students to support competitive exam preparation. Extremely quiet and focused academic environment." },
    { name: "Malaviya Hostel Block", type: "Boys Hostel", capacity: "300 Double Seaters", desc: "Home to third-year engineering students. Connected with internal volleyball and badminton courts." },
    { name: "Kamala Nehru Girls Hostel (KNGH)", type: "Girls Hostel", capacity: "400 Double/Triple", desc: "A secure, spacious residential compound for undergraduate girls. Includes an in-house gymnasium, library, and canteen." },
    { name: "Tilak & Patel Hostels", type: "Boys Hostel Blocks", capacity: "350 Double Seaters", desc: "Accommodates first-year freshmen. Undergoes strict anti-ragging security surveillance to ensure student safety." },
    { name: "International Hostel (IH)", type: "Co-Ed Wing", capacity: "120 Single Seaters", desc: "Houses international DASA students, foreign exchange scholars, and senior Ph.D. research candidates. Features air-conditioned suites." },
  ];

  const amenities = [
    { title: "High-Speed Network", icon: <Award className="h-6 w-6 text-primary dark:text-secondary" />, desc: "Gigabit fiber connections and campus-wide WiFi access points in each block." },
    { title: "Recreation & Sports", icon: <Users className="h-6 w-6 text-primary dark:text-secondary" />, desc: "Badminton, table tennis, billiards, and smart TV common rooms." },
    { title: "Healthy Dining", icon: <Coffee className="h-6 w-6 text-primary dark:text-secondary" />, desc: "Dynamic student-run mess committees deciding healthy menus weekly." },
    { title: "Safety & Care", icon: <ShieldCheck className="h-6 w-6 text-primary dark:text-secondary" />, desc: "24/7 guard patrols, CCTV security coverage, and resident medical wards." },
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <HomeIcon className="h-4 w-4" /> Residential Life
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Hostels & Campus Boarding
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            MNNIT Allahabad is a fully residential institute. Our hostels foster team collaboration, cross-cultural learning, and life-long friendships.
          </p>
        </div>

        {/* Hostels Grid */}
        <div className="space-y-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <HomeIcon className="h-7 w-7 text-primary dark:text-secondary" /> Residential Blocks
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostels.map((hostel, idx) => (
              <div 
                key={idx}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-black uppercase text-primary dark:text-secondary tracking-widest">{hostel.type}</span>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-1.5 leading-snug">
                    {hostel.name}
                  </h3>
                  <span className="text-xs text-muted-foreground font-semibold mt-2 block">Capacity: {hostel.capacity}</span>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    {hostel.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities section */}
        <div className="space-y-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Coffee className="h-7 w-7 text-primary dark:text-secondary" /> Hostel Amenities
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((item, idx) => (
              <div key={idx} className="bg-card border border-border p-6 rounded-2xl space-y-4">
                <div className="p-3 bg-primary/5 dark:bg-secondary/5 rounded-xl w-fit">
                  {item.icon}
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rules & Mess details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Rules */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <ShieldAlert className="h-7 w-7 text-primary dark:text-secondary" /> Boarding Advisory & Rules
            </h2>
            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                1. **Curfew Timings**: All undergraduate students must report inside their respective hostels by 10:00 PM. Wardens perform roll calls nightly.
              </p>
              <p>
                2. **Zero-Tolerance Policy**: Possession or consumption of alcoholic beverages, narcotics, and tobacco products inside the campus is strictly prohibited and warrants immediate suspension.
              </p>
              <p>
                3. **Guest Policy**: Parents and guardians are permitted to visit during designated evening hours. Overnight stays inside student rooms are not allowed. Guest rooms can be pre-booked at the central faculty guest house.
              </p>
            </div>
          </div>

          {/* Mess oversight */}
          <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 md:p-8 space-y-4 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2 border-b border-border pb-4">
              <Coffee className="h-5 w-5 text-primary dark:text-secondary" /> Mess Operations
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              MNNIT dining halls are run on a cooperative system. Each hostel has a dedicated student mess committee that monitors raw material quality, audits financial bills, and updates the dining menu weekly.
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Mess bills are adjusted dynamically against the semester advance of ₹18,000 paid at registration. Surplus amounts are refunded/adjusted in subsequent semesters.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
