"use client";

/* eslint-disable @next/next/no-img-element */

import React from "react";
import { Star, Check, MessageCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/compilance.jpg",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  companyCompliance: "/images/company-compliance.jpg",
  dinEkyc: "/images/din.jpg",
  mcaHero: "/images/simplying-comiplance.jpg",
};

const MCA_DROPDOWN_LINKS = [
  { title: "Company Compliance", href: "/company-compliance" },
  { title: "Director Change", href: "/director-change" },
  { title: "AOA Amendment", href: "/aoa-amendment" },
  { title: "LLP Compliance", href: "/llp-compliance" },
  { title: "Remove Director", href: "/remove-director" },
  { title: "Authorized Capital Increase", href: "/authorized-capital-increase" },
  { title: "OPC Compliance", href: "/opc-compliance" },
  { title: "ADT-1 Filing", href: "/adt-1-filing" },
];

import AoaAmendmentHero from "../components/Registration/AoaAmendmentHero";

export default function AOAAmendmentPage(): React.ReactElement {
  const articleItems = [
    ["Directors' Roles:", "Rules about what the directors do and how they are appointed or removed."],
    ["Shareholder Rights:", "Explains shareholder rights like voting, getting dividends, and selling shares."],
    ["Board Meetings:", "Guidelines for how meetings of the directors are held."],
    ["General Meetings:", "Rules for big company meetings, including how decisions are voted on."],
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans antialiased text-gray-800">
      <Navbar />

      <AoaAmendmentHero 
        heading="Articles of Association"
        headingHighlight="AOA Amendment Service"
        description="Amend your Articles of Association (AOA) with expert guidance. We handle board resolutions, special resolutions, and MGT-14 filing for a hassle-free update."
        features={[
          { text: "Board Resolution Preparation" },
          { text: "Special Resolution Support" },
          { text: "MGT-14 Filing in MCA" },
          { text: "Updated AOA Drafting" }
        ]}
      />

      <main className="max-w-[1240px] mx-auto px-6 py-12 flex flex-col gap-12">
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center lg:text-left hover:shadow-md transition-shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Articles of Association (AOA) Amendment</h2>
            <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
              The Articles of Association (AOA) of a company outline the rules and regulations that dictate its internal management. 
              These articles specify the procedures for managing various aspects and operations within the company. 
              A company article has to be registered at the time of company incorporation.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-amber-800 mb-4">Article of Association</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-medium mb-6">
              The Articles of Association (AOA) is a crucial document for a company's internal administration and governance. 
              It contains the rules, regulations, and bylaws that govern the company's internal management and operations.
            </p>
            <ul className="space-y-4">
              {articleItems.map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <div className="bg-amber-100 p-1.5 rounded-lg shrink-0">
                    <Check className="w-4 h-4 text-amber-600" strokeWidth={3} />
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-gray-900 block mb-1">{item[0]}</span>
                    <span className="text-gray-500 font-medium leading-relaxed">{item[1]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-amber-800 mb-4">AOA Amendment Overview</h2>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">
              AOA Amendment refers to the process of changing the Articles of Association of a company. 
              Amending the AOA allows a company to update or change these rules to adapt to new circumstances, 
              comply with legal requirements, or realign with the company's evolving objectives and strategies.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-amber-800 mb-6">When can a Company Amend AOA?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-amber-50/30 p-6 rounded-xl border border-amber-100">
                <h4 className="font-bold text-amber-900 text-[14px] mb-2">Conversion of Company Type</h4>
                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">Switching between Private and Public status requires major changes to align with regulatory requirements.</p>
              </div>
              <div className="bg-amber-50/30 p-6 rounded-xl border border-amber-100">
                <h4 className="font-bold text-amber-900 text-[14px] mb-2">Business Expansion</h4>
                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">When the company's objectives evolve or existing articles need adjustment for growth.</p>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-6">
               <div className="text-center">
                  <div className="font-bold text-slate-900 text-sm mb-1">Business Objectives</div>
                  <div className="text-gray-400 text-xs">Activities evolving or expanding</div>
               </div>
               <div className="text-center">
                  <div className="font-bold text-slate-900 text-sm mb-1">Share Capital</div>
                  <div className="text-gray-400 text-xs">Increase or decrease capital</div>
               </div>
               <div className="text-center">
                  <div className="font-bold text-slate-900 text-sm mb-1">Company Name</div>
                  <div className="text-gray-400 text-xs">Rebranding or renaming</div>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-amber-800 mb-6">Procedure for AOA Amendment</h3>
            <div className="space-y-8 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-[2px] before:bg-amber-100">
              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white">1</div>
                <h4 className="font-bold text-gray-900 text-[14px] mb-1">Board Meeting</h4>
                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">Issue notice 7 days in advance. Pass a board resolution to propose the amendment.</p>
              </div>
              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white">2</div>
                <h4 className="font-bold text-gray-900 text-[14px] mb-1">General Meeting</h4>
                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">Issue 21 days notice. Pass a Special Resolution with 75% majority agreement.</p>
              </div>
              <div className="relative pl-10">
                <div className="absolute left-0 top-1 w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white">3</div>
                <h4 className="font-bold text-gray-900 text-[14px] mb-1">MGT-14 Filing</h4>
                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">File form MGT-14 with the ROC within 30 days of passing the resolution.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <div className="mt-0">
        <FAQAccordion category="aoa-amendment" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 mb-4">
        <DynamicPricingSection category="aoa-amendment" />
      </div>

      <PopularSearches />
      <Footer />

      <div className="fixed bottom-8 right-8 z-50">
        <div className="bg-gradient-to-r from-amber-700 to-amber-800 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer hover:scale-105 transition-all">
          <MessageCircle className="w-5 h-5" />
          <span className="font-bold text-xs uppercase tracking-widest">Live Chat with Experts</span>
        </div>
      </div>

    </div>
  );
}
