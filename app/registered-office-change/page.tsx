"use client";

import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

const ASSETS = {
  logo: "/logo2.png",
  hero: "/images/registered-office-change.png",
  cards: {
    compliance: "/images/dostartup-compliance.png",
    dinEKyc: "/images/din.jpg",
  },
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  cartIcon: "/images/cart-icon.svg",
  indiaFlag: "/images/india-flag.png",
  adRight1: "/images/dostartup-compliance.png",
  dinEkyc: "/images/din.jpg",
};

const POPULAR_SEARCHES = [
  "Partnership",
  "Limited Liability Partnership",
  "Digital Signature",
  "Copyright Registration",
  "Unified Portal",
  "PAN Card Download",
  "Nadakacheri",
  "Flipkart Seller",
  "Caste Certificate",
  "IAY",
  "EPFO Passbook",
  "Domicile Certificate",
  "Udyog Aadhaar",
  "PF Withdrawal",
  "Karnataka One",
  "Encumbrance Certificate",
  "Bonafide Certificate",
  "Instant PAN Card",
  "E PAN Card",
  "Income Certificate",
  "Marriage Certificate",
  "Passport Renewal",
  "Nivesh Mitra",
  "MSME Registration",
  "Experience Certificate",
  "Trademark Status",
  "Trade License",
  "Domicile",
  "eMitra",
  "UAN",
  "PICME",
  "Resignation Letter Format",
  "Ration Card",
  "TNREGINET",
  "RAJSSP",
  "LLP Compliance",
  "Form 16",
  "Police Clearance Certificate",
  "OBC Certificate",
  "Jamabandi",
  "Mee Bhoomi",
  "SC Certificate",
  "UAN Login",
  "eAadhaar Download",
  "Linking Aadhaar To Bank Accounts",
  "mAadhaar",
  "Aadhaar Enrollment Centre",
  "UAN Passbook",
  "Amazon How to Sell",
  "PAN Card Apply",
  "EPFO Unified Portal",
];

import RegisteredOfficeChangeHero from "../components/Registration/RegisteredOfficeChangeHero";

export default function RegisteredOfficeChange() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800">
      <Navbar />

      <RegisteredOfficeChangeHero 
        heading="Registered"
        headingHighlight="Office Change"
        description="Change your company's registered office address with complete MCA compliance. We handle all documentation and filings for a seamless process."
        features={[
          { text: "Fast & Compliant Process" },
          { text: "Expert MCA Guidance" },
          { text: "Complete Documentation Support" },
          { text: "Government Filing Included" }
        ]}
      />

      {/* Main content with left column & right sidebar */}
      <main className="max-w-[1180px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* content column (span 2 on large) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Article */}
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
              <h2 className="text-2xl font-bold mb-3 text-slate-900">
                Company Registered Office Change
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                A company's registered office is its official address, listed
                with the Registrar of Companies (ROC), where all formal
                communications are received. It's a legal requirement for
                companies to maintain a registered office, and this address
                must be disclosed in a company's foundational documents, such
                as the Memorandum of Association (MOA) and Articles of
                Association (AOA).
              </p>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Key Reasons for Changing a Company's Registered Office Address
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-600 mb-4 font-medium">
                <li>
                  Better Location: Moving closer to customers or suppliers.
                </li>
                <li>
                  Growth and Expansion: Consolidating offices or accommodating
                  team growth.
                </li>
                <li>Cost Savings: Lower rent, taxes, or operating costs.</li>
                <li>
                  Legal Compliance: Requirements to be based in certain areas.
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Four Key Scenarios - Change of Registered Office
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                The company address change can occur within the same city,
                across cities, or even in a different state or region,
                depending on the company's needs and strategic decisions.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Company Registered Office Change Within Local Limits of City,
                Town, or Village
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                When a company decides for a change within the same city,
                specific steps must be followed to ensure compliance with the
                Companies Act and ROC guidelines.
              </p>

              <ul className="space-y-2 ml-4 text-gray-600 mb-4 list-disc font-medium">
                <li>
                  <strong>Board of Directors Meeting:</strong> Convene a
                  meeting and pass a board resolution to approve the shift.
                </li>
                <li>
                  <strong>Filing with ROC - INC-22:</strong> File INC-22
                  within the prescribed timeline with supporting documents
                  such as utility bill and address proof.
                </li>
                <li>
                  <strong>Updating Company Records:</strong> After ROC
                  approval, update letterheads, banners and other official
                  records.
                </li>
              </ul>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Registered Office Change From One City to Another Within the
                Same ROC Jurisdiction
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                This involves passing resolutions, holding general meetings
                (if required), and filing appropriate forms like MGT-14 and
                INC-22 as applicable.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Registered Office Change From One ROC Jurisdiction to Another
                Within the Same State
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                Shifting the registered office from one ROC jurisdiction to
                another within the same state requires a slightly more
                detailed procedure including affidavits, public notices, and
                possibly filing INC-23 with the Regional Director.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Change of Registered Office from One State to Another State
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                This is the most detailed and time-consuming, requiring board
                resolutions, general meetings, creditor notices, newspaper
                advertisements and approvals from the Regional Director and
                ROC.
              </p>

              <div className="mt-6">
                <h3 className="text-2xl font-bold mb-4 text-slate-900">
                  Why DoStartup for Registered Office Address Change
                  Compliance?
                </h3>
                <p className="text-gray-600 leading-relaxed font-medium">
                  DoStartup offers expert guidance and hands-on support
                  throughout the entire process, from board resolution
                  templates to ROC filings, ensuring a smooth and compliant
                  transition.
                </p>
              </div>
            </div>

            {/* Documents / Steps section */}
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
              <h3 className="text-2xl font-bold mb-4 text-slate-900">
                Documents Required for Changing Registered Office
              </h3>
              <ul className="space-y-3 text-gray-600 font-medium">
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-[#C15F3C] mt-1 flex-shrink-0" />
                  <span>Certified true copies of board resolution</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-[#C15F3C] mt-1 flex-shrink-0" />
                  <span>Proof of new registered office address (utility bill not older than 2 months)</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-[#C15F3C] mt-1 flex-shrink-0" />
                  <span>Minutes of general meeting (if required)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-6 relative">
            <div className="sticky top-28 z-30">
              <SidebarCart />
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <h4 className="font-semibold mb-3 text-slate-900">
                Related Guides
              </h4>
              <ul className="text-sm space-y-3 font-medium">
                <li>
                  <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
                    Registered Office of a Company
                  </a>
                </li>
                <li>
                  <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
                    Documents Required for Company Registration
                  </a>
                </li>
                <li>
                  <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
                    Advantages of Registering a Company
                  </a>
                </li>
                <li>
                  <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
                    Features of a Company
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-200">
              <img
                src={ASSETS.cards.compliance}
                alt="Company Compliance"
                className="rounded w-full"
              />
              <div className="mt-3 font-medium text-slate-900">
                Company Compliance
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-200">
              <img
                src={ASSETS.cards.dinEKyc}
                alt="DIN eKYC"
                className="rounded w-full"
              />
              <div className="mt-3 font-medium text-slate-900">
                DIN eKYC Filing
              </div>
            </div>

          </aside>
        </div>

      </main>

      <section className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="registered-office-change" />
      </section>

      <main className="max-w-[1180px] mx-auto px-6 pb-12">
        <div className="mt-6">
          <FAQAccordion category="registered-office-change" />
        </div>
      </main>

      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-6 bottom-6 bg-gradient-to-r from-[#C15F3C] to-[#C15F3C] text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-[#C15F3C]/90 hover:to-[#C15F3C]/90 transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
        <span className="font-semibold text-sm">Live Chat with Experts</span>
      </div>
    </div>
  );
}
