"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, Sparkles, Bot, GraduationCap, BookOpen, Building2, 
  TrendingUp, Home as HomeIcon, Settings, Search, Calendar, Bell, 
  Award, ShieldAlert, FileSpreadsheet, ChevronRight, Filter, Users, User, 
  Globe2, BookOpenCheck, Flame
} from "lucide-react";

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const openChatbot = () => {
    window.dispatchEvent(new CustomEvent("open-mnnit-chatbot"));
  };

  const quickAccessItems = [
    { name: "Admissions 2026", icon: <GraduationCap className="h-6 w-6" />, desc: "JEE Main, GATE, CCMT, NIMCET procedures & eligibility criteria.", link: "/admissions" },
    { name: "Academic Curricula", icon: <BookOpen className="h-6 w-6" />, desc: "Detailed syllabi, academic schedules, B.Tech/M.Tech curricula.", link: "/academics" },
    { name: "Departments Info", icon: <Building2 className="h-6 w-6" />, desc: "Explore labs, faculty members, and research domains.", link: "/departments" },
    { name: "Placement Dashboard", icon: <TrendingUp className="h-6 w-6" />, desc: "Annual recruitment reports, placement stats & companies.", link: "/placements" },
    { name: "Hostels & Mess", icon: <HomeIcon className="h-6 w-6" />, desc: "Accommodation updates, dining facilities, and seat rent.", link: "/hostels" },
    { name: "Student Services Portal", icon: <Settings className="h-6 w-6" />, desc: "Access mock ERP, download registration forms, check details.", link: "/services" },
  ];

  const placementStats = [
    { label: "Highest CTC (Domestic)", value: "₹1.35 Crore", sub: "Offered by Top Tech Firm", icon: <Award className="h-7 w-7 text-yellow-500" /> },
    { label: "Average CTC (B.Tech)", value: "₹17.9 LPA", sub: "Consistent Growth YoY", icon: <TrendingUp className="h-7 w-7 text-emerald-500" /> },
    { label: "Placement Percentage", value: "92.3%", sub: "Over 850+ Offers Made", icon: <Users className="h-7 w-7 text-indigo-500" /> },
    { label: "Internship Offers", value: "450+", sub: "Premium Tech & Core Firms", icon: <Globe2 className="h-7 w-7 text-cyan-500" /> },
  ];

  const departmentsList = [
    { code: "CSE", name: "Computer Science & Engineering", desc: "Top-tier lab infrastructure focusing on AI, Machine Learning, and Cybersecurity.", link: "/departments#cse" },
    { code: "ECE", name: "Electronics & Communication", desc: "Advanced VLSI design, signal processing, and telecommunication laboratories.", link: "/departments#ece" },
    { code: "EE", name: "Electrical Engineering", desc: "Power systems, control mechanisms, and renewable energy research centers.", link: "/departments#ee" },
    { code: "ME", name: "Mechanical Engineering", desc: "Robotics, fluid mechanics, CAD/CAM designing, and materials science testing.", link: "/departments#me" },
    { code: "CE", name: "Civil Engineering", desc: "Structural analysis, geotechnical testing, and environmental monitoring labs.", link: "/departments#ce" },
    { code: "BT", name: "Biotechnology", desc: "Molecular biology, biochemistry, and advanced fermentation technology facilities.", link: "/departments#biotech" },
  ];

  const servicesList = [
    { title: "ERP Portal", icon: <Settings className="h-5 w-5" />, desc: "Mock student academic dashboard.", link: "/services#erp" },
    { title: "Scholarships Info", icon: <BookOpenCheck className="h-5 w-5" />, desc: "State and national scholarship listings.", link: "/services#scholarships" },
    { title: "Official Notice Board", icon: <Bell className="h-5 w-5" />, desc: "Administrative, academic and hostel circulars.", link: "/services#notices" },
    { title: "Anti-Ragging Cell", icon: <ShieldAlert className="h-5 w-5" />, desc: "24/7 dedicated support cell details.", link: "/services" },
    { title: "Student Grievance Cell", icon: <FileSpreadsheet className="h-5 w-5" />, desc: "Raise queries and resolve complaints.", link: "/services" },
    { title: "Examination Branch", icon: <GraduationCap className="h-5 w-5" />, desc: "Schedules, results, and gradecards.", link: "/services" },
  ];

  const notices = [
    { id: 1, title: "B.Tech End-Semester Examination Schedule (Spring Session)", date: "June 12, 2026", category: "academics", urgent: true },
    { id: 2, title: "Hostel Allotment & Mess Registration Portal Open for 2nd/3rd Year", date: "June 08, 2026", category: "hostels", urgent: false },
    { id: 3, title: "Placement Registration & Pre-Placement Talk Schedules for 2027 Batch", date: "June 05, 2026", category: "placements", urgent: true },
    { id: 4, title: "Application Deadlines: National Merit Scholarship Schemes 2026", date: "May 29, 2026", category: "services", urgent: false },
    { id: 5, title: "Summer Research Internship Program Result Announcement", date: "May 25, 2026", category: "academics", urgent: false },
    { id: 6, title: "Hostel Fee Revision & Safety Rules Advisory for Odd Semesters", date: "May 22, 2026", category: "hostels", urgent: false },
  ];

  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "all" || notice.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const mockQuestions = [
    "What is the hostel fee?",
    "How do I apply for admission?",
    "Show placement statistics.",
    "Give me department information."
  ];

  return (
    <div className="w-full relative">
      
      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden py-16">
        {/* Background Image Overlay with parallax simulation */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
          style={{ 
            backgroundImage: "url('/hero-bg.png')",
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary dark:text-secondary text-xs font-bold tracking-wider uppercase animate-pulse">
              <Sparkles className="h-4 w-4" /> Redefining Technical Excellence
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Motilal Nehru <br className="hidden md:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-hover via-red-400 to-secondary">
                National Institute of Technology
              </span>
            </h1>
            
            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              MNNIT Allahabad is an institution of national importance dedicated to nurturing innovative engineers, scientific thinkers, and technology leaders with academic rigor and AI-driven support.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                href="/admissions" 
                className="px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 flex items-center gap-2 group cursor-pointer"
              >
                Explore Admissions <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button 
                onClick={openChatbot}
                className="px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold border border-white/20 transition-all backdrop-blur-sm flex items-center gap-2 hover:-translate-y-0.5 cursor-pointer"
              >
                <Bot className="h-5 w-5 text-secondary" /> Talk to AI Assistant
              </button>
            </div>
          </div>

          {/* Quick Dashboard Highlight Widget on Right */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-bold text-white uppercase tracking-wider">MNNIT Bulletin</span>
                </div>
                <span className="h-2.5 w-2.5 bg-green-500 rounded-full animate-ping" />
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-800 hover:border-primary/40 transition-colors">
                  <span className="text-xs font-bold text-primary dark:text-secondary">ADMISSIONS 2026</span>
                  <p className="text-sm text-slate-200 font-semibold mt-1">JEE Main Counseling Schedule Declared</p>
                  <span className="text-[10px] text-slate-500 mt-2 block">Counselling registration starts from June 15</span>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-800 hover:border-primary/40 transition-colors">
                  <span className="text-xs font-bold text-cyan-400">RESEARCH & INNOVATION</span>
                  <p className="text-sm text-slate-200 font-semibold mt-1">MNNIT Team wins National AI Hackathon</p>
                  <span className="text-[10px] text-slate-500 mt-2 block">First prize of ₹10 Lakhs awarded by AICTE</span>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-800 hover:border-primary/40 transition-colors">
                  <span className="text-xs font-bold text-emerald-400">PLACEMENTS</span>
                  <p className="text-sm text-slate-200 font-semibold mt-1">92.3% Placements completed for Batch of 2026</p>
                  <span className="text-[10px] text-slate-500 mt-2 block">Highest package of ₹1.35 Cr secured domestic</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AI ASSISTANT SHOWCASE */}
      <section className="py-20 bg-slate-50 dark:bg-[#070b13] transition-colors border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              AI-Powered Student Experience
            </h2>
            <p className="text-lg text-muted-foreground">
              Interact with the next-generation MNNIT Student Assistant. Resolving campus queries has never been this fast.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-primary/5 dark:bg-secondary/5 border border-primary/20 dark:border-secondary/20 p-5 rounded-2xl space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-primary text-white p-2 rounded-xl">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">Smart Campus AI</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Equipped with details regarding curricula, hostel mess schedules, admissions databases, fee catalogs, and placement records.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider">Example Questions</h4>
                <div className="space-y-2">
                  {mockQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        openChatbot();
                        // Delay slightly to allow chatbot window to mount and listen
                        setTimeout(() => {
                          window.dispatchEvent(new CustomEvent("open-mnnit-chatbot"));
                        }, 50);
                      }}
                      className="w-full flex items-center justify-between text-left p-3.5 bg-card hover:bg-slate-100 dark:hover:bg-slate-900 border border-border rounded-xl transition-all shadow-sm group font-medium text-sm text-slate-700 dark:text-slate-300 cursor-pointer"
                    >
                      <span>{q}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Chat Mock Preview */}
            <div className="lg:col-span-7">
              <div className="bg-card border border-border shadow-xl rounded-2xl overflow-hidden flex flex-col h-[420px]">
                {/* Mock Header */}
                <div className="bg-slate-900 dark:bg-slate-950 text-white py-3.5 px-5 flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <Bot className="h-5 w-5 text-secondary" />
                    <div>
                      <span className="font-bold text-sm block">MNNIT Assistant</span>
                      <span className="text-[10px] text-emerald-400 font-semibold">Demo Sandbox Active</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-[10px] font-bold text-slate-300 uppercase tracking-widest">Preview</span>
                </div>

                {/* Mock Chat Content */}
                <div className="flex-1 p-5 space-y-4 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/20 text-sm">
                  <div className="flex items-start gap-3 max-w-[85%]">
                    <div className="p-1.5 rounded-lg bg-primary text-white shrink-0">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="bg-card text-card-foreground border border-border rounded-2xl rounded-tl-none p-3.5 shadow-sm">
                      Hello! How can I help you today? Ask me about placement packages or hostel charges.
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 max-w-[85%] ml-auto flex-row-reverse">
                    <div className="p-1.5 rounded-lg bg-secondary text-white shrink-0">
                      <User className="h-4 w-4" />
                    </div>
                    <div className="bg-secondary/10 text-slate-800 dark:text-slate-200 border border-secondary/25 rounded-2xl rounded-tr-none p-3.5 shadow-sm">
                      Show placement statistics.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 max-w-[85%]">
                    <div className="p-1.5 rounded-lg bg-primary text-white shrink-0">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="bg-card text-card-foreground border border-border rounded-2xl rounded-tl-none p-3.5 shadow-sm">
                      For the latest batch, our domestic package peaked at ₹1.35 CPA, with B.Tech average packages sitting solid at ₹17.9 LPA!
                    </div>
                  </div>
                </div>

                {/* Mock Bottom Input */}
                <div className="border-t border-border p-3.5 bg-card flex gap-2 items-center">
                  <div className="flex-1 bg-muted rounded-xl px-4 py-2 text-xs text-muted-foreground">
                    Try launching the real AI chatbot below.
                  </div>
                  <button 
                    onClick={openChatbot}
                    className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Open Live Chat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: QUICK ACCESS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Academic & Campus Portals
          </h2>
          <p className="text-lg text-muted-foreground">
            Direct gateways to essential information hubs, administrative records, and academic resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickAccessItems.map((item, idx) => (
            <Link 
              key={idx}
              href={item.link}
              className="bg-card hover:bg-slate-50 dark:hover:bg-slate-900 border border-border/80 hover:border-primary/50 rounded-2xl p-6 transition-all duration-300 group shadow-sm hover:shadow-lg hover:-translate-y-1"
            >
              <div className="p-3 bg-primary/5 dark:bg-secondary/5 text-primary dark:text-secondary rounded-xl w-fit group-hover:bg-primary group-hover:text-white dark:group-hover:bg-secondary dark:group-hover:text-background transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-5 group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                {item.name}
              </h3>
              <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">
                {item.desc}
              </p>
              <div className="mt-5 flex items-center text-xs font-bold text-primary dark:text-secondary group-hover:underline">
                Explore Portal <ChevronRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: PLACEMENT HIGHLIGHTS */}
      <section className="py-20 bg-slate-900 dark:bg-[#070b13] text-white transition-all overflow-hidden relative border-y border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(114,16,30,0.15),transparent_45%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-primary dark:text-secondary">Corporate Relations Center</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Placement & Internship Records
              </h2>
            </div>
            <Link 
              href="/placements" 
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold border border-white/20 text-sm transition-all flex items-center gap-2 w-fit cursor-pointer"
            >
              Detailed Placement Report <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Stats Dashboard Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {placementStats.map((stat, idx) => (
              <div key={idx} className="bg-slate-800/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm shadow-md hover:border-slate-700 transition-colors">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-bold text-slate-400">{stat.label}</span>
                  <div className="p-2 bg-slate-800 rounded-xl">
                    {stat.icon}
                  </div>
                </div>
                <div className="mt-6 space-y-1">
                  <span className="text-3xl md:text-4xl font-black text-white">{stat.value}</span>
                  <p className="text-xs text-slate-400 font-medium">{stat.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recruiter Banner */}
          <div className="mt-16 pt-12 border-t border-slate-800/80">
            <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
              Top Corporate Partners & Recruiters
            </p>
            
            {/* Recruiter Marquee */}
            <div className="relative w-full overflow-hidden flex items-center">
              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />
              
              <div className="animate-marquee whitespace-nowrap flex gap-12 text-lg font-extrabold text-slate-500 uppercase tracking-widest">
                <span>Microsoft</span>
                <span>Google</span>
                <span>Amazon</span>
                <span>Goldman Sachs</span>
                <span>Uber</span>
                <span>Adobe</span>
                <span>Samsung R&D</span>
                <span>Flipkart</span>
                <span>Oracle</span>
                <span>TCS Research</span>
                
                {/* Duplicate for seamless loops */}
                <span>Microsoft</span>
                <span>Google</span>
                <span>Amazon</span>
                <span>Goldman Sachs</span>
                <span>Uber</span>
                <span>Adobe</span>
                <span>Samsung R&D</span>
                <span>Flipkart</span>
                <span>Oracle</span>
                <span>TCS Research</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 5: DEPARTMENT EXPLORER */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Academic Departments
          </h2>
          <p className="text-lg text-muted-foreground">
            Home to cutting-edge research facilities, highly qualified professors, and exceptional students.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departmentsList.map((dept, idx) => (
            <div 
              key={idx}
              className="bg-card border border-border/70 hover:border-primary/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative overflow-hidden group"
            >
              <div className="absolute -top-6 -right-6 h-20 w-20 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500" />
              
              <div className="flex justify-between items-start">
                <span className="text-xs font-black bg-primary/10 text-primary dark:text-secondary px-3 py-1 rounded-md tracking-wider">
                  {dept.code}
                </span>
                <Link 
                  href={dept.link} 
                  className="text-muted-foreground hover:text-primary dark:hover:text-secondary text-xs font-semibold flex items-center gap-0.5"
                >
                  Labs & Faculty <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-6">
                {dept.name}
              </h3>
              
              <p className="text-sm text-muted-foreground mt-3.5 leading-relaxed">
                {dept.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: STUDENT SERVICES */}
      <section className="py-20 bg-slate-50 dark:bg-[#070b13] border-y border-border/40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Administrative & Student Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Single-click portals designed to assist students with scholarships, results, examinations, and grievance redressal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service, idx) => (
              <Link
                key={idx}
                href={service.link}
                className="flex items-start gap-4 p-5 bg-card border border-border/80 hover:border-primary/50 hover:bg-slate-100/30 dark:hover:bg-slate-900/30 rounded-2xl transition-all shadow-sm group cursor-pointer"
              >
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-secondary dark:group-hover:text-background transition-all shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 7: LATEST NOTICES */}
      <section id="notices" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Latest Circulars & Notices
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Stay updated with academic timelines, hostel adjustments, placement notices, and administrative guidelines.
            </p>
          </div>

          {/* Search and Category Filters */}
          <div className="flex flex-col sm:flex-row gap-3 items-center shrink-0 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search circulars..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary transition-all"
              />
            </div>
            
            <div className="flex items-center gap-1.5 self-start sm:self-center overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              <Filter className="h-4 w-4 text-muted-foreground shrink-0 hidden sm:inline" />
              {["all", "academics", "hostels", "placements", "services"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs px-3.5 py-2 rounded-lg border font-semibold capitalize shrink-0 transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-primary text-white border-primary dark:bg-secondary dark:text-background dark:border-secondary shadow-sm"
                      : "bg-card text-muted-foreground border-border hover:bg-slate-50 dark:hover:bg-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notices Cards Grid */}
        {filteredNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                className="bg-card border border-border/80 hover:border-primary/40 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
              >
                {notice.urgent && (
                  <div className="absolute top-0 right-0 bg-primary dark:bg-secondary text-white dark:text-background text-[9px] font-black tracking-widest px-3 py-1 rounded-bl-xl uppercase">
                    Urgent
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" /> {notice.date}
                    <span className="h-1.5 w-1.5 bg-slate-300 rounded-full" />
                    <span className="uppercase text-[10px] tracking-wide text-primary dark:text-secondary">{notice.category}</span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mt-4 leading-snug group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                    {notice.title}
                  </h3>
                </div>
                <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-xs font-bold text-primary dark:text-secondary group-hover:underline cursor-pointer">
                  <span>Download Circular PDF</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-card border border-border border-dashed rounded-2xl">
            <Bell className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No notices matched your criteria.</p>
            <button 
              onClick={() => { setSearchTerm(""); setActiveCategory("all"); }}
              className="mt-4 px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* SECTION 8: CAMPUS LIFE */}
      <section className="py-20 bg-slate-50 dark:bg-[#070b13] border-t border-border/40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Life @ MNNIT Campus
            </h2>
            <p className="text-lg text-muted-foreground">
              Cultivating well-rounded leaders through robust cultural events, technical clubs, sports, and athletic excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Clubs */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              <div className="h-48 overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600')" }}
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                <span className="absolute bottom-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                  Clubs
                </span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Avishkar & Culrav</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Join Avishkar (our tech fest robotics/coding teams) or Culrav (our grand cultural and dance club).
                </p>
              </div>
            </div>

            {/* Events */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              <div className="h-48 overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600')" }}
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                <span className="absolute bottom-4 left-4 bg-secondary text-background text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                  Events
                </span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Hackathons & Seminars</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Participate in monthly coding competitions, national guest lectures, and AI engineering hackathons.
                </p>
              </div>
            </div>

            {/* Sports */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              <div className="h-48 overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600')" }}
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                <span className="absolute bottom-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                  Sports
                </span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Athletics & Gymkhana</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Compete in Inter-NIT sports tournaments utilizing our cricket, basketball, tennis, and multi-gym complexes.
                </p>
              </div>
            </div>

            {/* Cultural */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              <div className="h-48 overflow-hidden relative">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600')" }}
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                <span className="absolute bottom-4 left-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                  Cultural
                </span>
              </div>
              <div className="p-5 space-y-2.5">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Music & Literary</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Engage in debates, theatrical enactments, music jams, and poetry reading clubs organized regularly.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 9: PRE-FOOTER INSTITUTIONAL PROMISE */}
      <section className="py-20 relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(184,134,11,0.15),transparent_40%)]" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <GraduationCap className="h-14 w-14 text-secondary mx-auto animate-bounce" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Academic Eminence Since 1961
          </h2>
          <p className="text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed">
            MNNIT Allahabad continues to forge paths of innovation. Join a network of over 40,000+ distinguished alumni driving technological breakthroughs across corporate domains, space exploration, and academic institutes worldwide.
          </p>
          <div className="flex justify-center gap-4 flex-wrap pt-4">
            <Link 
              href="/admissions" 
              className="px-8 py-3.5 bg-secondary hover:bg-secondary-hover text-background font-bold rounded-xl transition-all shadow-xl active:scale-95 cursor-pointer"
            >
              Start Admission Process
            </Link>
            <Link 
              href="/about" 
              className="px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold rounded-xl transition-all backdrop-blur-sm active:scale-95 cursor-pointer"
            >
              Institute Profile
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
