"use client";

import React from "react";
import { ChevronRight, MessageCircle, CheckCircle, Search, FileText, Info } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import WindingUpLlpHero from "../components/Registration/WindingUpLlpHero";

export default function WindingUpLLPPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans antialiased text-gray-800">
      <Navbar />

      <WindingUpLlpHero 
        heading="Winding Up"
        headingHighlight="- LLP"
        description="Close your LLP legally and efficiently. Get expert assistance for striking off your company name from the MCA register with complete documentation support."
        features={[
          { text: "Declaration of Solvency (DOS)" },
          { text: "Resolution for Voluntary Liquidation" },
          { text: "Appointment of Liquidator" },
          { text: "Complete Dissolution Filing" }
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
                  Winding up of an LLP
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed">
                <p className="text-[15px] font-bold text-slate-600">
                  Winding up a Limited Liability Partnership (LLP) involves legally dissolving the entity by settling its debts, liquidating its assets, and distributing the remaining assets to the partners. This process can be initiated voluntarily by the partners or compulsorily by a tribunal.
                </p>

                <div className="p-8 bg-[#F4F3EE]/50 rounded-[2rem] border border-white">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight flex items-center gap-2">
                    <Info className="w-5 h-5 text-[#C15F3C]" /> Comparison: Winding Up vs Dissolution
                  </h3>
                  <div className="overflow-auto">
                    <table className="w-full text-left text-[13px]">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="py-3 font-bold text-slate-900">Basis</th>
                          <th className="py-3 font-bold text-slate-900">Winding Up</th>
                          <th className="py-3 font-bold text-slate-900">Dissolution</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr>
                          <td className="py-3 font-bold text-slate-700">Meaning</td>
                          <td className="py-3">Preparing to close by selling assets.</td>
                          <td className="py-3">Final step; LLP ceases to exist.</td>
                        </tr>
                        <tr>
                          <td className="py-3 font-bold text-slate-700">Legal Entity</td>
                          <td className="py-3">Remains a legal entity.</td>
                          <td className="py-3">No longer exists.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Modes of Winding Up</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { title: "Voluntary", desc: "Initiated by partners." },
                      { title: "By Tribunal", desc: "Ordered for legal breaches." },
                      { title: "Voluntary Liquidation", desc: "Liquidator appointed by partners." }
                    ].map((mode, idx) => (
                      <div key={idx} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm text-center">
                        <h4 className="font-bold text-slate-900 text-[14px] mb-2">{mode.title}</h4>
                        <p className="text-[12px] font-bold text-slate-500">{mode.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Required</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Declaration of Solvency (DOS)",
                      "Resolution for Voluntary Liquidation",
                      "Audited Financial Statements",
                      "Valuation Report",
                      "Affidavit by Designated Partners",
                      "Indemnity Bond"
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
               <DynamicPricingSection category="winding-up-llp" />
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
                  "Closing an LLP - Full Process",
                  "Voluntary Liquidation Guide",
                  "LLP Form 24 - Step by Step",
                  "Dealing with Creditors",
                  "Striking Off LLP Name"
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
              <p className="text-xs font-bold opacity-90 leading-tight">Our experts are here to help you close your LLP legally. Chat with us now.</p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <FAQAccordion category="winding-up-llp" title="FAQs on Winding Up - LLP" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
