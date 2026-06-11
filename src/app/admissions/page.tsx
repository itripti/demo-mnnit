"use client";

import React, { useState } from "react";
import { GraduationCap, Calendar, DollarSign, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function AdmissionsPage() {
  const [activeTab, setActiveTab] = useState("btech");

  const deadlines = [
    { event: "JoSAA Counseling Registration Starts", date: "June 15, 2026", type: "btech" },
    { event: "CCMT Round 1 Seat Allotment Result", date: "June 20, 2026", type: "mtech" },
    { event: "NIMCET Choice Filling & Locking Window", date: "June 25, 2026", type: "mca" },
    { event: "MNNIT MBA Group Discussion & Interviews", date: "July 02, 2026", type: "mba" },
    { event: "Ph.D. Department Written Tests & Interviews", date: "July 08, 2026", type: "phd" },
  ];

  const feeStructures = {
    btech: [
      { item: "Tuition Fee (Per Semester)", cost: "₹62,500", note: "100% tuition waiver for SC/ST/PH and low-income groups" },
      { item: "One-time Admission Charges", cost: "₹15,000", note: "Paid only during first semester registration" },
      { item: "Hostel Rent & Seat Charges", cost: "₹14,000", note: "Excludes food/mess bills" },
      { item: "Semester Mess Fees (Estimated)", cost: "₹18,000", note: "Dynamic and based on actual cost" },
    ],
    mtech: [
      { item: "Tuition Fee (Per Semester)", cost: "₹35,000", note: "Non-sponsored category" },
      { item: "One-time Admission Charges", cost: "₹15,000", note: "Paid once at admission" },
      { item: "Hostel & Utility Charges", cost: "₹14,000", note: "Per semester" },
      { item: "Semester Mess Fees (Estimated)", cost: "₹18,000", note: "Dynamic basis" },
    ],
    mca: [
      { item: "Tuition Fee (Per Semester)", cost: "₹35,000", note: "Standard NIMCET rate" },
      { item: "One-time Registration Fees", cost: "₹15,000", note: "Paid once" },
      { item: "Hostel Fee", cost: "₹14,000", note: "Per semester" },
      { item: "Semester Mess Fees (Estimated)", cost: "₹18,000", note: "Dynamic" },
    ],
    mba: [
      { item: "Tuition Fee (Per Semester)", cost: "₹45,000", note: "Self-sponsored category has additional charge" },
      { item: "One-time Admission Charges", cost: "₹15,000", note: "Paid once" },
      { item: "Hostel Fee", cost: "₹14,000", note: "Per semester" },
      { item: "Semester Mess Fees (Estimated)", cost: "₹18,000", note: "Dynamic" },
    ],
    phd: [
      { item: "Tuition Fee (Per Semester)", cost: "₹7,500", note: "Highly subsidized to support research" },
      { item: "One-time Registration Fees", cost: "₹15,000", note: "Paid once" },
      { item: "Hostel Fee", cost: "₹14,000", note: "Per semester" },
      { item: "Semester Mess Fees (Estimated)", cost: "₹18,000", note: "Dynamic" },
    ],
  };

  const currentFees = feeStructures[activeTab as keyof typeof feeStructures];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <GraduationCap className="h-4 w-4" /> Admission Portals
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Enroll at MNNIT Allahabad
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Welcome to the entry point of your engineering career. Read below for eligibility requirements, enrollment roadmaps, fee calculators, and timeline dates.
          </p>
        </div>

        {/* Enrollment Roadmap */}
        <div className="space-y-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <ShieldCheck className="h-7 w-7 text-primary dark:text-secondary" /> Step-by-Step Enrollment Guide
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="bg-card border border-border p-6 rounded-2xl relative space-y-4">
              <span className="text-3xl font-black text-primary/10 dark:text-secondary/15 absolute top-4 right-4">01</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Qualify Exam</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Secure valid marks in national entrance exams such as JEE Main (B.Tech), GATE (M.Tech), NIMCET (MCA), or CAT (MBA).
              </p>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl relative space-y-4">
              <span className="text-3xl font-black text-primary/10 dark:text-secondary/15 absolute top-4 right-4">02</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Online Counseling</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Participate in national counseling gateways like JoSAA/CSAB, CCMT, or {"MNNIT's"} direct portals and lock your choices.
              </p>
            </div>

            <div className="bg-card border border-border p-6 rounded-2xl relative space-y-4">
              <span className="text-3xl font-black text-primary/10 dark:text-secondary/15 absolute top-4 right-4">03</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Reporting & Verify</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Report online/offline at MNNIT campus, verify academic documents, submit physical fitness certificates, and deposit semester fees.
              </p>
            </div>
          </div>
        </div>

        {/* Tabbed Fee Calculator & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Fee Tabs & Table */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <DollarSign className="h-7 w-7 text-primary dark:text-secondary" /> Academic Fee Calculator
              </h2>
              <p className="text-sm text-muted-foreground">
                Select your academic degree level to load estimated cost breakdowns.
              </p>
            </div>

            {/* Program selection tabs */}
            <div className="flex flex-wrap gap-2 border-b border-border pb-4">
              {[
                { id: "btech", label: "B.Tech" },
                { id: "mtech", label: "M.Tech" },
                { id: "mca", label: "MCA" },
                { id: "mba", label: "MBA" },
                { id: "phd", label: "Ph.D." },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-primary border-primary text-white dark:bg-secondary dark:text-background dark:border-secondary shadow-md"
                      : "bg-card text-muted-foreground border-border hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Fee Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="py-4 px-6">Expense Item</th>
                    <th className="py-4 px-6">Amount</th>
                    <th className="py-4 px-6 hidden sm:table-cell">Details / Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {currentFees.map((fee, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white">{fee.item}</td>
                      <td className="py-4 px-6 font-bold text-primary dark:text-secondary">{fee.cost}</td>
                      <td className="py-4 px-6 text-muted-foreground hidden sm:table-cell text-xs">{fee.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 bg-slate-50 dark:bg-slate-900 text-xs text-muted-foreground leading-normal border-t border-border">
                * Note: Fee estimates are subject to minor adjustments based on institutional boards guidelines. SC, ST, and physically challenged candidates are exempted from paying tuition fees.
              </div>
            </div>
          </div>

          {/* Admission Deadlines list */}
          <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2 border-b border-border pb-4">
              <Calendar className="h-5 w-5 text-primary dark:text-secondary" /> Upcoming Admission Dates
            </h2>
            
            <div className="space-y-4">
              {deadlines.map((dl, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl border transition-all ${
                    dl.type === activeTab 
                      ? "bg-primary/5 dark:bg-secondary/5 border-primary/40 dark:border-secondary/40 shadow-sm" 
                      : "bg-slate-50/50 dark:bg-slate-900/10 border-border"
                  }`}
                >
                  <span className="text-[9px] font-black uppercase bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded tracking-widest">
                    {dl.type}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-200 mt-2">{dl.event}</h4>
                  <span className="block text-xs font-semibold text-primary dark:text-secondary mt-1">{dl.date}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a 
                href="https://josaa.nic.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full flex justify-center py-3 rounded-xl bg-primary hover:bg-primary-hover dark:bg-secondary dark:hover:bg-secondary-hover text-white dark:text-background font-bold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
              >
                Go to JoSAA Counselling Portal <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        {/* FAQs */}
        <div className="space-y-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <HelpCircle className="h-7 w-7 text-primary dark:text-secondary" /> Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border p-6 rounded-2xl space-y-2.5">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">Can I get a fee waiver?</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Yes. Complete tuition fee waiver is provided to SC/ST/PH students. EWS/General category students with parental income below ₹1 Lakh per annum get 100% waiver, and those between ₹1 Lakh to ₹5 Lakhs per annum get a 2/3rd tuition waiver.
              </p>
            </div>

            <div className="bg-card border border-border p-6 rounded-2xl space-y-2.5">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">Are hostel allocations compulsory?</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                For undergraduate (B.Tech) students, MNNIT Allahabad is a fully residential institute, and hostel boarding is compulsory. For PG and Ph.D. students, hostel rooms are allocated subject to vacancy.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
