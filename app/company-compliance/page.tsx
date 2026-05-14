"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useMemo, useState } from "react";
import { Star, ChevronDown, MessageCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import LiveChatCard from "../components/LiveChatCard";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

/* ------------------------------
 Assets & Data (unchanged)
 ------------------------------ */
const ASSETS = {
 logo: "/images/india-logo.jpg",
 hero: "/images/company-compliance.jpg",
 promoBlue: "/images/company-compliance.jpg",
 ledgers: "/images/ledgers.jpg",
 gstSave: "/images/india-flag.png",
 cards: {
 companyCompliance: "/images/company-compliance.jpg",
 dinEKyc: "/images/din.jpg",
 directorChange: "/images/Director-Change.jpg",
 removeDirector: "/images/remove-director.jpg",
 shareTransfer: "/images/hero1.jpg",
 moaAmendment: "/images/hero2.jpg",
 officeChange: "/images/hero3.jpg",
 capitalIncrease: "/images/company-compliance.jpg",
 form10bd: "/images/tax-notice.png",
 llpForm11: "/images/windup.png",
 strikeOffRevival: "/images/company-compliance.jpg",
 fdiRbi: "/images/FDI-filing-RBI.jpg",
 rera: "/images/company-compliance.jpg",
 opcCompliance: "/images/company-compliance.jpg",
 dpt3: "/images/company-compliance.jpg",
 aoaAmendment: "/images/company-compliance.jpg",
 lei: "/images/company-compliance.jpg",
 chargeCreate: "/images/company-compliance.jpg",
 chargeSatisfaction: "/images/company-compliance.jpg",
 dematShares: "/images/demat-hero.jpg",
 businessPlan: "/images/hero1.jpg",
 professionalTax: "/images/tax-notice.png",
 },
};

const MCA_DROPDOWN_LINKS = [
 { title: "Company Compliance", href: "/MCA/company-compliance" },
 { title: "Director Change", href: "/MCA/director-change" },
 { title: "AOA Amendment", href: "/MCA/aoa-amendment" },
 { title: "LLP Compliance", href: "/MCA/llp-compliance" },
 { title: "Remove Director", href: "/MCA/remove-director" },
 {
 title: "Authorized Capital Increase",
 href: "/authorized-capital-increase",
 },
 { title: "OPC Compliance", href: "/MCA/opc-compliance" },
 { title: "ADT-1 Filing", href: "/MCA/adt-1-filing" },
 { title: "Share Transfer", href: "/MCA/share-transfer" },
 { title: "Name Change - Company", href: "/MCA/name-change-company" },
 { title: "DPT-3 Filing", href: "/MCA/dpt-3-filing" },
 { title: "Demat of Shares", href: "/MCA/demat-of-shares" },
 { title: "Registered Office Change", href: "/MCA/registered-office-change" },
 { title: "LLP Form 11 Filing", href: "/MCA/llp-form-11-filing" },
 { title: "Winding Up - LLP", href: "/MCA/winding-up-llp" },
 { title: "DIN eKYC Filing", href: "/MCA/din-ekyc-filing" },
 { title: "Dormant Status Filing", href: "/MCA/dormant-status-filing" },
 { title: "Winding Up - Company", href: "MCA/winding-up-company" },
 { title: "DIN Reactivation", href: "/MCA/din-reactivation" },
 { title: "MOA Amendment", href: "/MCA/moa-amendment" },
 { title: "Commencement (INC-20A)", href: "/MCA/commencement-inc-20a" },
];

const categories = [
 {
 name: "Startup",
 icon: "/images/startup-icon.png",
 },
 {
 name: "Registrations",
 icon: "/images/registration-icon.png",
 },
 {
 name: "Trademark",
 icon: "/images/trademark-icon.png",
 },
 {
 name: "Goods & Services Tax",
 icon: "/images/gst.png",
 },
 {
 name: "Income Tax",
 icon: "/images/income-tax.png",
 },
 { name: "MCA", icon: "/images/mca.png" },
 {
 name: "Compliance",
 icon: "/images/compliance.png",
 },
 {
 name: "Consultation",
 icon: "/images/consultation.png",
 },
];

const services = [
 {
 id: 1,
 title: "Company Compliance",
 desc: "Maintain accounts, MCA compliance and more…",
 image: ASSETS.cards.companyCompliance,
 },
 {
 id: 2,
 title: "DIN eKYC Filing",
 desc: "Directors with DIN must submit e-Filing…",
 image: ASSETS.cards.dinEKyc,
 },
 {
 id: 3,
 title: "Director Change",
 desc: "Add a Director to the Board of Directors…",
 image: ASSETS.cards.directorChange,
 },
 {
 id: 4,
 title: "Remove Director",
 desc: "Resignation of a Director from the Board…",
 image: ASSETS.cards.removeDirector,
 },
 {
 id: 5,
 title: "Share Transfer",
 desc: "Transfer shares between individuals or groups…",
 image: ASSETS.cards.shareTransfer,
 },
 {
 id: 6,
 title: "MOA Amendment",
 desc: "MOA amendment for a private limited company…",
 image: ASSETS.cards.moaAmendment,
 },
 {
 id: 7,
 title: "Registered Office Change",
 desc: "Change of registered office…",
 image: ASSETS.cards.officeChange,
 },
 {
 id: 8,
 title: "Authorized Capital Increase",
 desc: "Increase authorised capital…",
 image: ASSETS.cards.capitalIncrease,
 },
 {
 id: 9,
 title: "Form 10BD Filing",
 desc: "Form 10BD filing for Section 8…",
 image: ASSETS.cards.form10bd,
 },
 {
 id: 10,
 title: "LLP Form 11 Filing",
 desc: "Annual return filing for LLP…",
 image: ASSETS.cards.llpForm11,
 },
 {
 id: 11,
 title: "Strike Off Company Reactivation",
 desc: "Revival of struck-off company…",
 image: ASSETS.cards.strikeOffRevival,
 },
 {
 id: 12,
 title: "FDI filing with RBI",
 desc: "FCGPR filing including CS…",
 image: ASSETS.cards.fdiRbi,
 },
 {
 id: 13,
 title: "RERA Registration",
 desc: "Registration for RERA…",
 image: ASSETS.cards.rera,
 },
 {
 id: 14,
 title: "OPC Compliance",
 desc: "OPC annual compliance…",
 image: ASSETS.cards.opcCompliance,
 },
 {
 id: 15,
 title: "DPT-3 Filing",
 desc: "DPT-3 filing for companies…",
 image: ASSETS.cards.dpt3,
 },
 {
 id: 16,
 title: "AOA Amendment",
 desc: "AOA amendment for Pvt Ltd…",
 image: ASSETS.cards.aoaAmendment,
 },
 {
 id: 17,
 title: "Legal Entity Identifier Code",
 desc: "Mandatory LEI for global finance…",
 image: ASSETS.cards.lei,
 },
 {
 id: 18,
 title: "Charge Creation",
 desc: "Register charges with ROC…",
 image: ASSETS.cards.chargeCreate,
 },
 {
 id: 19,
 title: "Charge Satisfaction",
 desc: "Report satisfaction of charge…",
 image: ASSETS.cards.chargeSatisfaction,
 },
 {
 id: 20,
 title: "Dematerialisation of Shares",
 desc: "Paperless demat process…",
 image: ASSETS.cards.dematShares,
 },
 {
 id: 21,
 title: "Business Plan",
 desc: "Pitch deck & model for funding…",
 image: ASSETS.cards.businessPlan,
 },
 {
 id: 22,
 title: "Professional Tax Return Filing",
 desc: "Mandatory for individuals…",
 image: ASSETS.cards.professionalTax,
 },
];



const faqs = [
 {
 question:
 "What are the mandatory annual filings for a private limited company?",
 answer:
 "Typically, a private limited company must file annual financial statements (AOC-4), annual return (MGT-7 or MGT-7A), income tax return, and maintain statutory registers and minutes. Some filings may vary depending on capital, turnover, and specific events in the company.",
 },
 {
 question: "Is it necessary to conduct an Annual General Meeting (AGM)?",
 answer:
 "Yes. The first AGM should be held within nine months from the end of the first financial year. Thereafter, an AGM must be held once every year within six months from the end of the financial year, with a maximum gap of fifteen months between two AGMs.",
 },
 {
 question: "What happens if statutory filings are delayed or missed?",
 answer:
 "Non-compliance can result in additional fees, penalties, and disqualification risks for directors. It may also impact your ability to raise capital, obtain banking facilities, or participate in government tenders.",
 },
 {
 question: "Can I manage all compliance online?",
 answer:
 "Yes. With a modern compliance platform, you can manage bookkeeping, upload documents, track due dates, and review filings entirely online while a professional team handles execution in the background.",
 },
 {
 question: "Do dormant or loss-making companies also have to file returns?",
 answer:
 "Yes. Even if the company has no revenue or is dormant, basic annual ROC filings and income tax return obligations usually remain, unless the entity has been formally closed as per law.",
 },
];

/* ------------------------------
 Small components
 ------------------------------ */

const Rating: React.FC = () => (
 <div className="rating-inline" aria-hidden>
 {[...Array(4)].map((_, i) => (
 <Star key={i} className="star" />
 ))}
 <svg
 className="star"
 viewBox="0 0 24 24"
 fill="currentColor"
 width="16"
 height="16"
 >
 <defs>
 <linearGradient id="halfGrad">
 <stop offset="50%" stopColor="currentColor" />
 <stop offset="50%" stopColor="transparent" />
 </linearGradient>
 </defs>
 <path
 fill="url(#halfGrad)"
 d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
 />
 </svg>
 <span className="rating-count">(5)</span>
 </div>
);

/* Standardization: Using global Footer and PopularSearches */



import CompanyComplianceHero from "../components/Registration/CompanyComplianceHero";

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
      />

      <main>
        <div className="max-w-[1240px] mx-auto px-6 py-12 flex flex-col gap-12">
          {/* LONG-FORM CONTENT: FLOWS IMMEDIATELY BELOW */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center lg:text-left hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Dedicated support, flexible cost</h2>
              <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
                Get an experienced accountant to manage your ledgers, vendor &
                customer reconciliations, bank reconciliations, and monthly
                close with precision and reliability - all at a fraction of the
                cost of a full-time hire.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-amber-800 mb-4">Accurate & timely compliance</h3>
              <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
                End-to-end MCA compliance for Pvt Ltd Companies & LLPs – filing
                of Annual Returns, DIR-3 KYC, director disclosures, and
                statutory registers. Automatic reminders keep you compliant.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold text-amber-800 mb-4">Powered by LEDGERS</h3>
              <p className="text-gray-500 text-[14px] leading-relaxed font-medium">
                Experience seamless automation with real-time bank feeds, smart
                reconciliations, integrated e-invoice/e-way bill generation,
                secure document vault, and audit-ready financial reports.
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="mt-0">
        <FAQAccordion category="company-compliance" title="FAQs on Company Compliance" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 mb-4">
        <DynamicPricingSection category="company-compliance" />
      </div>

      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-amber-700 hover:to-amber-800 transition-all cursor-pointer">
        <MessageCircle className="w-5 h-5" />
        <span className="font-semibold text-sm">Live Chat with Experts</span>
      </div>
    </div>
  );
}
