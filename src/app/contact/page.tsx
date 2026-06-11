"use client";

import React, { useState } from "react";
import { Phone, MapPin, CheckCircle, Clock } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", role: "student", query: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setFormData({ name: "", email: "", role: "student", query: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1200);
  };

  const directory = [
    { title: "Office of the Director", contact: "+91 532 2543000", email: "director@mnnit.ac.in" },
    { title: "Office of the Registrar", contact: "+91 532 2545341", email: "registrar@mnnit.ac.in" },
    { title: "Dean of Academic Affairs", contact: "+91 532 2271110", email: "deanacademic@mnnit.ac.in" },
    { title: "Chief Warden (Hostels)", contact: "+91 532 2271612", email: "chiefwarden@mnnit.ac.in" },
  ];

  return (
    <div className="w-full min-h-screen bg-background text-foreground transition-colors py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-24">
        
        {/* Title Section */}
        <div className="space-y-4 text-center lg:text-left border-b border-border/60 pb-8">
          <span className="text-xs font-bold text-primary dark:text-secondary uppercase tracking-widest flex items-center justify-center lg:justify-start gap-1">
            <Phone className="h-4 w-4" /> Helpdesk Directory
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
            Contact MNNIT Allahabad
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Reach out to our administrative offices, submit student welfare queries, inspect contact numbers, or locate us in Prayagraj.
          </p>
        </div>

        {/* Form & Info layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Query Form left */}
          <div className="lg:col-span-7 bg-card border border-border p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Submit academic/hostel inquiry</h2>
              <p className="text-xs text-muted-foreground mt-1">Our administrative cell typically responds within 2-3 business days.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="contact-role">I am a...</label>
                <select
                  id="contact-role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all"
                >
                  <option value="student">Current Student</option>
                  <option value="prospective">Prospective Student (JEE/GATE applicant)</option>
                  <option value="parent">Parent / Guardian</option>
                  <option value="alumni">Alumnus / Alumna</option>
                  <option value="recruiter">Corporate Recruiter</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300" htmlFor="contact-query">Query Description</label>
                <textarea
                  id="contact-query"
                  required
                  rows={5}
                  value={formData.query}
                  onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                  placeholder="Describe your question regarding fees, hostel allocation, or admission counseling..."
                  className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status !== "idle"}
                className="w-full py-3 bg-primary hover:bg-primary-hover disabled:bg-primary/50 text-white font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {status === "idle" && "Submit Query Form"}
                {status === "sending" && "Sending Message..."}
                {status === "sent" && (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-green-400" /> Sent Successfully!
                  </span>
                )}
              </button>
            </form>
          </div>

          {/* Info & Map right */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Directory */}
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-5">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white border-b border-border pb-3 flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary dark:text-secondary" /> Administrative Directory
              </h3>
              
              <div className="space-y-4">
                {directory.map((item, idx) => (
                  <div key={idx} className="space-y-1 text-xs sm:text-sm">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">{item.title}</h4>
                    <p className="text-muted-foreground flex items-center gap-1.5">Phone: {item.contact}</p>
                    <p className="text-primary dark:text-secondary flex items-center gap-1.5">Email: {item.email}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Geographical details */}
            <div className="bg-card border border-border rounded-3xl p-6 shadow-sm space-y-4 text-xs sm:text-sm">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white border-b border-border pb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary dark:text-secondary" /> Geographical Details
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                MNNIT Allahabad campus is situated in Teliarganj in the historic city of Prayagraj (formerly Allahabad), Uttar Pradesh.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Distance from Prayagraj Junction Railway Station is approximately 8 km, and from Prayagraj airport (IXD) is around 17 km. Auto-rickshaws and cabs are readily available.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
