"use client";

import React from "react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import OpcComplianceHero from "../components/Registration/OpcComplianceHero";

export default function OPCCompliancePage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-900">
      <Navbar />
      
      <OpcComplianceHero 
        heading="OPC Compliance"
        headingHighlight="Annual Compliance Solutions"
        description="End-to-end compliance service for One Person Companies. We handle bookkeeping, MCA filings, and Income Tax returns to keep your business compliant."
        features={[
          { text: "Dedicated Compliance Advisor" },
          { text: "Timely Filings & Zero Penalties" },
          { text: "LEDGERS Powered Filing" }
        ]}
      />

      <main>
        {/* Original Benefits Section - Standardized */}
        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-amber-200 transition-colors text-center">
              <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
                  <path fill="#C15F3C" d="M12 12a3 3 0 100-6 3 3 0 000 6zm0 2c-3.866 0-7 1.79-7 4v1h14v-1c0-2.21-3.134-4-7-4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Dedicated Compliance Advisor</h3>
              <p className="text-slate-600 text-sm">A dedicated advisor will handle filings, bookkeeping & compliance.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-amber-200 transition-colors text-center">
              <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
                  <path fill="#C15F3C" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zM10.6 14.6l-2.1-2.1 1.4-1.4 0.7 0.7 3.9-3.9 1.4 1.4-5.3 5.3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Timely Filings & Zero Penalties</h3>
              <p className="text-slate-600 text-sm">All mandatory OPC filings submitted accurately before due dates.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-amber-200 transition-colors text-center">
              <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
                  <path fill="#C15F3C" d="M13 3L11 3V13l8 4-1 1-7-3V4h2zM4 15v4h8v-4H4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">LEDGERS Powered Filing</h3>
              <p className="text-slate-600 text-sm">Razor-accurate filing using automation & expert review.</p>
            </div>
          </div>
        </section>

        {/* Overview Section - White Boxes */}
        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            <h2 className="text-3xl font-bold text-amber-800 mb-6">
              One Person Company (OPC) Compliance Overview
            </h2>
            <p className="text-slate-600 max-w-3xl leading-7 mb-10">
              OPCs must follow annual MCA filings including bookkeeping,
              financial statements, AOC-4, MGT-7A, DIR-3 KYC & Income Tax
              filing.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 hover:border-amber-200 transition-colors">
                <img src="/images/dostartup-compliance.png" className="w-full h-40 object-contain mb-4" />
                <h3 className="text-lg font-bold text-amber-800 mb-2">Annual ROC Filings</h3>
                <p className="text-slate-600 text-sm leading-6">AOC-4, MGT-7A, financial statements & board reports.</p>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 hover:border-amber-200 transition-colors">
                <img src="/images/din.jpg" className="w-full h-40 object-contain mb-4" />
                <h3 className="text-lg font-bold text-amber-800 mb-2">Director eKYC</h3>
                <p className="text-slate-600 text-sm leading-6">DIR-3 KYC is mandatory every year to keep DIN active.</p>
              </div>

              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 hover:border-amber-200 transition-colors">
                <img src="/images/itr-forms-dostartup.png" className="w-full h-40 object-contain mb-4" />
                <h3 className="text-lg font-bold text-amber-800 mb-2">Income Tax Filing</h3>
                <p className="text-slate-600 text-sm leading-6">ITR-6 filing with bookkeeping, TDS, GST & financials.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Compliance Table - White Card */}
        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            <h2 className="text-3xl font-bold text-amber-800 mb-6">
              Mandatory OPC Annual Compliance Requirements
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="min-w-full bg-white text-sm">
                <thead className="bg-white">
                  <tr>
                    {["Compliance", "Form", "Due Date", "Applicability"].map((h) => (
                      <th key={h} className="px-4 py-4 text-left font-bold text-amber-800 border-b border-slate-100">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { c: "Annual Return", f: "MGT-7A", d: "60 days from AGM", a: "Mandatory" },
                    { c: "Financial Statements", f: "AOC-4", d: "180 days from FY", a: "Mandatory" },
                    { c: "Director KYC", f: "DIR-3 KYC", d: "30th Sept", a: "Mandatory" },
                    { c: "Income Tax Filing", f: "ITR-6", d: "31st Oct", a: "Mandatory" }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-amber-50/30 transition-colors">
                      <td className="px-4 py-4">{row.c}</td>
                      <td className="px-4 py-4 font-bold text-amber-700">{row.f}</td>
                      <td className="px-4 py-4 text-slate-600">{row.d}</td>
                      <td className="px-4 py-4 text-slate-500 font-medium">{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Info Grid - White Boxes */}
        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-10">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-amber-800 mb-6">Documents Required</h3>
              <ul className="space-y-4 text-slate-600 text-sm font-bold">
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Financial Statements (Balance Sheet + P&L)</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Director PAN & Aadhaar</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Bank Statements</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> GST Returns (if applicable)</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> OPC MOA & AOA</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> DSC (Digital Signature Certificate)</li>
              </ul>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-amber-800 mb-6">Event-Based Compliance</h3>
              <ul className="space-y-4 text-slate-600 text-sm font-bold">
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Change of registered office</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Change of nominee</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Increase in capital</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Director change</li>
                <li className="flex gap-2 items-center"><span className="text-amber-600 font-bold">✓</span> Voluntary conversion to Pvt Ltd</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Exemptions */}
        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            <h2 className="text-3xl font-bold text-amber-800 mb-8 text-center">OPC Compliance Exemptions</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                <h3 className="text-xl font-bold text-slate-800 mb-3">No AGM Required</h3>
                <p className="text-slate-600 text-sm">OPC does not need to conduct an Annual General Meeting.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Reduced Filings</h3>
                <p className="text-slate-600 text-sm">MGT-7A is simpler and lighter compared to MGT-7.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                <h3 className="text-xl font-bold text-slate-800 mb-3">No Cash Flow</h3>
                <p className="text-slate-600 text-sm">OPCs are exempt from preparing a cash flow statement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto">
             <DynamicPricingSection category="opc-compliance" />
          </div>
        </section>

        <FAQAccordion category="opc-compliance" />
      </main>

      <PopularSearches />
      <Footer />
    </div>
  );
}
