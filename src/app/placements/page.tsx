"use client";

import React, { useState } from "react";
import { TrendingUp, Award, Briefcase, FileText } from "lucide-react";

export default function PlacementsPage() {
  const [activeBranch, setActiveBranch] = useState("cse");

  const branchStats = {
    cse: { average: "₹26.4 LPA", highest: "₹1.35 Crore", placedPercent: "98.5%", recruiters: "Google, Microsoft, Amazon, Uber, Adobe" },
    ece: { average: "₹18.2 LPA", highest: "₹64.0 LPA", placedPercent: "95.2%", recruiters: "Qualcomm, Intel, Samsung R&D, Texas Instruments" },
    ee: { average: "₹14.1 LPA", highest: "₹45.0 LPA", placedPercent: "91.0%", recruiters: "L&T, PowerGrid, NTPC, Schneider Electric" },
    me: { average: "₹11.8 LPA", highest: "₹32.0 LPA", placedPercent: "89.5%", recruiters: "Tata Motors, Maruti Suzuki, IOCL, BPCL" },
    ce: { average: "₹9.5 LPA", highest: "₹24.0 LPA", placedPercent: "85.0%", recruiters: "L&T, Tata Projects, AFCONS, NHAI" },
    biotech: { average: "₹8.9 LPA", highest: "₹18.0 LPA", placedPercent: "80.4%", recruiters: "Biocon, Dr. Reddy's, Serum Institute, IQVIA" },
  };

  const currentBranch = branchStats[activeBranch as keyof typeof branchStats];

  const yearlyStats = [
    { year: "2025-26", highest: "₹1.35 Cr", avgBtech: "₹17.9 LPA", offers: "850+" },
    { year: "2024-25", highest: "₹1.18 Cr", avgBtech: "₹16.5 LPA", offers: "820+" },
    { year: "2023-24", highest: "₹1.35 Cr", avgBtech: "₹15.8 LPA", offers: "780+" },
    { year: "2022-23", highest: "₹1.18 Cr", avgBtech: "₹14.2 LPA", offers: "710+" },
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <Briefcase className="h-4 w-4" /> Placements & Careers
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Placements & Recruitment Hub
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            MNNIT Allahabad maintains an outstanding placement track record. Our graduates are highly coveted by top-tier tech giants, core engineering firms, and finance agencies.
          </p>
        </div>

        {/* Dynamic Branch Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Sidebar Tabs */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
            {[
              { id: "cse", label: "Computer Science (CSE)" },
              { id: "ece", label: "Electronics & Comm (ECE)" },
              { id: "ee", label: "Electrical Eng (EE)" },
              { id: "me", label: "Mechanical Eng (ME)" },
              { id: "ce", label: "Civil Engineering (CE)" },
              { id: "biotech", label: "Biotechnology (BT)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveBranch(tab.id)}
                className={`w-full text-left px-5 py-4 rounded-xl border text-sm font-bold transition-all shrink-0 cursor-pointer ${
                  activeBranch === tab.id
                    ? "bg-primary border-primary text-white dark:bg-secondary dark:text-background dark:border-secondary shadow-md"
                    : "bg-card text-muted-foreground border-border hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Metrics Panel */}
          <div className="lg:col-span-8 bg-card border border-border rounded-3xl p-6 md:p-10 space-y-8 shadow-sm">
            <div className="border-b border-border pb-6">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Branch-wise Statistics (2025-26)
              </h2>
              <span className="text-xs font-semibold text-muted-foreground mt-1 block">Live corporate cell dashboard</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-900/45 border border-border rounded-2xl">
                <span className="text-xs font-bold text-slate-400 block">Average Package</span>
                <span className="text-2xl font-black text-primary dark:text-secondary mt-1 block">{currentBranch.average}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-900/45 border border-border rounded-2xl">
                <span className="text-xs font-bold text-slate-400 block">Highest Package</span>
                <span className="text-2xl font-black text-primary dark:text-secondary mt-1 block">{currentBranch.highest}</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-900/45 border border-border rounded-2xl">
                <span className="text-xs font-bold text-slate-400 block">Placement Rate</span>
                <span className="text-2xl font-black text-emerald-500 mt-1 block">{currentBranch.placedPercent}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-xs">Primary Recruiters</h4>
              <p className="text-sm text-muted-foreground font-semibold bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-border">
                {currentBranch.recruiters}
              </p>
            </div>
          </div>

        </div>

        {/* Yearly Progress Dashboard Table */}
        <div className="space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <TrendingUp className="h-7 w-7 text-primary dark:text-secondary" /> Year-on-Year Placement Growth
          </h2>

          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="py-4 px-6">Academic Year</th>
                  <th className="py-4 px-6">Highest Package (Domestic)</th>
                  <th className="py-4 px-6">B.Tech Average Package</th>
                  <th className="py-4 px-6">Total Offers Made</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {yearlyStats.map((stat, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{stat.year}</td>
                    <td className="py-4 px-6 font-semibold text-primary dark:text-secondary">{stat.highest}</td>
                    <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white">{stat.avgBtech}</td>
                    <td className="py-4 px-6 text-muted-foreground font-medium">{stat.offers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Placement Rules & Guidelines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-border p-6 md:p-8 rounded-3xl space-y-4 shadow-sm">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2 border-b border-border pb-4">
              <FileText className="h-5 w-5 text-primary dark:text-secondary" /> Registration Guidelines
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <p>1. Only final year students with no active backlogs are eligible to register in the placement portal.</p>
              <p>2. Students who secure a job offer with a package below ₹8 LPA are permitted to sit for a {"\""}Dream Offer{"\""} (above ₹15 LPA).</p>
              <p>3. Once a student accepts a job offer exceeding ₹15 LPA, they are debarred from sitting in further campus drives to allow other candidates opportunities.</p>
            </div>
          </div>

          <div className="bg-card border border-border p-6 md:p-8 rounded-3xl space-y-4 shadow-sm">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2 border-b border-border pb-4">
              <Award className="h-5 w-5 text-primary dark:text-secondary" /> Internship Policies
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <p>1. Pre-Final year students can apply for Summer Internships starting from the 5th semester.</p>
              <p>2. MNNIT allows students to convert 8th-semester projects into a full-semester industrial internship, subject to department approvals.</p>
              <p>3. The Career Development Cell facilitates internship selection via written coding rounds, group discussions, and coding panels.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
