"use client";

/* eslint-disable @next/next/no-img-element */

import React from "react";
import { ChevronRight, Star, Plus, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import SidebarCart from "../components/SidebarCart";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  heroImage: "/images/din.jpg",
  man: "/images/hero.webp",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  companyCompliance: "/images/company-compliance.jpg",
  cartIcon: "/images/cart.png",
  indiaFlag: "/images/india-flag.png",
};

import DinReactivationHero from "../components/Registration/DinReactivationHero";
import DynamicPricingSection from "../components/DynamicPricingSection";

export default function DINReactivationPage() {
  const DOCUMENTS_REQUIRED_HERO = [
    { name: "Digital Signature Certificate (DSC)" },
    { name: "PAN Card (self-attested)" },
    { name: "Proof of Address" }
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800">
      <Navbar />

      <DinReactivationHero 
        heading="DIN"
        headingHighlight="Reactivation"
        description="Director Identification Number (DIN) may be subject to deactivation due to non-compliance with regulatory requirements. Reactivate it by filing Form DIR-3 with expert assistance."
        features={[
          { text: "Application Filing in MCA" },
          { text: "Provide DIN-eKYC" },
          { text: "Acknowledgement Copy" },
          { text: "Penalty Reduction Assistance" }
        ]}
      />

      <main>
        <div className="max-w-[1240px] mx-auto px-6 py-12 flex flex-col gap-12">
          {/* LONG-FORM CONTENT */}
          <article className="bg-white rounded-3xl border border-gray-100 p-10 shadow-sm leading-relaxed font-bold">
              <h2 className="text-2xl font-bold text-[#9e4a2d] mb-8 border-b border-gray-100 pb-5 text-center uppercase tracking-wide">
                 DIN Reactivation - Filing Form DIR-3 KYC
              </h2>

              <div className="prose prose-sm max-w-none text-slate-600 space-y-6">
                 <p>
                  Director Identification Number (DIN) is an essential identifier for anyone aspiring to be a director in Indian companies, issued by the Ministry of Corporate Affairs (MCA). Directors are required to update their KYC details annually through the DIR-3 KYC form with the MCA. Failure to do so leads to the deactivation of the DIN, which restricts their ability to function in corporate roles. To reactivate a deactivated DIN, directors must file the DIR-3 KYC form, sometimes with a late fee, depending on the delay.
                 </p>
                 
                 <h3 className="text-xl font-bold text-slate-900 pt-4 uppercase tracking-tight">Director Identification Number (DIN)</h3>
                 <p>A Director Identification Number (DIN) is an 8-digit unique identifier assigned to directors. Once issued, it remains valid for the lifetime of the director.</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">What is Form DIR-3 KYC?</h3>
                 <p>Form DIR-3 KYC is an electronic form mandated by MCA to update KYC details of directors.</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">Applicability</h3>
                 <p>Form DIR-3 KYC is mandatory for directors allotted DIN by or before March 31, 2018 and with status 'approved'.</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">Purpose of DIR-3 KYC (Know Your Customer)</h3>
                 <p>The purpose is to maintain current and accurate director information with the ROC including addresses, contact numbers and email addresses.</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase underline">Annual Deadline for Filing Form DIR-3 KYC</h3>
                 <p>Deadline is set as September 30th of each year (subject to MCA extensions).</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">Types of DIR-3 KYC Forms</h3>
                 <p>DIR-3 KYC eForm (for first-time filers) and DIR-3-KYC-WEB (simplified web form for returning filers).</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">Penalty for Non-Filing of DIR-3 KYC</h3>
                 <p>A fine may be imposed for non-compliance within the stipulated timeframe.</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-6 uppercase">DIN Deactivation & Reactivation</h3>
                 <p>If a director does not file, their DIN may be marked 'Deactivated due to Non-filing of DIR-3 KYC'. To reactivate, file the appropriate form and follow MCA approvals.</p>

                 <h3 className="text-lg font-bold text-slate-900 pt-8 uppercase underline">Documents Required</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {[
                      "Digital Signature Certificate (DSC) linked to PAN",
                      "PAN Card (self-attested)",
                      "Proof of Address (Aadhaar / Voter ID / Driving License)",
                      "Photograph (self-attested passport photo)",
                      "Mobile & Email for OTP verification"
                    ].map((doc, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm font-bold">
                         <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                         <span className="text-sm text-slate-700">{doc}</span>
                      </div>
                    ))}
                 </div>

                 <h3 className="text-xl font-bold text-[#9e4a2d] pt-8 uppercase tracking-tight">Streamline Your DIN Reactivation Process</h3>
                 <p>We offer comprehensive assistance at every stage — application support, form completion guidance, PAN verification, DSC help, document attachment and SRN generation & follow-up.</p>
              </div>
          </article>
        </div>
      </main>

      <div className="mt-0">
        <FAQAccordion category="din-reactivation" title="FAQs on DIN Reactivation" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 mb-4">
        <DynamicPricingSection category="din-reactivation" />
      </div>

      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-gradient-to-r from-[#9e4a2d] to-[#7f3b24] text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-[#7f3b24] hover:to-[#5c2a1a] transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
        <span className="font-semibold text-sm">Live Chat with Experts</span>
      </div>
    </div>
  );
}
