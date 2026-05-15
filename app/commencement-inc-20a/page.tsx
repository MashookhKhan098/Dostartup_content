"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import CommencementInc20aHero from "../components/Registration/CommencementInc20aHero";
import { ChevronRight, CheckCircle, Plus, Search, MessageCircle, Shield, Users, Briefcase, FileText } from "lucide-react";
import Link from "next/link";

export default function CommencementInc20aPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800 antialiased font-sans">
      <Navbar />

      <CommencementInc20aHero 
        heading="Obtain COB Certificate"
        headingHighlight="Commencement of Business"
        description="Get your Business Commencement Certificate quickly and easily with our expert assistance. We handle the filing of Form INC-20A on the MCA portal for a smooth and compliant process."
        features={[
          { text: "Fast MCA Filing" },
          { text: "Expert Certification" },
          { text: "Compliance Verified" },
          { text: "End-to-End Support" }
        ]}
        buttonText="File INC-20A Now"
      />

      <main className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Sidebar */}
          <aside className="w-full lg:w-[380px] space-y-8 flex-shrink-0 order-1 lg:order-2">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-slate-900 mb-6 text-[14px] uppercase tracking-widest flex items-center gap-2">
                <Search className="w-4 h-4 text-amber-600" /> Related Guides
              </h4>
              <ul className="space-y-4">
                {[
                  "Certificate of Commencement - Guide",
                  "Form INC-20A Amendment 2022",
                  "Section 10 of Companies Act",
                  "Annual Compliance Checklist",
                  "Documents for COB"
                ].map((item) => (
                  <li key={item} className="flex items-center justify-between group cursor-pointer border-b border-gray-50 pb-3 hover:border-amber-200 transition-colors text-left font-bold">
                    <span className="text-[13px] text-gray-500 group-hover:text-amber-700 transition-colors">{item}</span>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative group overflow-hidden rounded-3xl shadow-md border border-gray-100 bg-white">
              <img src="/images/dostartup-compliance.png" alt="compliance" className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                <p className="text-white font-bold uppercase text-sm tracking-tight">MCA Compliance</p>
                <p className="text-white/80 text-[11px] font-medium mt-1 leading-none uppercase tracking-wide font-bold">Stay compliant with Form INC-20A</p>
              </div>
            </div>
          </aside>

          {/* Main Article */}
          <div className="flex-1 space-y-12 order-2 lg:order-1 overflow-hidden">
            <article className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-amber-600 rounded-full" />
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                  Commencement of Business Certificate
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed font-normal">
                <p className="text-[15px] leading-relaxed">
                  Is your company incorporated and having share capital? One crucial compliance that must be completed before starting business operations is the declaration of the Commencement of Business. Obtaining the Certificate of Commencement of Business (COB) is mandatory for companies incorporated with share capital after November 2, 2018. We assist with filing Form INC-20A and ongoing compliance to make the process simple and reliable.
                </p>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">What is Commencement of Business?</h3>
                  <p className="text-[15px] leading-relaxed">
                    The Commencement of Business is a formal declaration made by the directors of a company within 180 days of its incorporation confirming that subscribers have paid the agreed value of shares and verifying the registered office address. The declaration must be filed using Form INC-20A and verified by a CA/CS/CWA.
                  </p>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Who needs to file?</h3>
                  <p className="text-[15px] leading-relaxed">
                    Companies incorporated after November 2, 2018 and companies with share capital must file Form INC-20A within 180 days of incorporation. Companies without share capital and those incorporated before the specified date are exempt.
                  </p>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Significance of COB Certificate</h3>
                  <div className="space-y-4">
                    {[
                      "Operational Readiness Confirmation",
                      "Legitimacy assurance for stakeholders and regulators",
                      "Enables access to borrowing and business operations"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4 text-[14px] text-gray-700 border-b border-gray-50 pb-3 last:border-0 font-bold">
                        <CheckCircle className="text-amber-500 shrink-0" size={18} /> {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Due Date & Penalties</h3>
                  <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
                    <p className="text-[14px] text-red-900 font-bold mb-4">File within 180 days of incorporation.</p>
                    <p className="text-[13px] text-red-700 leading-relaxed font-medium">
                      Failure to file prevents commencing business, attracts penalties (company: ₹50,000; directors: ₹1,000 per day up to ₹1,00,000) and may lead to strike-off by the Registrar.
                    </p>
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Required</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {[
                      "Proof of payment for shares (bank statement)",
                      "Registered office address verification",
                      "RBI registration (if applicable)",
                      "Board Resolution for COB",
                      "Director's Declaration"
                    ].map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-[13px] font-bold text-slate-700 shadow-sm">
                        <FileText className="w-4 h-4 text-amber-600 shrink-0" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Pricing Section */}
            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
               <DynamicPricingSection category="commencement-inc-20a" />
            </div>

            {/* Final CTA */}
            <div className="text-center bg-[#C15F3C] text-white p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mb-32" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Need Help with INC-20A Filing?</h3>
                <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                  DoStartup provides expert assistance for obtaining your COB certificate, ensuring your company is legally ready to operate.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="#registration-form" className="bg-white text-[#C15F3C] px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-slate-50 transition-all">Start Filing Process</Link>
                  <button onClick={() => window.open(`https://wa.me/919999644807`, "_blank")} className="flex items-center justify-center gap-2 border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#C15F3C] transition-all">
                    <MessageCircle size={20} /> Chat with Specialist
                  </button>
                </div>
                <div className="flex flex-wrap justify-center gap-8 mt-10 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                   <span className="flex items-center gap-2"><Shield size={14} /> MCA Verified</span>
                   <span className="flex items-center gap-2"><Users size={14} /> 10k+ Filings Completed</span>
                   <span className="flex items-center gap-2"><Briefcase size={14} /> Dedicated Advisor</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <FAQAccordion category="commencement-inc-20a" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
