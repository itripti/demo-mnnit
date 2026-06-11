"use client";

import React from "react";
import { Info, Target, Compass, Award, Users, MapPin, Building } from "lucide-react";

export default function AboutPage() {
  const leadership = [
    { role: "Director", name: "Prof. RS Verma", desc: "Leads institutional development, academics, and research partnerships.", tenure: "2022 - Present" },
    { role: "Registrar", name: "Dr. Sarvesh K. Tiwari", desc: "Directs administrative, recruitment, and legal compliance teams.", tenure: "2020 - Present" },
    { role: "Dean (Academics)", name: "Prof. LK Mishra", desc: "Oversees syllabus reviews, examinations, and program quality.", tenure: "2024 - Present" },
    { role: "Dean (Placements & Alumni)", name: "Prof. Sameer Singhal", desc: "Manages corporate interactions and alumni relations networks.", tenure: "2023 - Present" },
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Page Title & Breadcrumb */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <Info className="h-4 w-4" /> Institute Profile
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            About MNNIT Allahabad
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Formerly Motilal Nehru Regional Engineering College (MNREC), MNNIT Allahabad has been at the forefront of engineering education and research since 1961.
          </p>
        </div>

        {/* History & Heritage Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Building className="h-6 w-6 text-primary dark:text-secondary" /> Our Legacy & Heritage
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Established in 1961 as a joint enterprise of the Government of India and the Government of Uttar Pradesh, the institute was named after the great national leader Pandit Motilal Nehru. The foundation stone was laid by {"India's"} first Prime Minister, Pandit Jawaharlal Nehru.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              In June 2002, the college was elevated to the status of a Deemed University and renamed Motilal Nehru National Institute of Technology. Under the National Institutes of Technology Act of 2007, MNNIT was designated as an **Institute of National Importance**.
            </p>
          </div>
          <div className="lg:col-span-5 h-[340px] bg-slate-200 dark:bg-slate-800 rounded-3xl overflow-hidden relative border border-border shadow-lg">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800')" }}
            />
            <div className="absolute inset-0 bg-slate-950/20" />
          </div>
        </div>

        {/* Vision, Mission & Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow space-y-5">
            <div className="p-3 bg-primary/5 dark:bg-secondary/5 text-primary dark:text-secondary rounded-xl w-fit">
              <Compass className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To attain international acclaim in scientific and technical education, providing a vibrant academic environment for high-quality research, innovation, and value-based professional development to serve society and industry.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow space-y-5">
            <div className="p-3 bg-primary/5 dark:bg-secondary/5 text-primary dark:text-secondary rounded-xl w-fit">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To produce technically competent, research-oriented, and ethically sound graduates by providing state-of-the-art laboratory infrastructures, promoting multidisciplinary collaborations, and building global partnerships.
            </p>
          </div>
        </div>

        {/* Leadership Directory */}
        <div className="space-y-12">
          <div className="text-center lg:text-left space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center justify-center lg:justify-start gap-2">
              <Users className="h-6 w-6 text-primary dark:text-secondary" /> Institutional Leadership
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl">
              Meet the executive administration steering MNNIT Allahabad towards academic innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((admin, idx) => (
              <div 
                key={idx}
                className="bg-card border border-border/80 hover:border-primary/40 rounded-2xl p-6 transition-all hover:shadow-md group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-black tracking-widest text-primary dark:text-secondary uppercase">{admin.role}</span>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white mt-2 group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                    {admin.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                    {admin.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border text-[10px] font-bold text-muted-foreground">
                  Tenure: {admin.tenure}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Accomplishments & Stats */}
        <div className="bg-primary text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,134,11,0.15),transparent_40%)]" />
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center items-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-4 md:py-0">
              <Award className="h-10 w-10 text-secondary mx-auto mb-4" />
              <span className="text-4xl font-black block">NIRF Rank #49</span>
              <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider mt-2">Engineering (National 2025)</p>
            </div>
            <div className="py-4 md:py-0">
              <Users className="h-10 w-10 text-secondary mx-auto mb-4" />
              <span className="text-4xl font-black block">40,000+</span>
              <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider mt-2">Alumni Network Worldwide</p>
            </div>
            <div className="py-4 md:py-0">
              <MapPin className="h-10 w-10 text-secondary mx-auto mb-4" />
              <span className="text-4xl font-black block">222 Acres</span>
              <p className="text-xs text-slate-300 font-semibold uppercase tracking-wider mt-2">Lush Green Campus in Prayagraj</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
