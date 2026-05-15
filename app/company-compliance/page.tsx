"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useMemo, useState } from "react";
import { Star, ChevronDown } from "lucide-react";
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
 logo: "/logo2.png",
 hero: "/images/dostartup-compliance.png",
 promoBlue: "/images/dostartup-compliance.png",
 ledgers: "/images/ledgers.jpg",
 gstSave: "/images/india-flag.png",
 cards: {
 companyCompliance: "/images/dostartup-compliance.png",
 dinEKyc: "/images/din.jpg",
 directorChange: "/images/Director-Change.jpg",
 removeDirector: "/images/remove-director.jpg",
 shareTransfer: "/images/hero1.jpg",
 moaAmendment: "/images/hero2.jpg",
 officeChange: "/images/hero3.jpg",
 capitalIncrease: "/images/dostartup-compliance.png",
 form10bd: "/images/tax-notice.png",
 llpForm11: "/images/windup.png",
 strikeOffRevival: "/images/dostartup-compliance.png",
 fdiRbi: "/images/FDI-filing-RBI.jpg",
 rera: "/images/dostartup-compliance.png",
 opcCompliance: "/images/dostartup-compliance.png",
 dpt3: "/images/dostartup-compliance.png",
 aoaAmendment: "/images/dostartup-compliance.png",
 lei: "/images/dostartup-compliance.png",
 chargeCreate: "/images/dostartup-compliance.png",
 chargeSatisfaction: "/images/dostartup-compliance.png",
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


/* ------------------------------
 Page
 ------------------------------ */

export default function CompanyCompliancePage(): React.ReactElement {
 const [companyInput, setCompanyInput] = useState("");
 const [gstChecked, setGstChecked] = useState(false);

 const basicBullets = useMemo(
 () => [
 "Accountant",
 "MCA Compliance",
 "ADT-1",
 "ITR-6 Filing",
 "DIN eKYC (for 2 Directors)",
 "Commencement of Business",
 "LEDGERS Accounting Software",
 ],
 []
 );

 const popularTags = [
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

 return (
 <div className="page">
 {/* Imported Navbar */}
 <Navbar />

 <main>
 {/* Top hero banner */}
 <section className="site-banner">
 <div className="banner-inner">
 <div className="banner-cta">
 {/* Badge */}
 <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 mb-4">
 <div className="w-1.5 h-1.5 bg-amber-600 rounded-full" />
 <span className="text-xs font-medium text-amber-700">MCA COMPLIANCE</span>
 </div>

 <h1 className="lead-title">
 Hassle-free bookkeeping, MCA and Income Tax compliance
 </h1>
 <p className="lead-sub">
 Solutions for companies and LLPs managed with LEDGERS platform
 and dedicated compliance teams.
 </p>

 {/* Trust Badges */}
 <div className="flex items-center gap-3 mt-6">
 <div className="flex -space-x-1.5">
 {[1, 2, 3].map((i) => (
 <div key={i} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 border-2 border-white shadow-sm" />
 ))}
 </div>
 <span className="text-xs sm:text-sm text-gray-600">Trusted by 10,000+ businesses</span>
 </div>

 <form
 className="hero-form"
 onSubmit={(e) => {
 e.preventDefault();
 alert(
 `Demo requested for "${companyInput || "Unnamed company"}"`
 );
 }}
 >
 <input
 id="company-name"
 className="hero-input"
 placeholder="ENTER COMPANY NAME"
 aria-label="Enter company name"
 value={companyInput}
 onChange={(e) => setCompanyInput(e.target.value)}
 />
 <button type="submit" className="hero-button">
 Book Demo
 </button>
 </form>
 </div>

 <div className="banner-media">
 <div className="media-frame">
 <img src={ASSETS.hero} alt="MCA hero" />
 <div className="media-badge bg-gradient-to-r from-amber-600 to-amber-700">
 MCA Compliance Simplified
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Benefits boxed style matching screenshot */}
 <section className="benefits-section boxed" aria-label="Benefits">
 <div className="benefits-inner">
 <div className="benefit-card hover:border-amber-200 transition-colors">
 <div className="benefit-icon-wrap bg-amber-100">
 <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
 <path
 fill="#C15F3C"
 d="M12 12a3 3 0 100-6 3 3 0 000 6zm0 2c-3.866 0-7 1.79-7 4v1h14v-1c0-2.21-3.134-4-7-4z"
 />
 </svg>
 </div>
 <h3 className="text-amber-800">Dedicated support, flexible cost</h3>
 <p>
 Get an experienced accountant to manage your ledgers, vendor &
 customer reconciliations, bank reconciliations, and monthly
 close with precision and reliability - all at a fraction of the
 cost of a full-time hire.
 </p>
 </div>

 <div className="benefit-card hover:border-amber-200 transition-colors">
 <div className="benefit-icon-wrap bg-amber-100">
 <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
 <path
 fill="#C15F3C"
 d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zM10.6 14.6l-2.1-2.1 1.4-1.4 0.7 0.7 3.9-3.9 1.4 1.4-5.3 5.3z"
 />
 </svg>
 </div>
 <h3 className="text-amber-800">Accurate & timely compliance</h3>
 <p>
 End-to-end MCA compliance for Pvt Ltd Companies & LLPs – filing
 of Annual Returns, DIR-3 KYC, director disclosures, and
 statutory registers. Automatic reminders keep you compliant.
 </p>
 </div>

 <div className="benefit-card hover:border-amber-200 transition-colors">
 <div className="benefit-icon-wrap bg-amber-100">
 <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
 <path
 fill="#C15F3C"
 d="M13 3L11 3V13l8 4-1 1-7-3V4h2zM4 15v4h8v-4H4z"
 />
 </svg>
 </div>
 <h3 className="text-amber-800">Powered by LEDGERS</h3>
 <p>
 Experience seamless automation with real-time bank feeds, smart
 reconciliations, integrated e-invoice/e-way bill generation,
 secure document vault, and audit-ready financial reports.
 </p>
 </div>
 </div>
 </section>



 <div className="max-w-[1160px] mx-auto">
   <DynamicPricingSection category="company-compliance" />
 </div>

 {/* FAQ SECTION */}
 <FAQAccordion />

 </main>

 <PopularSearches />
 <Footer />

 {/* Floating WhatsApp style CTA */}
 <div
 className="whatsapp-cta"
 role="button"
 aria-label="Live chat with experts"
 suppressHydrationWarning
 onClick={() => alert("Open WhatsApp chat")}
 >
 <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
 <path
 fill="#fff"
 d="M12 2a10 10 0 00-8.66 14.2L2 22l5.93-1.7A10 10 0 1012 2z"
 />
 </svg>
 <span>Live Chat with Experts</span>
 </div>

 {/* ---------- Styles (merged + updated) ---------- */}
 <style jsx>{`
 :global(body) {
 margin: 0;
 font-family: system-ui, -apple-system, "Segoe UI", Roboto,
 "Helvetica Neue", Arial;
 background: #F4F3EE;
 color: #0f172a;
 }

 .page {
 min-height: 100vh;
 }

 /* Hero */
 .site-banner {
 padding: 28px 16px 44px;
 }
 .banner-inner {
 max-width: 1160px;
 margin: 0 auto;
 display: grid;
 grid-template-columns: 1.4fr 1fr;
 gap: 32px;
 align-items: center;
 }
 .banner-cta {
 color: #0b2545;
 padding: 30px;
 }
 .lead-title {
 font-size: 36px;
 margin: 10px 0;
 color: #0b2545;
 line-height: 1.15;
 }
 .lead-sub {
 color: #475569;
 font-size: 15px;
 line-height: 1.6;
 }
 .hero-form {
 margin-top: 18px;
 display: flex;
 gap: 12px;
 align-items: center;
 }
 .hero-input {
 flex: 1;
 background: #fff;
 color: #0b2545;
 border-radius: 999px;
 padding: 12px 16px;
 border: 1px solid #e6eef8;
 font-size: 14px;
 box-shadow: 0 6px 18px rgba(11, 37, 85, 0.04);
 }
 .hero-button {
 border-radius: 999px;
 background: #C15F3C;
 color: white;
 border: none;
 padding: 12px 20px;
 font-weight: 700;
 cursor: pointer;
 box-shadow: 0 8px 20px rgba(193, 95, 60, 0.15);
 transition: all 0.3s ease;
 }
 .hero-button:hover {
 background: #A74A2F;
 }

  .banner-media .media-frame {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  background: transparent;
  padding: 0;
  }
 .media-frame img {
 width: 100%;
 height: 420px;
 object-fit: contain;
 display: block;
 }
  .media-badge {
  position: absolute;
  left: 60px;
  bottom: 20px;
 color: white;
 padding: 10px 16px;
 border-radius: 999px;
 font-weight: 600;
 }

 /* Pricing */
 .pricing-section {
 padding: 44px 16px;
 }
 .pricing-inner {
 max-width: 1160px;
 margin: 0 auto;
 }
 .pricing-header {
 text-align: center;
 margin-bottom: 20px;
 }
 .pricing-header h2 {
 font-size: 26px;
 margin-bottom: 6px;
 color: #0b2545;
 }
 .pricing-cards {
 display: grid;
 grid-template-columns: repeat(3, 1fr);
 gap: 18px;
 }
 .pricing-card {
 background: white;
 border-radius: 12px;
 border: 1px solid #eef2fb;
 padding: 22px;
 box-shadow: 0 12px 30px rgba(15, 23, 42, 0.04);
 position: relative;
 min-height: 360px;
 transition: all 0.3s ease;
 }
 .pricing-card:hover {
 border-color: #C15F3C;
 box-shadow: 0 12px 30px rgba(193, 95, 60, 0.1);
 }
 .pricing-card.popular {
 border-color: #C15F3C;
 box-shadow: 0 12px 40px rgba(193, 95, 60, 0.15);
 }
 .popular-chip {
 position: absolute;
 top: -12px;
 left: 50%;
 transform: translateX(-50%);
 color: white;
 padding: 6px 12px;
 border-radius: 999px;
 font-size: 12px;
 }
 .card-top {
 margin-bottom: 14px;
 }
 .card-title {
 font-weight: 700;
 font-size: 16px;
 }
 .card-price {
 font-size: 28px;
 font-weight: 800;
 margin-top: 8px;
 }
 .select-btn {
 margin-top: 12px;
 width: 100%;
 padding: 12px 0;
 border-radius: 999px;
 color: white;
 border: none;
 cursor: pointer;
 font-size: 14px;
 }
 .plan-features {
 margin-top: 14px;
 list-style: none;
 padding: 0;
 display: flex;
 flex-direction: column;
 gap: 10px;
 color: #475569;
 font-size: 13px;
 }
 .plan-features li {
 display: flex;
 gap: 10px;
 align-items: center;
 padding-bottom: 6px;
 border-bottom: 1px dashed #eef2fb;
 }
 .feat-check {
 font-weight: 700;
 }

 /* Benefits boxed */
 .benefits-section.boxed {
 padding: 26px 16px 18px;
 }
 .benefits-inner {
 max-width: 1160px;
 margin: 0 auto;
 display: grid;
 grid-template-columns: repeat(3, 1fr);
 gap: 18px;
 }
 .benefit-card {
 background: linear-gradient(
 180deg,
 rgba(255, 255, 255, 0.9),
 rgba(255, 255, 255, 0.85)
 );
 border: 1px solid rgba(15, 23, 42, 0.04);
 border-radius: 12px;
 padding: 22px;
 box-shadow: 0 6px 22px rgba(11, 37, 85, 0.03);
 text-align: center;
 min-height: 160px;
 display: flex;
 flex-direction: column;
 gap: 10px;
 justify-content: center;
 }
 .benefit-icon-wrap {
 width: 48px;
 height: 48px;
 margin: 0 auto;
 display: flex;
 align-items: center;
 justify-content: center;
 border-radius: 999px;
 box-shadow: 0 6px 16px rgba(11, 37, 85, 0.04);
 }
 .benefit-card h3 {
 margin: 0;
 font-size: 18px;
 font-weight: 700;
 }
 .benefit-card p {
 margin: 0;
 color: #475569;
 font-size: 14px;
 line-height: 1.6;
 }

 /* Popular searches */
 .tags-section.popular-searches {
 padding: 22px 16px 36px;
 }
 .tags-card {
 max-width: 1160px;
 margin: 0 auto;
 background: linear-gradient(
 180deg,
 rgba(255, 255, 255, 0.96),
 rgba(248, 250, 252, 0.96)
 );
 border-radius: 12px;
 padding: 18px;
 border: 1px solid rgba(14, 45, 92, 0.04);
 box-shadow: 0 10px 30px rgba(11, 37, 85, 0.03);
 }
 .tags-card h3 {
 margin: 0 0 12px 0;
 font-size: 16px;
 }
 .tags-grid {
 display: flex;
 flex-wrap: wrap;
 gap: 8px;
 }
 .tag-pill {
 background: #FDF1EC;
 color: #C15F3C;
 padding: 6px 10px;
 border-radius: 999px;
 font-size: 13px;
 border: 1px solid rgba(193, 95, 60, 0.15);
 box-shadow: inset 0 -1px 0 rgba(255, 255, 255, 0.6);
 cursor: pointer;
 transition: all 0.2s ease;
 }
 .tag-pill:hover {
 background: #FAE5DC;
 transform: translateY(-1px);
 }

 /* Content + sidebar (minimal) */
 .content-section {
 padding: 18px 16px 36px;
 }
 .content-inner {
 max-width: 1160px;
 margin: 0 auto;
 display: grid;
 grid-template-columns: 2.1fr 1fr;
 gap: 24px;
 align-items: start;
 }
 .whatsapp-card {
 background: white;
 border-radius: 12px;
 padding: 20px;
 border: 1px solid #eef2fb;
 text-align: left;
 box-shadow: 0 6px 16px rgba(11, 37, 85, 0.03);
 }
 .whatsapp-title {
 font-weight: 700;
 margin-bottom: 8px;
 font-size: 16px;
 }

 /* WhatsApp CTA */
 .whatsapp-cta {
 position: fixed;
 right: 18px;
 bottom: 18px;
 background: #C15F3C;
 color: white;
 padding: 12px 18px;
 border-radius: 999px;
 display: flex;
 gap: 8px;
 align-items: center;
 box-shadow: 0 10px 30px rgba(193, 95, 60, 0.22);
 cursor: pointer;
 z-index: 100;
 transition: all 0.3s ease;
 }
 .whatsapp-cta:hover {
 background: #A74A2F;
 transform: scale(1.05);
 }
 .whatsapp-cta svg {
 flex: 0 0 auto;
 }

 /* helpers */
 .rating-inline {
 display: flex;
 align-items: center;
 gap: 6px;
 }
 .rating-inline .star {
 width: 16px;
 height: 16px;
 color: #f59e0b;
 }
 .rating-count {
 color: #64748b;
 font-size: 12px;
 }

 /* responsive adjustments */
 @media (max-width: 1024px) {
 .banner-inner {
 grid-template-columns: 1fr;
 padding: 20px;
 }
 .pricing-cards {
 grid-template-columns: repeat(2, 1fr);
 }
 .benefits-inner {
 grid-template-columns: repeat(2, 1fr);
 }
 .content-inner {
 grid-template-columns: 1fr;
 }
 }
 @media (max-width: 768px) {
 .pricing-cards {
 grid-template-columns: 1fr;
 }
 .hero-form {
 flex-direction: column;
 }
 .hero-button {
 width: 100%;
 }
 .benefits-inner {
 grid-template-columns: 1fr;
 }
 .tags-grid {
 gap: 6px;
 }
 }
 `}</style>
 </div>
 );
}
