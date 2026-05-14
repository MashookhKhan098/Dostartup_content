"use client";

import React from "react";
import { ChevronRight, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/share-transfer-hero.jpg",
  man: "/images/company-compliance.jpg",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  adRight1: "/images/company-compliance.jpg",
  dinEkyc: "/images/din.jpg",
};

import ShareTransferHero from "../components/Registration/ShareTransferHero";

export default function ShareTransferPage(): React.ReactElement {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800">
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-12">

          {/* Article */}
          <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 border-b pb-4">
              Private Limited Company Share Transfer
            </h1>

            <div className="space-y-6 text-sm sm:text-[15px] leading-7 text-gray-700 font-bold">
              <p>
                The Share Transfer Procedure in a Private Limited Company is a structured process that facilitates transferring ownership of
                shares from one individual to another. Shares represent portions of ownership within a company, and transfers are regulated by
                the Companies Act 2013 and the company's Articles of Association (AOA).
              </p>

              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" /> Meaning of Share Transfer
              </h3>
              <p>
                Share transfer refers to the process where a shareholder voluntarily transfers their ownership rights — and associated
                obligations — to another person. Transfers follow the terms in the company's AOA and central laws.
              </p>

              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" /> Key Regulations for Transfer of Shares
              </h3>
              <p>
                The transfer of shares in a private company is governed by Section 56(1) & (3) of the Companies Act, 2013, and the
                Companies (Share Capital and Debentures) Rules, 2014, along with the company's AOA.
              </p>

              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" /> Documents Required for Share Transfer
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li className="hover:text-amber-700 cursor-pointer transition-colors">Share Transfer Deed: SH-4 signed by transferor & transferee</li>
                <li className="hover:text-amber-700 cursor-pointer transition-colors">Original Share Certificate</li>
                <li className="hover:text-amber-700 cursor-pointer transition-colors">PAN Card copy of transferee</li>
                <li className="hover:text-amber-700 cursor-pointer transition-colors">Board Resolution approving transfer</li>
                <li className="hover:text-amber-700 cursor-pointer transition-colors">Stamp duty payment evidence</li>
              </ul>

              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" /> Share Transfer Process (Summary)
              </h3>
              <ol className="list-decimal pl-5 space-y-2 text-gray-600">
                <li>Review AOA for restrictions & pre-emptive rights.</li>
                <li>Transferor issues notice to directors and initiates valuation (if required).</li>
                <li>Execute SH-4, pay stamp duty and attach share certificate.</li>
                <li>Submit documents to company & obtain board approval.</li>
                <li>Company issues new share certificate to transferee.</li>
              </ol>

              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" /> How We Help
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li>Document preparation and stamping guidance.</li>
                <li>Board resolution & meeting support.</li>
                <li>Processing SH-4 and follow up until share certificate issue.</li>
              </ul>
            </div>
          </article>
        </main>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <DynamicPricingSection category="share-transfer" />
      </div>

      <FAQAccordion category="share-transfer" title="FAQs on Share Transfer" />
      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-amber-700 hover:to-amber-800 transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
        <span className="font-semibold text-sm">Live Chat with Experts</span>
      </div>
    </div>
  );
}
