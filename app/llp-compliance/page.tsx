"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { ChevronRight, ShoppingBag, Star, Plus, CheckCircle, ShoppingCart } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import SidebarCart from "../components/SidebarCart";
import LlpComplianceHero from "../components/Registration/LlpComplianceHero";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  heroImage: "/images/llp-hero.jpg",
  man: "/images/company-compliance.jpg",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  companyCompliance: "/images/company-compliance.jpg",
};

export default function LLPCompliancePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800">
      <Navbar />

      <LlpComplianceHero
        heading="LLP Compliance"
        headingHighlight="Management"
        description="Simple, end-to-end LLP bookkeeping and compliance. Stay on top of all ROC and Income Tax deadlines for your Limited Liability Partnership."
        features={[
          { text: "Dedicated compliance team" },
          { text: "On-time ROC and tax filings" },
          { text: "Avoid penalties, delays and strike-off risk" }
        ]}
      />

      {/* Main Container */}
      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Section */}
        <section className="flex-1 space-y-12 overflow-hidden">

          <div className="space-y-12">
             {/* Feature Sections */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                   <h3 className="text-sm font-bold text-[#9e4a2d] mb-3 uppercase tracking-widest border-b border-amber-100 pb-2">Dedicated LLP compliance team</h3>
                   <p className="text-[13px] text-slate-500 font-bold leading-relaxed">Work with professionals who understand LLP structures, partner obligations and ROC rules so that nothing is missed and partners can focus on running the business.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                   <h3 className="text-sm font-bold text-[#9e4a2d] mb-3 uppercase tracking-widest border-b border-amber-100 pb-2">On-time ROC and tax filings</h3>
                   <p className="text-[13px] text-slate-500 font-bold leading-relaxed">Automated reminders and a clear compliance calendar keep Form 8, Form 11 and Income Tax filings on schedule, avoiding penalties and late fees.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                   <h3 className="text-sm font-bold text-[#9e4a2d] mb-3 uppercase tracking-widest border-b border-amber-100 pb-2">Powered by LEDGERS</h3>
                   <p className="text-[13px] text-slate-500 font-bold leading-relaxed">Use LEDGERS for real-time bookkeeping, reconciliations, document storage and partner reports, giving complete visibility into your LLP finances.</p>
                </div>
             </div>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="lg:w-80 flex-shrink-0 space-y-6">
           <div className="sticky top-28 space-y-6">
              
              <SidebarCart />
              
              <div className="bg-[#9e4a2d] p-6 rounded-2xl text-white shadow-xl text-center font-bold">
                 <div className="text-sm font-bold uppercase tracking-widest mb-2">Need Help?</div>
                 <p className="text-xs opacity-90 leading-tight">Our experts are here to help you stay compliant.</p>
              </div>
           </div>
        </aside>
      </main>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 mb-12">
        <DynamicPricingSection category="llp-compliance" />
      </div>

      <FAQAccordion category="llp-compliance" title="FAQs for LLP Compliance" />

      <PopularSearches />
      <Footer />

      {/* Floating CTA */}
      <div className="fixed right-6 bottom-6 flex flex-col gap-4 z-50">
         <div className="bg-gradient-to-r from-[#9e4a2d] to-[#8b4127] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 transition-all cursor-pointer group">
            <img src={ASSETS.whatsapp} alt="wa" className="w-6 h-6" />
            <span className="font-bold text-[15px]">Expert Chat</span>
         </div>
      </div>
    </div>
  );
}
