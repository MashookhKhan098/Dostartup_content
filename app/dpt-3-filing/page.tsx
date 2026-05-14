"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { ChevronRight, Star, Plus, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import SidebarCart from "../components/SidebarCart";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/dpt3-hero.jpg",
  man: "/images/hero.webp",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  companyCompliance: "/images/company-compliance.jpg",
  cartIcon: "/images/cart.png",
  indiaFlag: "/images/india-flag.png",
};

import Dpt3FilingHero from "../components/Registration/Dpt3FilingHero";
import DynamicPricingSection from "../components/DynamicPricingSection";

export default function DPT3FilingPage() {
  const DOCUMENTS_REQUIRED = [
    "Auditor's Certificate (Mandatory for Deposits)",
    "List of Outstanding Loans & Receipts",
    "Board Resolution for Filing DPT-3",
    "Copy of Loan Agreements (Recommended)",
    "Provisional or Audited Balance Sheet Statement"
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800">
      <Navbar />

      <Dpt3FilingHero 
        heading="DPT-3"
        headingHighlight="Filing"
        description="Mandatory annual filing to report borrowings, deposits and receipts of money as of 31st March. Ensure timely filing by 30th June to avoid heavy ROC penalties."
        features={[
          { text: "Preparation of Auditor-Certified DPT-3 Return" },
          { text: "Professional ROC Filing" },
          { text: "Acknowledgement Generation" },
          { text: "Penalty Mitigation Advice" }
        ]}
      />

      <main>
        <div className="max-w-[1240px] mx-auto px-6 py-12 flex flex-col gap-12">
          {/* LONG-FORM CONTENT */}
          <article className="bg-white rounded-3xl border border-gray-100 p-10 shadow-sm leading-relaxed font-bold">
             <h2 className="text-2xl font-bold text-[#9e4a2d] mb-8 border-b border-gray-100 pb-5 text-center uppercase tracking-wide">
                Guide to Form DPT-3 Filing (Return of Deposits)
             </h2>

             <div className="prose prose-sm max-w-none text-slate-600 space-y-6">
                <p>
                 Form DPT-3 is a one-time and annual return that provides information about deposits and transactions not considered deposits as of 31st March of each year.
                </p>
                
                <h3 className="text-xl font-bold text-slate-900 pt-4 uppercase tracking-tight">What is Form DPT-3?</h3>
                <p>Form DPT-3 is used by companies in India to report details of deposits and receipts of money that are not classified as deposits under the Companies Act 2013.</p>

                <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">Applicability of DPT-3</h3>
                <div className="border-l-4 border-amber-600 pl-6 py-2 bg-white rounded-r-2xl font-bold text-slate-700 shadow-sm border border-gray-50 mb-6">
                  All companies including private limited, public limited, and OPCs must file DPT-3 if they have outstanding loans. Government companies and banking companies are generally exempt.
                </div>

                <h3 className="text-lg font-bold text-slate-900 pt-8 uppercase underline">Categories of Reporting</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                   {[
                     "Onetime Return Disclosure",
                     "Return of Deposit",
                     "Particulars of transactions not considered as deposit",
                     "Both Return of Deposit and Particulars of transactions not considered as deposit"
                   ].map((item, idx) => (
                     <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 text-[13px] font-bold text-slate-700 shadow-sm">
                        <div className="w-1.5 h-1.5 bg-amber-600 rounded-full" /> {item}
                     </div>
                   ))}
                </div>
             </div>
          </article>

          {/* Documents Section */}
          <div className="bg-white rounded-3xl border border-gray-100 p-10 shadow-sm">
              <h3 className="text-xl font-bold text-[#9e4a2d] mb-8 border-b border-gray-100 pb-4 uppercase text-[16px] tracking-tight">Documents Required For DPT-3 Filing</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {DOCUMENTS_REQUIRED.map((doc, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-5 bg-white rounded-2xl border border-gray-100 font-bold group hover:border-amber-200 transition-colors shadow-sm">
                      <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span className="text-sm text-slate-700 leading-tight">{doc}</span>
                  </div>
              ))}
              </div>
          </div>
        </div>
      </main>

      <div className="mt-0">
        <FAQAccordion category="dpt-3-filing" title="FAQs on DPT-3 Filing" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 mb-4">
        <DynamicPricingSection category="dpt-3-filing" />
      </div>

      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-gradient-to-r from-[#9e4a2d] to-[#7f3b24] text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-[#7f3b24] hover:to-[#5c2a1a] transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
        <span className="font-semibold text-sm">Live Chat with Experts</span>
      </div>
    </div>
  );
}
