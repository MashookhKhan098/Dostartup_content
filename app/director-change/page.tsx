"use client";

import React, { useState } from "react";
import { ChevronRight, ShoppingBag, Star, Plus, CheckCircle, Search } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

export default function AppointmentOfDirectorPage() {
  const [gstChecked, setGstChecked] = useState(false);

  const ASSETS = {
    logo: "/logo2.png",
    hero: "/images/hero.png",
    remove: "/images/remove.png",
    ad: "/images/dostartup-compliance.png",
    whatsapp: "/images/whatsapp.png",
    cartIcon: "/images/cart-icon.svg",
    indiaFlag: "/images/india-flag.png",
    ledgers: "https://img.dostartup.com/catalog/ledgers.png",
  };

  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800">
      <Navbar />

      {/* Breadcrumb - Background matched to Navbar */}
      <div className="bg-[#F4F3EE] py-4 font-bold border-b border-gray-100">
        <div className="max-w-[1240px] mx-auto px-6 text-sm text-gray-500">
          Home / MCA Services / <span className="text-amber-700 font-medium tracking-tight">Appointment of Director</span>
        </div>
      </div>

      <main className="max-w-[1240px] mx-auto px-6 py-6 font-bold">
        {/* Hero Section */}
        <section
          className="relative rounded-2xl overflow-hidden mb-12"
          style={{ minHeight: 420 }}
        >
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <img
              src="/images/dostartup-mca-hero.png"
              alt="hero-bg"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,0,0,0.6) 0%, rgba(2,6,23,0.7) 100%)",
                opacity: 0.95,
              }}
            />
          </div>

          <div className="absolute inset-0 flex items-center">
            <div className="w-full px-8">
              <div className="mx-auto max-w-[1180px] flex items-center gap-8">
                <div className="w-7/12">
                  <div className="bg-transparent p-10">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-1.5 bg-amber-500/20 border border-amber-400/30 rounded-full px-3 py-1 mb-4">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                      <span className="text-xs font-medium text-amber-300 text-[10px] tracking-widest">MCA COMPLIANCE</span>
                    </div>

                    <h1 className="text-white text-[34px] leading-tight font-semibold mb-4">
                      Director Management
                    </h1>
                    <p className="text-slate-200 text-[15px] leading-relaxed mb-6 font-normal">
                      Manage your company's directors effortlessly with AI-assisted MCA
                      compliance. Our intelligent system ensures complete legal adherence, auto-
                      checks documentation, and provides end to end support for a hassle free
                      experience.
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="relative flex items-center w-full">
                        <input
                          placeholder="ENTER COMPANY NAME"
                          className="w-full max-w-[640px] px-6 py-4 rounded-full bg-transparent text-white placeholder:text-slate-300 border border-[rgba(255,255,255,0.12)] focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm"
                        />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2">
                          <button className="px-5 py-[10px] bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-full text-sm font-bold shadow-[0_6px_20px_rgba(0,0,0,0.25)] hover:from-amber-700 hover:to-amber-800 transition-all">
                            Add Director
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-5/12 flex justify-end pr-6">
                  <div className="relative w-[340px]">
                    <img
                      src="/images/remove.png"
                      alt="illustration"
                      className="w-full h-auto rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:border-amber-200 transition-colors">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-50 grid place-items-center text-amber-700">
                👥
              </div>
              <div>
                <h3 className="font-bold mb-2 text-slate-800 text-[12px] uppercase tracking-wider">
                  Dedicated support, flexible cost
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed font-normal italic">
                  Get an experienced accountant to manage your ledgers, vendor &
                  customer reconciliations, bank reconciliations, and monthly
                  close with precision and reliability - all at a fraction of
                  the cost of a full-time hire.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:border-amber-200 transition-colors">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-50 grid place-items-center text-amber-700">
                ✔
              </div>
              <div>
                <h3 className="font-bold mb-2 text-slate-800 text-[12px] uppercase tracking-wider">
                  Accurate & timely compliance
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed font-normal italic">
                  End-to-end Director Management for Pvt Ltd Companies & LLPs – filing of
                  DIR-3 KYC, Director Appointments (DIR-12), Director Resignations (DIR-12),
                  Director Disclosures (MGT-6), and DIN Allotment.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:border-amber-200 transition-colors">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-50 grid place-items-center text-amber-700">
                ⚡
              </div>
              <div>
                <h3 className="font-bold mb-2 text-slate-800 text-[12px] uppercase tracking-wider">
                  Powered by LEDGERS
                </h3>
                <p className="text-[13px] text-slate-500 leading-relaxed font-normal italic">
                  Experience seamless automation with real-time bank feeds,
                  smart reconciliations, integrated e-invoice/e-way bill
                  generation, secure document vault, and fully audit-ready
                  financial reports—all in one powerful, unified platform.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Pricing Integration - Pure White Box */}
        <div className="mt-8 rounded-3xl overflow-hidden border border-gray-100 shadow-sm bg-white">
          <DynamicPricingSection category="director-change" />
        </div>

        {/* REORDERED GRID: Sidebar FIRST for mobile priority */}
        <div className="flex flex-col lg:flex-row gap-8 mt-12 items-start">

          {/* Sidebar - Priority 1 on Mobile */}
          <aside className="w-full lg:w-[380px] space-y-8 flex-shrink-0 order-1 lg:order-2">
            {/* ONLY the Cart is Sticky */}
            <div className="lg:sticky lg:top-28 z-20">
              <SidebarCart />
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-slate-900 mb-6 text-[14px] uppercase tracking-widest flex items-center gap-2">
                <Search className="w-4 h-4 text-amber-600" /> Related Guides
              </h4>
              <ul className="space-y-4">
                {[
                  "DIN Number Registration",
                  "Articles of Association (AOA)",
                  "Annual General Meeting Guide",
                  "Types of Directors",
                  "Form DIR-12 Process"
                ].map((item) => (
                  <li key={item} className="flex items-center justify-between group cursor-pointer border-b border-gray-50 pb-3 hover:border-amber-200 transition-colors text-left">
                    <span className="text-[13px] font-bold text-gray-500 group-hover:text-amber-700 transition-colors">{item}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative group overflow-hidden rounded-3xl shadow-md border border-gray-100 bg-white">
              <img src={ASSETS.ad} alt="compliance" className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-bold uppercase text-sm tracking-tight">MCA Compliance</p>
                <p className="text-white/80 text-[11px] font-medium mt-1 leading-none uppercase tracking-wide">Automatic monitoring of director status</p>
              </div>
            </div>
          </aside>

          {/* Main Article - Priority 2 on Mobile */}
          <div className="flex-1 space-y-12 order-2 lg:order-1 overflow-hidden">
            <article className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-amber-600 rounded-full" />
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                  Addition of New Directors
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed font-normal">
                <p className="text-[15px] leading-relaxed">
                  In a Private Limited Company, directors are pivotal to the business's seamless operation and strategic direction, managing daily activities and making crucial decisions that affect the company's future. As businesses evolve and expand, a need may arise to appoint additional directors to meet growing demands or to satisfy shareholder expectations. This process must be carried out strictly to the regulations outlined in the Companies Act of 2013 to ensure the company remains compliant and maintains proper governance.
                </p>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Who Is a Director in a Company?</h3>
                  <p className="text-[15px] leading-relaxed">
                    A director in a company serves as a key figure appointed by shareholders to oversee the company's operations, in alignment with the guidelines set out in the Memorandum of Association (MOA) and Articles of Association (AOA). Since a company is a legal entity and cannot act independently, it operates through natural persons, namely the directors.
                  </p>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Types of Directors of a Company</h3>
                  <p className="text-[15px] leading-relaxed mb-6">
                    Directors within a company are differentiated into several categories, reflecting their distinct functions and duties. The principal types are:
                  </p>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-3 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                      <h4 className="font-bold text-slate-900 uppercase text-[12px] tracking-wider text-amber-700">Executive Directors</h4>
                      <p className="text-[13px] leading-relaxed">Deeply engaged in the company's routine operations and management. They typically occupy specific executive positions like CEO, CFO, or COO.</p>
                    </div>
                    <div className="space-y-3 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                      <h4 className="font-bold text-slate-900 uppercase text-[12px] tracking-wider text-amber-700">Non-Executive</h4>
                      <p className="text-[13px] leading-relaxed">Do not partake in the day-to-day management and provide objective oversight and strategic direction.</p>
                    </div>
                    <div className="space-y-3 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                      <h4 className="font-bold text-slate-900 uppercase text-[12px] tracking-wider text-amber-700">Independent</h4>
                      <p className="text-[13px] leading-relaxed">Distinguished by independence from the company management and ensure unbiased judgments and governance.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Key Sections of the Companies Act, 2013</h3>
                  <div className="space-y-4">
                    {[
                      "Section 149: Outlines the Board composition requirements.",
                      "Section 152: Governs the appointment procedure and DIN requirement.",
                      "Section 161: Offers directives on appointment of additional directors.",
                      "Section 164: Conditions of disqualification."
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 text-[14px] text-gray-700 border-b border-gray-50 pb-3 last:border-0 hover:translate-x-1 transition-transform cursor-default">
                        <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0" /> {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 pt-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Reasons for Adding Directors</h3>
                    <ul className="space-y-3">
                      {["Incorporating Fresh Expertise", "Maintaining Strategic Control", "Revitalizing Board Performance", "Legal Compliance"].map((reason, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                          <Plus className="w-4 h-4 text-amber-600" /> {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Qualifications for Director</h3>
                    <ul className="space-y-3 text-[13px] text-gray-600 list-disc pl-5">
                      <li><span className="font-bold text-slate-800">Age Requirement:</span> Candidate must be 18 or older.</li>
                      <li><span className="font-bold text-slate-800">Compliance:</span> Must not be disqualified under the Companies Act.</li>
                      <li><span className="font-bold text-slate-800">Consensual Agreement:</span> Appointment must be approved by shareholders/board.</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Required</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {["PAN Card", "Aadhaar / Voter ID / DL", "Residential Proof", "Passport Photograph", "Digital Signature Certificate (DSC)"].map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-[13px] font-bold text-slate-700 shadow-sm">
                        <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Full-Width FAQ + Blog Section (40/60 split via FAQAccordion) */}
        <div className="mt-12">
          <FAQAccordion category="director-change" />
        </div>

        {/* Popular Searches Integration */}
        <div className="mt-4 overflow-hidden pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />

      {/* Support CTA */}
      <div className="fixed right-6 bottom-6 bg-[#C15F3C] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:bg-amber-800 group transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-6 h-6" />
        <span className="font-bold text-[14px] tracking-tight">Expert Consultation</span>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-sm" />
      </div>
    </div>
  );
}
