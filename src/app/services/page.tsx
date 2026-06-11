"use client";

import React, { useState } from "react";
import { 
  Settings, BookOpenCheck, FileText, Download, 
  User, CheckCircle, AlertCircle
} from "lucide-react";

export default function StudentServicesPage() {
  const [activeSubTab, setActiveSubTab] = useState("dashboard");

  const scholarships = [
    { name: "National Scholarship Portal (NSP) Schemes", provider: "Government of India", eligibility: "Income < ₹2.5 LPA (SC/ST) or merit-based", benefit: "Full tuition coverage + monthly stipends" },
    { name: "UP Postmatric Scholarship Schemes", provider: "Government of Uttar Pradesh", eligibility: "Resident of UP, Category-based", benefit: "Reimbursement of tuition & hostel fees" },
    { name: "OP Jindal Engineering & Management Scholarships (OPJEMS)", provider: "OP Jindal Group", eligibility: "Merit ranking (Top 10 in class)", benefit: "₹1,50,000 one-time merit award" },
  ];

  const downloadForms = [
    { title: "Semester Re-registration Form", format: "PDF", size: "240 KB", category: "academics" },
    { title: "No-Dues Certificate Template (Hostel & Labs)", format: "PDF", size: "120 KB", category: "administration" },
    { title: "Application for Duplicate Grade Card", format: "PDF", size: "180 KB", category: "examinations" },
    { title: "Medical Leave Certificate Submission Form", format: "PDF", size: "150 KB", category: "medical" },
    { title: "Hostel Room Change Approval Request", format: "PDF", size: "210 KB", category: "hostels" },
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <Settings className="h-4 w-4" /> Student Portal
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Administrative & Student Services
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Access digital administrative portals. View mock student profiles, check scholarship criteria, download circulars, and access registration templates.
          </p>
        </div>

        {/* Inner Tabs Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-4">
          {[
            { id: "dashboard", label: "Mock ERP Dashboard", icon: <User className="h-4 w-4" /> },
            { id: "scholarships", label: "Scholarships & Aids", icon: <BookOpenCheck className="h-4 w-4" /> },
            { id: "downloads", label: "Downloads Directory", icon: <FileText className="h-4 w-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                activeSubTab === tab.id
                  ? "bg-primary border-primary text-white dark:bg-secondary dark:text-background dark:border-secondary shadow-md"
                  : "bg-card text-muted-foreground border-border hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content 1: Mock ERP Dashboard */}
        {activeSubTab === "dashboard" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-3">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Student Academic Dashboard (Mock ERP)</h2>
              <p className="text-sm text-muted-foreground">A preview of the responsive portal accessible to registered MNNIT students.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Profile Card left */}
              <div className="lg:col-span-4 bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 bg-primary/10 dark:bg-secondary/10 text-primary dark:text-secondary rounded-full flex items-center justify-center font-black text-xl">
                    AS
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Anoop Srivastava</h3>
                    <span className="text-xs text-muted-foreground font-medium block">Reg. No: 20234102</span>
                    <span className="text-[10px] uppercase font-bold text-primary dark:text-secondary">B.Tech (CSE) • 6th Sem</span>
                  </div>
                </div>

                <div className="divide-y divide-border text-xs space-y-3 pt-4 border-t border-border">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">CPI / SPI</span>
                    <span className="font-bold text-slate-900 dark:text-white">9.12 / 9.40</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Hostel Boarding</span>
                    <span className="font-bold text-slate-900 dark:text-white">SVBH Block-A, Room 302</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Mess Bill Status</span>
                    <span className="text-emerald-500 font-bold flex items-center gap-1">
                      <CheckCircle className="h-3.5 w-3.5" /> No Dues
                    </span>
                  </div>
                </div>
              </div>

              {/* ERP Academic Trackers right */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Attendance Tracker */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider">Attendance Status</h4>
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>CS-302 (Artificial Intelligence)</span>
                        <span className="text-primary dark:text-secondary">88%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-primary dark:bg-secondary h-full" style={{ width: "88%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>CS-304 (Computer Networks)</span>
                        <span className="text-primary dark:text-secondary">79%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-primary dark:bg-secondary h-full" style={{ width: "79%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1 text-red-500">
                        <span>CS-306 (Compiler Design)</span>
                        <span className="font-bold">72%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-red-500 h-full" style={{ width: "72%" }} />
                      </div>
                      <span className="text-[10px] text-red-500 font-semibold mt-1 block flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> Below 75% curfew limit
                      </span>
                    </div>
                  </div>
                </div>

                {/* Exam Grades & Marks */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-wider">Recent Semester Grades</h4>
                  <div className="divide-y divide-border text-xs space-y-3">
                    <div className="flex justify-between items-center py-1">
                      <span>CS-201 (Data Structures)</span>
                      <span className="font-bold bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary px-2.5 py-0.5 rounded">A+</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span>CS-203 (Computer Organization)</span>
                      <span className="font-bold bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary px-2.5 py-0.5 rounded">A</span>
                    </div>
                    <div className="flex justify-between items-center py-1">
                      <span>MA-201 (Discrete Mathematics)</span>
                      <span className="font-bold bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary px-2.5 py-0.5 rounded">B+</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* Tab Content 2: Scholarships */}
        {activeSubTab === "scholarships" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-3">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Available Scholarships & Financial Assistance</h2>
              <p className="text-sm text-muted-foreground">MNNIT student cell facilitates access to national merit and state welfare aids.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scholarships.map((sch, idx) => (
                <div key={idx} className="bg-card border border-border p-6 rounded-2xl flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] font-black text-primary dark:text-secondary uppercase tracking-widest">{sch.provider}</span>
                    <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-2 leading-snug">{sch.name}</h3>
                    <div className="mt-4 space-y-2 text-xs">
                      <p className="text-muted-foreground"><strong className="text-slate-700 dark:text-slate-300">Eligibility:</strong> {sch.eligibility}</p>
                      <p className="text-muted-foreground"><strong className="text-slate-700 dark:text-slate-300">Benefit:</strong> {sch.benefit}</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border">
                    <a 
                      href="#" 
                      className="w-full flex justify-center py-2.5 rounded-xl border border-border hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-xs shadow-sm transition-all cursor-pointer"
                    >
                      Apply via NSP Portal
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content 3: Downloads */}
        {activeSubTab === "downloads" && (
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-3">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Forms & Documents Directory</h2>
              <p className="text-sm text-muted-foreground">Download standard templates, certificates, and application forms directly.</p>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <div className="divide-y divide-border">
                {downloadForms.map((form, idx) => (
                  <div 
                    key={idx} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-5 hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="p-2.5 bg-primary/5 dark:bg-secondary/5 text-primary dark:text-secondary rounded-xl">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{form.title}</h4>
                        <span className="text-[10px] text-muted-foreground uppercase font-semibold mt-1 block">
                          Category: {form.category} • Size: {form.size} ({form.format})
                        </span>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-primary hover:bg-primary-hover dark:bg-secondary dark:hover:bg-secondary-hover text-white dark:text-background font-bold text-xs transition-all shadow-sm shrink-0 self-start sm:self-center cursor-pointer">
                      <Download className="h-3.5 w-3.5" /> Download File
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
