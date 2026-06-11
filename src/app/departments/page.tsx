"use client";

import React, { useState } from "react";
import { Building2, Users, Microchip, Flame, Microscope, Layers } from "lucide-react";

export default function DepartmentsPage() {
  const [activeDept, setActiveDept] = useState("cse");

  const departmentsData = {
    cse: {
      name: "Computer Science & Engineering",
      faculty: 34,
      btechIntake: 220,
      labs: [
        { name: "Artificial Intelligence Lab", desc: "Equipped with high-performance NVIDIA GPU workstations for deep learning models." },
        { name: "Computer Networks & Security Lab", desc: "Focuses on cryptographic studies, software-defined networking, and firewall configurations." },
        { name: "Software Engineering Lab", desc: "Dedicated to project management simulations, UI/UX studies, and web architecture tools." },
      ],
      research: ["Machine Learning & Deep Learning", "Network Security & Cyber Defense", "Big Data Analytics & Cloud Systems", "Internet of Things (IoT)"],
    },
    ece: {
      name: "Electronics & Communication Engineering",
      faculty: 28,
      btechIntake: 180,
      labs: [
        { name: "VLSI Design & CAD Lab", desc: "Equipped with Cadence, Synopsys, and Xilinx design suites for microelectronics." },
        { name: "Digital Signal Processing Lab", desc: "Focuses on image compression algorithms, audio processing, and filter implementations." },
        { name: "Advanced Communication Systems Lab", desc: "Equipped with high-frequency vector network analyzers and antenna testing ranges." },
      ],
      research: ["VLSI & Solid State Devices", "Antennas & RF Communications", "Wireless Sensor Networks", "Optical Communications"],
    },
    ee: {
      name: "Electrical Engineering",
      faculty: 26,
      btechIntake: 120,
      labs: [
        { name: "Electrical Machines Laboratory", desc: "Houses AC/DC motor-generator setups, transformers, and industrial load tests." },
        { name: "Power Systems Simulation Lab", desc: "Includes MATLAB, ETAP, and PSCAD licenses for grid system analysis." },
        { name: "Control Systems & Robotics Lab", desc: "Focuses on servomechanisms, rotary inverted pendulums, and PLCs." },
      ],
      research: ["Smart Grids & Power Quality", "Renewable Energy Integration", "Electric Vehicles (EV) Systems", "Advanced Control Systems"],
    },
    me: {
      name: "Mechanical Engineering",
      faculty: 32,
      btechIntake: 120,
      labs: [
        { name: "Fluid Mechanics & Machines Lab", desc: "Equipped with Pelton wheel, Kaplan turbine, and wind tunnel setups." },
        { name: "CNC & Machining Center", desc: "Dedicated to rapid prototyping, lathe, milling, and precision shaping tools." },
        { name: "IC Engines Laboratory", desc: "Focuses on bio-fuel tests, engine emissions analysis, and thermal modeling." },
      ],
      research: ["Robotics & Automation", "Bio-fuels & Alternate Energy", "Advanced Materials Processing", "Thermal Power Systems"],
    },
    ce: {
      name: "Civil Engineering",
      faculty: 25,
      btechIntake: 120,
      labs: [
        { name: "Geotechnical Engineering Lab", desc: "Focuses on soil shear strength, compaction testing, and permeameters." },
        { name: "Structural Testing Lab", desc: "Equipped with universal testing machines (UTM) and concrete casting setups." },
        { name: "Environmental Engineering Lab", desc: "Includes water quality testing kits and spectrophotometers." },
      ],
      research: ["Sustainable Concrete Materials", "Earthquake Engineering", "Hydrology & Water Management", "GIS & Remote Sensing Applications"],
    },
    biotech: {
      name: "Biotechnology",
      faculty: 18,
      btechIntake: 60,
      labs: [
        { name: "Microbiology & Cell Biology Lab", desc: "Equipped with biosafety cabinets, incubators, and autoclaves." },
        { name: "Bioinformatics Laboratory", desc: "Dedicated to gene sequencing, molecular docking simulations, and database checks." },
        { name: "Bioreactor & Scale-up Lab", desc: "Focuses on industrial enzyme productions and microbial growth models." },
      ],
      research: ["Cancer Therapeutics", "Drug Delivery Systems", "Environmental Remediation", "Genomics & Proteomics Studies"],
    },
  };

  const currentDept = departmentsData[activeDept as keyof typeof departmentsData];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <Building2 className="h-4 w-4" /> Academic Departments
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Departments Explorer
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Navigate through our technical divisions to inspect state-of-the-art laboratory specifications, faculty numbers, and advanced research areas.
          </p>
        </div>

        {/* Dynamic Selector layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
            {[
              { id: "cse", label: "Computer Science (CSE)", icon: <Microchip className="h-4 w-4" /> },
              { id: "ece", label: "Electronics & Comm (ECE)", icon: <Users className="h-4 w-4" /> },
              { id: "ee", label: "Electrical Eng (EE)", icon: <Building2 className="h-4 w-4" /> },
              { id: "me", label: "Mechanical Eng (ME)", icon: <Flame className="h-4 w-4" /> },
              { id: "ce", label: "Civil Engineering (CE)", icon: <Layers className="h-4 w-4" /> },
              { id: "biotech", label: "Biotechnology (BT)", icon: <Microscope className="h-4 w-4" /> },
            ].map((dept) => (
              <button
                key={dept.id}
                onClick={() => setActiveDept(dept.id)}
                className={`w-full text-left flex items-center gap-3 px-5 py-4 rounded-xl border text-sm font-bold transition-all shrink-0 cursor-pointer ${
                  activeDept === dept.id
                    ? "bg-primary border-primary text-white dark:bg-secondary dark:text-background dark:border-secondary shadow-md"
                    : "bg-card text-muted-foreground border-border hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                {dept.icon}
                <span className="whitespace-nowrap">{dept.label}</span>
              </button>
            ))}
          </div>

          {/* Department Details Area */}
          <div className="lg:col-span-8 bg-card border border-border rounded-3xl p-6 md:p-10 space-y-8 shadow-sm">
            
            {/* Header Info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-border pb-6 gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentDept.name}
                </h2>
                <span className="text-xs font-semibold text-muted-foreground mt-1 block">MNNIT Academic Faculty</span>
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <span className="block font-black text-2xl text-primary dark:text-secondary">{currentDept.faculty}</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Professors</span>
                </div>
                <div className="w-px h-8 bg-border" />
                <div className="text-center">
                  <span className="block font-black text-2xl text-primary dark:text-secondary">{currentDept.btechIntake}</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400">B.Tech Intake</span>
                </div>
              </div>
            </div>

            {/* Labs & Infrastructure */}
            <div className="space-y-4">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                Key Laboratories & Facilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentDept.labs.map((lab, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-900/40 border border-border rounded-2xl space-y-1.5">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{lab.name}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{lab.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Thrust Areas */}
            <div className="space-y-4 pt-2">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                Research Thrust Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentDept.research.map((area, idx) => (
                  <span 
                    key={idx} 
                    className="text-xs bg-slate-100 hover:bg-primary/5 dark:bg-slate-900 border border-border hover:border-primary/40 text-slate-700 dark:text-slate-300 px-3.5 py-2 rounded-xl transition-all font-semibold"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
