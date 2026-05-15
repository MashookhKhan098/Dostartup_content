"use client";

import React from "react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import CompanyComplianceHero from "../components/Registration/CompanyComplianceHero";
import { MessageCircle, Shield, Users, Briefcase, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function CompanyCompliancePage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans antialiased text-gray-800">
      <Navbar />

      <CompanyComplianceHero 
        heading="Professional Bookkeeping &"
        headingHighlight="Company Compliance"
        description="Stay worry-free with our dedicated compliance team. We handle AOC-4, MGT-7, ADT-1, and income tax filings while you focus on growing your business."
        features={[
          { text: "Dedicated Accountant Support" },
          { text: "Annual Return Filing (MCA)" },
          { text: "Income Tax Return (ITR-6)" },
          { text: "LEDGERS Software Access" }
        ]}
        buttonText="Get Compliant Now"
      />

      <main className="max-w-[1240px] mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-amber-200 transition-all">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6">
              <Users className="text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Dedicated Support</h3>
            <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
              Get an experienced accountant to manage your ledgers, vendor & customer reconciliations, and monthly close with precision.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-amber-200 transition-all">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Timely Filings</h3>
            <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
              End-to-end MCA compliance including filing of Annual Returns, DIR-3 KYC, and statutory registers.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:border-amber-200 transition-all">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-6">
              <Briefcase className="text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">LEDGERS Powered</h3>
            <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
              Experience seamless automation with real-time bank feeds, smart reconciliations, and audit-ready financial reports.
            </p>
          </div>
        </div>

        {/* Pricing Section - White Card */}
        <div className="bg-white p-1 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden mb-16">
           <DynamicPricingSection category="company-compliance" />
        </div>

        <FAQAccordion category="company-compliance" title="FAQs on Company Compliance" />

        <div className="mt-12 pb-16">
          <PopularSearches />
        </div>
      </main>

      <Footer />

      {/* WhatsApp CTA */}
      <div 
        onClick={() => window.open(`https://wa.me/919999644807`, "_blank")}
        className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-[#C15F3C] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:bg-amber-800 transition-all cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-bold text-sm tracking-tight">Live Chat with Experts</span>
      </div>
    </div>
  );
}
