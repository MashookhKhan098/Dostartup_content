"use client";

import React from "react";
import { ChevronRight, MessageCircle, CheckCircle, Search, FileText } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import PopularSearches from "../components/PopularSearches";
import Footer from "../components/Footer";
import MoaAmendmentHero from "../components/Registration/MoaAmendmentHero";

export default function MOAAmendmentPage() {
  const DOCUMENTS_REQUIRED = [
    "Revised MOA reflecting proposed changes",
    "Certified copy of special resolution",
    "Explanatory statement",
    "EGM Notice",
    "Form MGT-14"
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800 font-sans antialiased">
      <Navbar />

      <MoaAmendmentHero 
        heading="MOA"
        headingHighlight="Amendment"
        description="MOA amendment for a private limited company. Our experts assist with drafting, resolutions and filing with ROC."
        features={[
          { text: "Application Filing in MCA" },
          { text: "Drafting of Resolutions & Notice" },
          { text: "Provide Updated MOA & Approval Letter" },
          { text: "Expert Consultation on Clauses" }
        ]}
      />

      <main className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Content */}
          <div className="flex-1 space-y-12">
            <article className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm leading-relaxed">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-[#C15F3C] rounded-full" />
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                  MOA Amendment Overview
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed">
                <p className="text-[15px] font-bold text-slate-600">
                  Companies may need to periodically amend their Memorandum of Association (MOA) to reflect changes in their operational, structural, or strategic directives. The MOA is the foundational legal document defining a company's scope, objectives, and operational boundaries.
                </p>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">What is MOA Amendment?</h3>
                  <p className="text-[14px] font-bold text-slate-600">
                    An MOA Amendment refers to the process through which a company amends the provisions outlined in its MOA. An amendment is permissible under Section 13 of The Companies Act, 2013, which provides the legal framework for modifying the MOA.
                  </p>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Key Clauses in MOA</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { title: "Name Clause", desc: "Identifies the company's official name." },
                      { title: "Situation Clause", desc: "Specifies the location of the registered office." },
                      { title: "Object Clause", desc: "Describes the company's purposes and activities." },
                      { title: "Liability Clause", desc: "States the liability of members." },
                      { title: "Capital Clause", desc: "Details the company's authorised capital." }
                    ].map((clause, idx) => (
                      <div key={idx} className="p-6 bg-[#F4F3EE]/50 rounded-[2rem] border border-white">
                        <h4 className="font-bold text-slate-900 text-[14px] mb-2">{clause.title}</h4>
                        <p className="text-[12px] font-bold text-slate-500">{clause.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Required</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {DOCUMENTS_REQUIRED.map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-[13px] font-bold text-slate-700 shadow-sm">
                        <FileText className="w-4 h-4 text-[#C15F3C] shrink-0" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
               <DynamicPricingSection category="moa-amendment" />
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
                  "Changing Company Name Guide",
                  "Object Clause Alteration Process",
                  "Registered Office Change - MOA",
                  "Special Resolution Drafting",
                  "Section 13 Companies Act 2013"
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
              <p className="text-xs font-bold opacity-90 leading-tight">Our compliance experts are here to help you with MOA amendments. Chat with us now.</p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <FAQAccordion category="moa-amendment" title="FAQs on MOA Amendment" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
