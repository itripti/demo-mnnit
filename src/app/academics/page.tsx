"use client";

import React from "react";
import { BookOpen, Calendar, Milestone, ShieldAlert, Award, FileText } from "lucide-react";

export default function AcademicsPage() {
  const programs = [
    { title: "Bachelor of Technology (B.Tech)", duration: "4 Years (8 Semesters)", intake: "approx. 900 Students/yr", desc: "Our flagship undergraduate engineering degree. Core branches include CSE, ECE, EE, ME, Civil, Biotech, Chemical, IT, and Production." },
    { title: "Master of Technology (M.Tech)", duration: "2 Years (4 Semesters)", intake: "approx. 400 Students/yr", desc: "Postgraduate specialization focusing on research theses and industrial design. Available in VLSI, Power Systems, Computer Science, etc." },
    { title: "Master of Computer Applications (MCA)", duration: "2 Years (4 Semesters)", intake: "116 Students/yr", desc: "Intense software engineering curriculum emphasizing databases, algorithms, network protocols, and software project management." },
    { title: "Master of Business Administration (MBA)", duration: "2 Years (4 Semesters)", intake: "93 Students/yr", desc: "Dual specialization in marketing, finance, HR, and operations with special accents on analytical IT management." },
    { title: "Doctor of Philosophy (Ph.D.)", duration: "3-5 Years", intake: "Dynamic", desc: "Offered in all engineering, science, humanities and management fields. Focuses on peer-reviewed publications and national patents." },
  ];

  const calendarEvents = [
    { sem: "Odd Semester", event: "Registration for 3rd, 5th, 7th Semesters", date: "July 20, 2026" },
    { sem: "Odd Semester", event: "Commencement of Classes", date: "July 24, 2026" },
    { sem: "Odd Semester", event: "Mid-Semester Examinations", date: "Sept 14 - Sept 19, 2026" },
    { sem: "Odd Semester", event: "End-Semester Examinations", date: "Nov 23 - Dec 04, 2026" },
    { sem: "Even Semester", event: "Registration & Fee Submission", date: "Jan 04, 2027" },
    { sem: "Even Semester", event: "Classes Commencement", date: "Jan 07, 2027" },
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <BookOpen className="h-4 w-4" /> Academic Excellence
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Academic Programs & Calendars
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            MNNIT Allahabad offers high-quality engineering curricula designed to balance theoretical rigor with practical laboratory experience and global industrial needs.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="space-y-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Milestone className="h-7 w-7 text-primary dark:text-secondary" /> Academic Degrees Offered
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog, idx) => (
              <div 
                key={idx}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white leading-snug">
                    {prog.title}
                  </h3>
                  <div className="mt-3.5 space-y-1 text-xs font-semibold text-primary dark:text-secondary">
                    <div>Duration: {prog.duration}</div>
                    <div>Intake Capacity: {prog.intake}</div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    {prog.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex justify-between items-center text-xs font-bold text-muted-foreground hover:text-primary dark:hover:text-secondary transition-colors cursor-pointer">
                  <span>View Syllabus Structure</span>
                  <FileText className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Calendar & Grading System */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Calendar */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <Calendar className="h-7 w-7 text-primary dark:text-secondary" /> Academic Calendar Highlights
              </h2>
              <p className="text-sm text-muted-foreground">
                Crucial dates for registration, mid-sem exams, end-sem evaluations, and term vacations.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900 border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="py-4 px-6">Term</th>
                    <th className="py-4 px-6">Event Detail</th>
                    <th className="py-4 px-6">Target Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {calendarEvents.map((evt, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                      <td className="py-4 px-6">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded tracking-wide ${
                          evt.sem.includes("Odd") ? "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400" : "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400"
                        }`}>
                          {evt.sem}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-semibold text-slate-900 dark:text-white">{evt.event}</td>
                      <td className="py-4 px-6 font-bold text-primary dark:text-secondary">{evt.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Academic Regulations */}
          <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2 border-b border-border pb-4">
              <ShieldAlert className="h-5 w-5 text-primary dark:text-secondary" /> Academic Regulations
            </h2>
            
            <div className="space-y-4 text-sm leading-relaxed">
              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-yellow-500" /> Relative Grading System
                </h4>
                <p className="text-xs text-muted-foreground">
                  Student performances are assessed on a 10-point scale. Grades (A+, A, B+, B, C+, C, D, F) are allocated relatively based on class averages and standard deviations.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary dark:text-secondary" /> Minimum Attendance Rule
                </h4>
                <p className="text-xs text-muted-foreground">
                  A minimum of 75% attendance in both lectures and practical labs is strictly mandatory. Students failing to meet this threshold will be debarred from End-Semester Exams.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Milestone className="h-4 w-4 text-emerald-500" /> Minimum CPI Requirements
                </h4>
                <p className="text-xs text-muted-foreground">
                  B.Tech students must maintain a Cumulative Performance Index (CPI) of at least 5.0 to be awarded the degree. For PG students, the minimum required CPI is 5.5.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
