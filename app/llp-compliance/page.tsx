"use client";

/* eslint-disable @next/next/no-img-element */

import React from "react";
import { MessageCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import SidebarCart from "../components/SidebarCart";
import LlpComplianceHero from "../components/Registration/LlpComplianceHero";

export default function LLPCompliancePage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800 font-sans antialiased">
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

      <main className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          <div className="flex-1 space-y-12">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-amber-200 transition-all">
                   <h3 className="text-sm font-bold text-[#C15F3C] mb-4 uppercase tracking-widest border-b border-amber-50 pb-3">Dedicated Support</h3>
                   <p className="text-[13px] text-slate-600 font-bold leading-relaxed">Work with professionals who understand LLP structures, partner obligations and ROC rules so that nothing is missed.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-amber-200 transition-all">
                   <h3 className="text-sm font-bold text-[#C15F3C] mb-4 uppercase tracking-widest border-b border-amber-50 pb-3">On-time Filings</h3>
                   <p className="text-[13px] text-slate-600 font-bold leading-relaxed">Automated reminders and a clear compliance calendar keep Form 8, Form 11 and Income Tax filings on schedule.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-amber-200 transition-all">
                   <h3 className="text-sm font-bold text-[#C15F3C] mb-4 uppercase tracking-widest border-b border-amber-50 pb-3">LEDGERS Powered</h3>
                   <p className="text-[13px] text-slate-600 font-bold leading-relaxed">Use LEDGERS for real-time bookkeeping, reconciliations, and partner reports, giving complete visibility.</p>
                </div>
             </div>

             <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <DynamicPricingSection category="llp-compliance" />
             </div>
          </div>

          <aside className="w-full lg:w-[380px] flex-shrink-0 space-y-8 sticky top-28">
             <SidebarCart />
             
             <div 
               onClick={() => window.open(`https://wa.me/919999644807`, "_blank")}
               className="bg-[#C15F3C] p-8 rounded-3xl text-white shadow-xl text-center cursor-pointer hover:bg-amber-800 transition-all"
             >
                <div className="flex justify-center mb-4">
                   <MessageCircle size={32} />
                </div>
                <div className="text-sm font-bold uppercase tracking-widest mb-2">Need Help?</div>
                <p className="text-xs font-bold opacity-90 leading-tight">Our experts are here to help you stay compliant. Chat with us now.</p>
             </div>
          </aside>
        </div>

        <div className="mt-12">
          <FAQAccordion category="llp-compliance" title="FAQs for LLP Compliance" />
        </div>

        <div className="mt-4 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />
    </div>
  );
}
