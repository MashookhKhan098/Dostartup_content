"use client";


import React, { useState } from "react";
import {
 Star,
 ChevronRight,
 ShoppingBag,
 Plus,
 CheckCircle,
} from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import AuthorizedCapitalIncreaseHero from "../components/Registration/AuthorizedCapitalIncreaseHero";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

const ASSETS = {
 logo: "/logo2.png",
 hero: "/images/dostartup-mca-hero.png",
 cards: {
        compliance: "/images/dostartup-compliance.png",
        dinEKyc: "/images/din.jpg",
  },
  footerBg: "/images/footer-bg.png",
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

export default function AuthorizedCapitalIncrease() {
 const [gstChecked, setGstChecked] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800">
      <Navbar />

      <AuthorizedCapitalIncreaseHero
        heading="Increase Authorized"
        headingHighlight="Capital"
        description="Easily increase your company's authorized capital with full MCA compliance. Our team manages all filings and documentation for a smooth, hassle-free process."
        features={[
          { text: "Fast and MCA-Compliant Process" },
          { text: "Expert MCA Guidance" },
          { text: "Complete Documentation Support" },
          { text: "Government Filing Assistance Included" }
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
                Company Authorized Capital Increase
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                Each business needs more funds over time to run business. These
                funds can be required on a long- and short-term basis. A
                short-term need can be satisfied by taking loans and advances.
                But in the long run, the company will require more funds. For a
                Private Limited Company, this can be done by increasing the
                company's authorised capital. Since the private limited company
                is governed and regulated under the Companies Act to make changes
                in the structure, it is necessary to follow the Act and the
                rules stated.
              </p>

              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                DoStartup makes it easy to increase your company's authorised
                capital. Our experts guide you through every step, ensuring a
                hassle-free experience.
              </p>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                What is Authorized Capital?
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                According to Section 2 (8) of the Companies Act 2013, “Authorized
                Capital” is the capital authorised by the company's memorandum
                to be the maximum amount of the share capital of the company.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Authorised and Paid-Up Capital of a Company
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                Authorised share capital represents the total potential value of
                shares a company can issue. In contrast, paid-up capital is the
                actual value of shares that have been fully issued, subscribed
                to, and paid for by shareholders. The company cannot exceed its
                authorised share capital with its paid-up capital.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Authorised Share Capital Increase
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                Authorized share capital increase refers to raising the maximum
                amount of share capital that a company is legally permitted to
                issue to its shareholders. This is typically achieved through an
                amendment to the company's Memorandum of Association (MOA).
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Amending the MOA for Increasing Authorized Capital
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                During formation the initial authorised and paid-up capital
                levels are established in the company's MOA. To issue new shares
                beyond that cap, an amendment to the MOA is required.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Reasons for Increasing Authorized Share Capital
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-600 mb-4 font-medium">
                <li>Addressing significant financial needs</li>
                <li>Funding new business initiatives</li>
                <li>Facilitating mergers or acquisitions</li>
                <li>Issuing additional shares</li>
                <li>Converting debt into equity</li>
              </ul>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Documents Required for Authorized Share Capital Increase
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                Specific documentation must be submitted within 30 days
                following shareholder approval to formalise an increase in
                authorised share capital. For private companies, this involves
                submitting the resolution through e-form SH-7, while the
                submission of e-form MGT-14 is not required in some cases —
                ensure the following documents are prepared:
              </p>
              <ul className="list-disc pl-5 mt-3 text-gray-600 space-y-2 font-medium">
                <li>The latest amended version of the MOA</li>
                <li>Updated AoA if applicable</li>
                <li>Copy of the ordinary resolution approved by shareholders</li>
              </ul>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Procedure to Increase Authorized Share Capital
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                The process involves reviewing AoA, convening board meeting,
                passing resolutions, conducting EGM and filing required forms
                (MGT-14, SH-7) within prescribed timelines.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Regulatory Filings
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                After resolutions, file Form MGT-14 (if applicable) and Form
                SH-7 within 30 days along with supporting documents, stamp duty
                payment and applicable fees.
              </p>

              <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-900">
                Penalties for Non-Compliance
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed font-medium">
                Late filing of SH-7 attracts penalties (e.g. Rs.1,000 per day for
                delays in SH-7) subject to caps. Section 450 also covers
                penalties for other non-compliances.
              </p>

              <div className="mt-6">
                <h3 className="text-2xl font-bold mb-4 text-slate-900">
                  Why Choose DoStartup for Authorized Capital Increase
                </h3>
                <ul className="list-disc pl-5 mt-3 text-gray-600 space-y-2 font-medium">
                  <li>Expert MOA amendment guidance</li>
                  <li>MGT-14 filing support</li>
                  <li>Seamless SH-7 submission</li>
                  <li>End-to-end assistance from start to finish</li>
                </ul>
              </div>
            </div>

            {/* Documents / Steps section */}
            <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
              <h3 className="text-2xl font-bold mb-4 text-slate-900">
                Procedure & Documents Summary
              </h3>
              <ul className="space-y-3 text-gray-600 font-medium">
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-[#C15F3C] mt-1 flex-shrink-0" />
                  <span>Certified true copy of resolution (EGM)</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-[#C15F3C] mt-1 flex-shrink-0" />
                  <span>Updated MOA with altered capital clause</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-[#C15F3C] mt-1 flex-shrink-0" />
                  <span>Form SH-7 and payment of stamp duty and ROC fees</span>
                </li>
              </ul>
            </div>
          </div>

 {/* Right sidebar */}
 <aside className="space-y-6">
          <SidebarCart />

 <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
 <h4 className="font-semibold mb-3 text-slate-900">
 Related Guides
 </h4>
 <ul className="text-sm space-y-2">
 <li>
 <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
 Private Limited Company Registration in India
 </a>
 </li>
 <li>
 <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
 Articles of Association (AOA)
 </a>
 </li>
 <li>
 <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
 Authorised Capital vs Paid Up Capital
 </a>
 </li>
 <li>
 <a className="text-[#C15F3C] hover:text-[#C15F3C]/90 hover:underline cursor-pointer">
 FAQ's on Authorized Capital Increase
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

 <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
 <h4 className="font-semibold mb-3 text-slate-900">
 Popular Searches
 </h4>
 <div className="flex flex-wrap gap-2">
 {POPULAR_SEARCHES.slice(0, 18).map((t) => (
 <span
 key={t}
 className="text-xs px-2 py-1 border border-gray-200 rounded bg-[#F4F3EE] text-gray-700 hover:border-[#C15F3C] hover:text-[#C15F3C] cursor-pointer transition-colors"
 >
 {t}
 </span>
 ))}
 </div>
 </div>
 </aside>
 </div>
 </main>
 <section className="bg-[#F4F3EE] py-8">
   <DynamicPricingSection category="authorized-capital-increase" />
 </section>
 <div className="max-w-[1180px] mx-auto px-6 pb-12">
   <FAQAccordion category="authorized-capital-increase" />
 </div>

  <PopularSearches />
  <Footer />
    </div>
  );
}
