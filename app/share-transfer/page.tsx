"use client";

import React from "react";
import { ChevronRight, MessageCircle, Search, FileText, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import ShareTransferHero from "../components/Registration/ShareTransferHero";

export default function ShareTransferPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans antialiased text-gray-800">
      <Navbar />

      <ShareTransferHero 
        heading="Private Limited Company"
        headingHighlight="Share Transfer"
        description="Fast and secure share transfer for your private limited company. We handle SH-4 deeds, board resolutions, and stamp duty compliance."
        features={[
          { text: "SH-4 Deed Preparation" },
          { text: "Board Approval Support" },
          { text: "Stamp Duty Guidance" },
          { text: "MCA Compliance" }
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
                  Share Transfer Procedure
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed">
                <p className="text-[15px] font-bold text-slate-600">
                  The Share Transfer Procedure in a Private Limited Company is a structured process that facilitates transferring ownership of shares from one individual to another. Shares represent portions of ownership within a company, and transfers are regulated by the Companies Act 2013 and the company's Articles of Association (AOA).
                </p>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Meaning of Share Transfer</h3>
                  <p className="text-[14px] font-bold text-slate-600">
                    Share transfer refers to the process where a shareholder voluntarily transfers their ownership rights — and associated obligations — to another person. Transfers follow the terms in the company's AOA and central laws.
                  </p>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Regulations & Laws</h3>
                  <p className="text-[14px] font-bold text-slate-600">
                    The transfer of shares in a private company is governed by Section 56(1) & (3) of the Companies Act, 2013, and the Companies (Share Capital and Debentures) Rules, 2014, along with the company's AOA.
                  </p>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Required</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Share Transfer Deed (Form SH-4)",
                      "Original Share Certificate",
                      "PAN Card copy of Transferee",
                      "Board Resolution approving transfer",
                      "Stamp duty payment evidence",
                      "Proof of identity of both parties"
                    ].map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-[13px] font-bold text-slate-700 shadow-sm">
                        <FileText className="w-4 h-4 text-[#C15F3C] shrink-0" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Step-by-Step Process</h3>
                  <div className="space-y-4">
                    {[
                      "Review AOA for restrictions & pre-emptive rights",
                      "Transferor issues notice to directors and initiates valuation",
                      "Execute SH-4, pay stamp duty and attach share certificate",
                      "Submit documents to company & obtain board approval",
                      "Company issues new share certificate to transferee"
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-4 p-6 bg-[#F4F3EE]/50 rounded-2xl border border-white">
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 text-[#C15F3C] font-bold shadow-sm">
                          {idx + 1}
                        </div>
                        <p className="text-[13px] font-bold text-slate-600 self-center">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
               <DynamicPricingSection category="share-transfer" />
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
                  "Transfer of Shares - Private Co",
                  "Form SH-4 Filling Guide",
                  "Stamp Duty on Share Transfer",
                  "Articles of Association Role",
                  "Rights Issue vs Share Transfer"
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
              <p className="text-xs font-bold opacity-90 leading-tight">Our legal experts are here to help you with share transfers. Chat with us now.</p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <FAQAccordion category="share-transfer" title="FAQs on Share Transfer" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
