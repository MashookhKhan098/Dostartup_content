"use client";

import React, { useState } from "react";
import {
 ChevronRight,
 ShoppingBag,
 Star,
 Plus,
 Check,
 Search,
} from "lucide-react";
import Navbar from "../components/Navbar";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import PopularSearches from "../components/PopularSearches";

/**
 * DIR-3 KYC Page with amber theme and imported Navbar
 */

const ASSETS = {
  logo: "/images/india-logo.jpg",
  heroBg: "/images/din-ekyc-hero.jpg",
  heroPortrait:
  "/images/hero.webp",
  ledgers: "/images/hero.webp",
  whatsapp: "/images/whatsapp.png",
  adRight1: "/images/company-compliance.jpg",
  dinEkyc: "/images/din.jpg",
  cartIcon: "/images/cart-icon.svg",
  indiaFlag: "/images/india-flag.png",
  heroImage: "/images/hero.png",
  portraitImage: "/images/remove.png",
};

const POPULAR_SEARCHES_SIDEBAR = [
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
];

import DinEkycHero from "../components/Registration/DinEkycHero";

export default function DIR3KycPage(): React.ReactElement {
  const [gstChecked, setGstChecked] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-gray-800 font-sans">
      <Navbar />

      <div className="bg-[#F4F3EE] py-4 font-bold text-slate-800">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 text-sm text-gray-500">
          Home / MCA Services /{" "}
          <span className="text-amber-700 font-medium">DIR 3 KYC Filing</span>
        </div>
      </div>

      <main className="max-w-[1180px] mx-auto px-4 sm:px-6 py-4">
        <section className="space-y-6">
          <DinEkycHero 
            heading="DIR-3 KYC"
            headingHighlight="Filing for Directors"
            description="Manage your company's directors effortlessly with AI-assisted MCA compliance. Our intelligent system ensures complete legal adherence, auto-checks documentation, and provides end-to-end support for a hassle-free experience."
            features={[
              { text: "Instant OTP Verification" },
              { text: "Fast MCA Submission" },
              { text: "Expert Certification" }
            ]}
          />


 {/* Article content - WHITE BOX */}
 <article className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-10">
 <h1 className="text-xl sm:text-2xl font-semibold text-center">
 DIR 3 KYC — Application for KYC of Directors
 </h1>

 <div className="mt-4 text-sm sm:text-[15px] leading-7 text-gray-700">
 <p>
 A Director Identification Number (DIN) is a unique number
 assigned to an individual who wishes to become a director or is
 already serving as a director of a company. With MCA updates,
 every director holding a DIN must annually submit KYC details
 through Form DIR-3 KYC.
 </p>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">
 What is DIR-3 KYC Form?
 </h3>
 <p className="mt-2">
 Form DIR-3 KYC is an electronic form mandated by the Ministry of
 Corporate Affairs for updating the KYC details (Know Your
 Customer) of individuals who have been allotted a DIN.
 </p>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">Applicability</h3>
 <p className="mt-2">
 It is mandatory for directors allotted with a DIN whose status
 is approved to file DIR-3 KYC annually.
 </p>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">DIR-3 KYC Due Date</h3>
 <p className="mt-2">
 Generally, every director must file DIR-3 KYC by 30th September
 of the immediately following financial year. Late filing
 penalties may apply.
 </p>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">
 Types of e-Form DIR-3 KYC
 </h3>
 <p className="mt-2">
 DIR-3 KYC (Form) - First-time filing after a DIN is allotted or
 whenever change is required. DIR-3 KYC WEB - For directors who
 previously submitted DIR-3 KYC and only require no-change
 re-filing.
 </p>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">
 Checkpoints for Filing
 </h3>
 <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Personal contact details (mobile and email) for OTPs</li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">
 Director's digital signature (DSC) for signing as required
 </li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">
 Accuracy & certification by professional (CA/CS/CMA)
 </li>
 </ul>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">Documents Required</h3>
 <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
 <li className="hover:text-amber-700 cursor-pointer transition-colors">PAN Card</li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Aadhaar Card</li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Passport</li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Other supporting documents (if applicable)</li>
 </ul>

 <h3 className="mt-6 text-base sm:text-lg font-semibold">
 How to File DIR 3 KYC: Step-by-Step Guide
 </h3>
 <ol className="mt-3 list-decimal list-inside text-sm text-gray-600 space-y-2">
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Visit the MCA portal and login with your credentials.</li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">
 Provide mobile and email for OTP verification and proceed.
 </li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Enter personal and identification details.</li>
 <li className="hover:text-amber-700 cursor-pointer transition-colors">Upload attachments & certify the e-Form using DSC.</li>
 </ol>
 </div>
 </article>
 
 {/* Pricing section within the main column */}
 <DynamicPricingSection category="din-ekyc-filing" />

 </section>
 </main>

 {/* FAQ Section like partnership page - full width below main content */}
 <FAQAccordion transparent={true} />

 {/* Footer from components */}
 <Footer />

 {/* Floating WhatsApp CTA */}
 <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-amber-700 hover:to-amber-800 transition-all cursor-pointer">
 <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
 <span className="font-semibold text-xs sm:text-sm">Live Chat with Experts</span>
 </div>
 </div>
 );
}
