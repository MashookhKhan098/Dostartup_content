"use client";

import React from "react";
import { Star, CheckCircle, ChevronRight, MessageCircle, Search, FileText } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import PopularSearches from "../components/PopularSearches";
import Footer from "../components/Footer";
import LlpForm11Hero from "../components/Registration/LlpForm11Hero";
import Link from "next/link";

export default function LLPForm11Filing(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans antialiased text-gray-900">
      <Navbar />

      <LlpForm11Hero 
        heading="LLP Form 11"
        headingHighlight="Annual Return Filing"
        description="File your LLP annual return (Form 11) quickly and accurately. We assist with form preparation, DSC requirements and submission to MCA."
        features={[
          { text: "Hassle-free Filing" },
          { text: "DSC & DIN Assistance" },
          { text: "Compliance Reminders" },
          { text: "End-to-end Support" }
        ]}
      />

      <main className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Content */}
          <div className="flex-1 space-y-12">
            <article className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-[#C15F3C] rounded-full" />
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                  LLP Annual Return (Form 11)
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed">
                <p className="text-[15px] leading-relaxed font-bold text-slate-600">
                  LLP Form 11 is the annual return that every Limited Liability Partnership must file with the Ministry of Corporate Affairs. It contains details of partners, partners' contributions and other statutory particulars for the relevant financial year.
                </p>

                <div className="grid sm:grid-cols-2 gap-6 pt-6">
                  <div className="p-8 bg-[#F4F3EE]/50 rounded-[2rem] border border-white">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Who Must File</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3 text-[13px] font-bold text-slate-600">
                        <CheckCircle className="w-5 h-5 text-[#C15F3C] shrink-0" /> All registered LLPs
                      </li>
                      <li className="flex items-center gap-3 text-[13px] font-bold text-slate-600">
                        <CheckCircle className="w-5 h-5 text-[#C15F3C] shrink-0" /> Mandatorily filed annually
                      </li>
                    </ul>
                  </div>
                  <div className="p-8 bg-[#F4F3EE]/50 rounded-[2rem] border border-white">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Timeline & Penalties</h3>
                    <p className="text-[13px] text-slate-600 font-bold leading-relaxed">
                      Must be filed within 60 days from the end of the financial year. Late filing attracts additional fees and penalties depending on the delay.
                    </p>
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-2">
                    Key Contents
                  </h3>
                  <div className="space-y-4">
                    {[
                      { title: "Partners' Details", desc: "Names, addresses and DIN/DPIN if applicable." },
                      { title: "Contribution Details", desc: "Capital contribution of partners." },
                      { title: "Registered Office", desc: "Confirmation of address as per records." }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-amber-200 transition-all shadow-sm">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center shrink-0 text-[#C15F3C] font-bold">
                          {idx + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-[15px] mb-1">{item.title}</h4>
                          <p className="text-[13px] text-slate-500 font-medium">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Required</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Partners' PAN and address proof",
                      "Details of partners' capital contribution",
                      "DSC of designated partner",
                      "Draft of annual return data"
                    ].map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-[13px] font-bold text-slate-700 shadow-sm">
                        <FileText className="w-4 h-4 text-[#C15F3C] shrink-0" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
               <DynamicPricingSection category="llp-form-11-filing" />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-[380px] space-y-8 flex-shrink-0 sticky top-28">
            <SidebarCart />
            
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-slate-900 mb-6 text-[14px] uppercase tracking-widest flex items-center gap-2">
                <Search className="w-4 h-4 text-[#C15F3C]" /> Related Guides
              </h4>
              <ul className="space-y-4">
                {[
                  "LLP Form 11 Filing Guide",
                  "Form 8 vs Form 11",
                  "Adding a Partner to LLP",
                  "LLP Agreement Drafting",
                  "Compliances for LLP"
                ].map((item) => (
                  <li key={item} className="flex items-center justify-between group cursor-pointer border-b border-gray-50 pb-3 hover:border-amber-200 transition-colors">
                    <span className="text-[13px] text-gray-500 font-bold group-hover:text-[#C15F3C] transition-colors">{item}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#C15F3C] group-hover:translate-x-1 transition-all" />
                  </li>
                ))}
              </ul>
            </div>

            <div 
              onClick={() => window.open(`https://wa.me/919999644807`, "_blank")}
              className="bg-[#C15F3C] p-8 rounded-3xl text-white shadow-xl text-center cursor-pointer hover:bg-amber-800 transition-all"
            >
              <div className="flex justify-center mb-4">
                <MessageCircle size={32} />
              </div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Need Expert Help?</h4>
              <p className="text-xs font-bold opacity-90 leading-tight">Our FEMA & RBI experts are here to help you stay compliant. Chat with us now.</p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <FAQAccordion category="llp-form-11-filing" title="FAQs for LLP Form 11" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
