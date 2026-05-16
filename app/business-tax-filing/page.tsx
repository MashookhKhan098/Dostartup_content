"use client";

import React from "react";
import { ChevronRight, MessageCircle, CheckCircle, Search, FileText, Calendar, ShieldCheck, AlertCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import SidebarCart from "../components/SidebarCart";
import Hero from "../components/Registration/BusinessTaxFilingHero";

export default function BusinessTaxFilingPage() {
  const heroProps = {
    heading: "Business Tax",
    headingHighlight: "Filing",
    description:
      "File your Business Income Tax Return accurately and on time with expert CA support. Covers Proprietorship, Partnership, LLP, and Company ITR filings (ITR-3 to ITR-6).",
    features: [
      { text: "ITR-3, ITR-4, ITR-5, ITR-6 – All Forms Covered" },
      { text: "Proprietorship, Partnership, LLP & Company" },
      { text: "CA-Assisted Filing with Expert Review" },
      { text: "GST & TDS Compliance Included" },
      { text: "Advance Tax & Penalty Advisory" },
    ],
    buttonText: "Pay & File Business ITR",
  };

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800 font-sans antialiased">
      <Navbar />
      <Hero {...heroProps} />

      <main className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Content */}
          <div className="flex-1 space-y-12">
            <article className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm leading-relaxed">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-[#C15F3C] rounded-full" />
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase">
                  Business ITR Filing Online
                </h2>
              </div>

              <div className="prose prose-sm max-w-none text-gray-600 space-y-8 leading-relaxed">
                <p className="text-[15px] font-bold text-slate-600">
                  Filing an income tax return for business is a mandatory compliance requirement for every business entity in India. Whether you are a sole proprietor, partnership firm, LLP, or company, timely business tax return filing ensures legal compliance and avoids penalties.
                </p>

                <div className="pt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">ITR Forms & Selection</h3>
                  <div className="overflow-auto bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-[13px]">
                      <thead className="bg-[#FFF8F4]">
                        <tr className="border-b border-gray-100">
                          <th className="py-4 px-6 font-bold text-[#C15F3C]">Form</th>
                          <th className="py-4 px-6 font-bold text-[#C15F3C]">Applicable For</th>
                          <th className="py-4 px-6 font-bold text-[#C15F3C]">Business Type</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        <tr><td className="py-4 px-6 font-bold text-slate-700">ITR-3</td><td className="py-4 px-6">Individuals/HUFs with business income.</td><td className="py-4 px-6">Proprietorship</td></tr>
                        <tr><td className="py-4 px-6 font-bold text-slate-700">ITR-4</td><td className="py-4 px-6">Presumptive taxation (Sec 44AD/44ADA).</td><td className="py-4 px-6">Small Business</td></tr>
                        <tr><td className="py-4 px-6 font-bold text-slate-700">ITR-5</td><td className="py-4 px-6">Partnership Firms, LLPs, AOPs.</td><td className="py-4 px-6">Firms & LLPs</td></tr>
                        <tr><td className="py-4 px-6 font-bold text-slate-700">ITR-6</td><td className="py-4 px-6">Companies (except Sec 11 exemption).</td><td className="py-4 px-6">Private/Public Ltd</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-8">
                  <div className="p-8 bg-[#F4F3EE]/50 rounded-[2rem] border border-white">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Eligibility</h3>
                    <ul className="space-y-3">
                      {[
                        "All companies and LLPs",
                        "Income above exemption limit",
                        "Partnership firms (all income levels)",
                        "Businesses with foreign assets"
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-[12px] font-bold text-slate-600">
                          <CheckCircle className="w-4 h-4 text-[#C15F3C] shrink-0" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-8 bg-white border border-gray-100 rounded-[2rem] shadow-sm">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 uppercase tracking-tight">Taxation Schemes</h3>
                    <p className="text-[12px] font-bold text-slate-500 mb-4">
                      Small businesses (up to ₹3 crore turnover) can opt for the **Presumptive Scheme (44AD)** to declare 6-8% profit without detailed books.
                    </p>
                    <div className="inline-block px-3 py-1 bg-amber-50 rounded-full text-[10px] font-bold uppercase text-[#C15F3C]">
                      ITR-4 Sugam Applicable
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Important Deadlines</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { date: "31st July", label: "Non-Audit" },
                      { date: "31st Oct", label: "Audit Cases" },
                      { date: "30th Nov", label: "TP Cases" },
                      { date: "31st Dec", label: "Final/Revised" }
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 bg-white rounded-2xl border border-gray-100 text-center shadow-sm">
                        <div className="text-[14px] font-bold text-[#C15F3C]">{item.date}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 uppercase tracking-tight">Documents Checklist</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-bold text-slate-800 text-[13px] mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#C15F3C]" /> Financials
                      </h4>
                      <ul className="space-y-2 text-[11px] font-bold text-slate-500">
                        <li>• P&L and Balance Sheet</li>
                        <li>• Bank Statements</li>
                        <li>• Sales/Purchase Invoices</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-[13px] mb-3 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#C15F3C]" /> Tax Records
                      </h4>
                      <ul className="space-y-2 text-[11px] font-bold text-slate-500">
                        <li>• TDS Certificates (Form 16A)</li>
                        <li>• Advance Tax Challans</li>
                        <li>• GST Return Summary</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-[13px] mb-3 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-[#C15F3C]" /> Personal/Other
                      </h4>
                      <ul className="space-y-2 text-[11px] font-bold text-slate-500">
                        <li>• PAN & Aadhaar (KYC)</li>
                        <li>• Prev. Year ITR Copy</li>
                        <li>• Form 15CA/15CB</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
               <DynamicPricingSection category="business-tax-filing" />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-[380px] space-y-8 flex-shrink-0 sticky top-28">
            <SidebarCart />
            
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-slate-900 mb-6 text-[14px] uppercase tracking-widest flex items-center gap-2">
                <Search className="w-4 h-4 text-[#C15F3C]" /> Compliance Tools
              </h4>
              <ul className="space-y-4">
                {[
                  "Business Tax Calculator",
                  "Presumptive Tax Eligibility",
                  "GST Impact on ITR Filing",
                  "Tax Audit Threshold Guide",
                  "Deductions for SMEs"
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
              <p className="text-xs font-bold opacity-90 leading-tight">Our tax experts and CAs are here to help you file accurately. Chat with us now.</p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <FAQAccordion category="business-tax-return-filing" title="FAQs on Business Tax Filing" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
