"use client";

import React from "react";
import { Star, CheckCircle, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import PopularSearches from "../components/PopularSearches";
import Footer from "../components/Footer";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/registered-office-change.png",
  whatsapp: "/images/whatsapp.png",
  din: "/images/din.jpg",
};

import LlpForm11Hero from "../components/Registration/LlpForm11Hero";

export default function LLPForm11Filing(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-900">
      <Navbar />

      <LlpForm11Hero 
        heading="LLP Form 11"
        headingHighlight="Annual Return Filing"
        description="File your LLP annual return (Form 11) quickly and accurately. We assist with form preparation, DSC requirements and submission to MCA."
        features={[
          { text: "Hassle-free Filing" },
          { text: "DSC & DIN Assistance" },
          { text: "Compliance Reminders" },
          { text: "End-to-end Support" }
        ]}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col gap-12">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-900 border-b pb-4">
                LLP Annual Return (Form 11)
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg font-bold">
                LLP Form 11 is the annual return that every Limited Liability Partnership must file with the Ministry of Corporate Affairs. It contains details of partners, partners' contributions and other statutory particulars for the relevant financial year.
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mb-10">
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-tight">Who Must File Form 11</h3>
                  <ul className="space-y-3 text-sm text-gray-700 font-bold">
                    <li className="flex items-center gap-3">
                       <CheckCircle className="w-5 h-5 text-[#C15F3C]" />
                       All registered LLPs must file Form 11 annually.
                    </li>
                    <li className="flex items-center gap-3">
                       <CheckCircle className="w-5 h-5 text-[#C15F3C]" />
                       Non-filing can attract penalties and late fees.
                    </li>
                  </ul>
                </div>
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-tight">Filing Timeline & Penalties</h3>
                  <p className="text-sm text-gray-600 font-bold leading-relaxed">
                    Form 11 must be filed within 60 days from the end of the financial year. Late filing attracts additional fees and penalties depending on the delay.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-[#C15F3C] rounded-full" />
                Key Contents of Form 11
              </h3>
              <div className="space-y-4 mb-8">
                {[
                  { title: "Partners' Details", desc: "Names, addresses and DIN/DPIN if applicable." },
                  { title: "Contribution Details", desc: "Capital contribution of partners." },
                  { title: "Registered Office", desc: "Confirmation of address as per records." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-white border border-transparent hover:border-gray-200 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0 text-[#C15F3C] font-bold border border-gray-100 group-hover:scale-110 transition-transform">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-bold">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-[#C15F3C] rounded-full" />
                Why Choose Us for Form 11
              </h3>
              <p className="text-gray-600 leading-relaxed font-bold">
                We prepare your Form 11, validate partner information, assist with DSC signing and submit the form to MCA to ensure a compliant annual return.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4">
                Documents Required for Form 11
              </h3>
              <div className="grid md:grid-cols-1 gap-4">
                {[
                  "Partners' PAN and address proof",
                  "Details of partners' capital contribution",
                  "DSC of designated partner (if required)"
                ].map((doc, i) => (
                  <div key={i} className="flex gap-4 items-center p-4 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:border-[#C15F3C] transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 border border-gray-100">
                       <CheckCircle className="w-6 h-6 text-[#C15F3C]" />
                    </div>
                    <span className="text-sm font-bold text-gray-700">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
      </main>

      {/* Dynamic Sections */}
      <DynamicPricingSection category="llp-form-11-filing" />
      <FAQAccordion category="llp-form-11-filing" title="FAQs for LLP Form 11" />

      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-6 bottom-6 bg-[#C15F3C] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:bg-[#a74a2f] active:scale-95 transition-all cursor-pointer">
        <img src="/images/whatsapp.png" alt="whatsapp" className="w-6 h-6" />
        <span className="font-bold tracking-tight">Live Chat</span>
      </div>
    </div>
  );
}
