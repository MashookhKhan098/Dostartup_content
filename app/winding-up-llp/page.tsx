"use client";

import React from "react";
import { ChevronRight, Star, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/hero.png",
  windup: "/images/windup.png",
  whatsapp: "/images/whatsapp.png",
  ledgers: "/images/ledgers.jpg",
  adRight1: "/images/company-compliance.jpg",
  dinEkyc: "/images/din.jpg",
};

import WindingUpLlpHero from "../components/Registration/WindingUpLlpHero";

export default function WindingUpLLPPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800">
      <Navbar />

      <WindingUpLlpHero 
        heading="Winding Up"
        headingHighlight="- LLP"
        description="Close your LLP legally and efficiently. Get expert assistance for striking off your company name from the MCA register with complete documentation support."
        features={[
          { text: "Declaration of Solvency (DOS)" },
          { text: "Resolution for Voluntary Liquidation" },
          { text: "Appointment of Liquidator" },
          { text: "Complete Dissolution Filing" }
        ]}
      />

      <main className="max-w-[1180px] mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column */}
        <section className="lg:col-span-2 space-y-6">
          {/* Article */}
          <article className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <h2 className="text-2xl font-bold mb-3 text-slate-900">Winding up of an LLP</h2>

            <div className="space-y-4 text-gray-600 leading-relaxed font-medium">
              <p>
                Winding up a Limited Liability Partnership (LLP) involves legally dissolving the entity by settling its debts, liquidating
                its assets, and distributing the remaining assets to the partners. This process can be initiated voluntarily by the
                partners or compulsorily by a tribunal for various reasons such as insolvency, inactivity, or breach of laws.
              </p>
              <p>
                DoStartup can provide expert guidance and support throughout your winding up of LLP, ensuring compliance with all legal
                requirements and minimising potential complications.
              </p>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                What is the Winding up of LLP?
              </h3>
              <p>
                Winding up of a Limited Liability Partnership (LLP) refers to the formal process of closing down the LLP's operations,
                disposing of its assets, and settling its liabilities. This process is undertaken when an LLP ceases its business activities
                and dissolves as a legal entity.
              </p>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Law Governing - LLP Winding up
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Section 65 of the LLP Act, 2008: Empowers the Central Government to make rules on LLP winding up and dissolution process.</li>
                <li>Section 67 of the LLP Act, 2008: Permits applying provisions of the Companies Act, 1956 to LLPs where necessary.</li>
                <li>Notification GSR 6(E), dated 6 Jan 2010: Applies certain Companies Act provisions to LLP winding up.</li>
                <li>Limited Liability Partnership (Winding up and Dissolution) Rules, 2012: Specific rules addressing forms, fees, and procedures.</li>
              </ul>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Comparison Between LLP Winding Up and Dissolution
              </h3>
              <div className="overflow-auto mt-4">
                <table className="w-full table-auto border-collapse rounded-lg overflow-hidden shadow-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-gray-200">
                      <th className="p-3 text-left font-semibold text-slate-900">Basis</th>
                      <th className="p-3 text-left font-semibold text-slate-900">Winding Up</th>
                      <th className="p-3 text-left font-semibold text-slate-900">Dissolution</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b border-gray-200">
                      <td className="p-3 align-top font-semibold text-slate-900">Meaning</td>
                      <td className="p-3">Preparing to close by selling assets and paying creditors.</td>
                      <td className="p-3">Final step; LLP ceases to exist after all procedures are complete.</td>
                    </tr>
                    <tr className="bg-slate-50 border-b border-gray-200">
                      <td className="p-3 align-top font-semibold text-slate-900">Legal Entity</td>
                      <td className="p-3">LLP remains a legal entity during winding up.</td>
                      <td className="p-3">LLP no longer exists after dissolution.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-semibold mt-6 mb-2 text-slate-900">
                Modes of LLP Winding Up
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Voluntary Winding Up — initiated by partners.</li>
                <li>Compulsory Winding Up by Tribunal — ordered by the Tribunal for specified reasons.</li>
                <li>Voluntary Liquidation — partners decide to liquidate and appoint a liquidator.</li>
              </ul>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Pre-requisites for Voluntary Liquidation
              </h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Solvency: LLP must be able to pay its debts in full.</li>
                <li>Declaration by Designated Partners: Majority must declare solvency via affidavit and provide audited statements.</li>
                <li>No Intent to Defraud: Liquidation must be undertaken in good faith.</li>
              </ul>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Procedure for Voluntary Liquidation Of LLP
              </h3>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Declaration of Solvency (DOS) with audited financials and valuation report.</li>
                <li>Pass resolution for voluntary liquidation and appoint an insolvency professional within four weeks of DOS.</li>
                <li>If debts exist, creditors representing two-thirds of debt value must approve within seven days.</li>
                <li>Notify Registrar and IBBI within seven days of passing resolution.</li>
                <li>Liquidator commences liquidation and makes public announcements to invite claims within 30 days.</li>
                <li>Verify claims, realise assets, deposit proceeds in LLP 'in voluntary liquidation' account, and distribute proceeds after costs.</li>
              </ol>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Winding Up Of LLP By Tribunal
              </h3>
              <p>
                Tribunal-ordered winding up can arise due to insolvency, insufficient partners, non-compliance, activities against
                national interest, or other just and equitable grounds. The Tribunal appoints a liquidator, oversees claims settlement,
                asset realisation, distribution, and files the dissolution order with the Registrar.
              </p>

              <h3 className="text-xl font-semibold mt-4 mb-2 text-slate-900">
                Insolvency Proceedings under IBC
              </h3>
              <p>
                Under IBC, 2016 LLP insolvency includes initiation by creditors/partners, moratorium, appointment of IRP, formation of
                CoC, review of resolution plans, and liquidation if resolution fails — followed by dissolution.
              </p>

              <div className="mt-6">
                <h3 className="text-2xl font-bold mb-4 text-slate-900">
                  DoStartup: Your Partner in LLP Winding Up
                </h3>
                <p>
                  DoStartup offers specialised services to facilitate winding up of LLPs — documentation, declaration of solvency, resolution
                  passing, liquidator appointment, claim verification, asset realisation, and final dissolution filings.
                </p>
              </div>
            </div>
          </article>

          {/* Documents */}
          <div className="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
            <h3 className="text-2xl font-bold mb-4 text-slate-900">Documents Required For Winding Up - LLP</h3>
            <ul className="space-y-3 text-gray-600 font-medium">
              {["Declaration of Solvency (DOS)", "Resolution for Voluntary Liquidation", "Audited Financial Statements", "Valuation Report", "Affidavit by Designated Partners"].map((doc) => (
                <li key={doc} className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Right column (sidebar) */}
        <aside className="space-y-6 relative">
          <div className="sticky top-28 z-30">
            <SidebarCart />
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h4 className="font-semibold mb-3 text-slate-900">Related Guides</h4>
            <ul className="text-sm space-y-3 font-medium text-gray-700">
              {["How to Close a LLP – Winding Up of LLP", "Voluntary Liquidation of LLPs", "LLP Form 24 – Easily Close a LLP"].map((g) => (
                <li key={g}>
                  <a className="text-amber-700 hover:text-amber-800 hover:underline cursor-pointer">
                    {g}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-200">
            <img src={ASSETS.adRight1} alt="company compliance" className="rounded w-full" />
            <div className="mt-3 font-medium text-slate-900">Company Compliance</div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-200">
            <img src={ASSETS.dinEkyc} alt="din ekyc" className="rounded w-full" />
            <div className="mt-3 font-medium text-slate-900">DIN eKYC Filing</div>
          </div>
        </aside>
      </main>

      <div className="mt-0">
        <FAQAccordion category="winding-up-llp" title="FAQs on Winding Up - LLP" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <DynamicPricingSection category="winding-up-llp" />
      </div>

      <PopularSearches />
      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-4 sm:right-6 bottom-4 sm:bottom-6 bg-gradient-to-r from-amber-700 to-amber-800 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:from-amber-800 hover:to-amber-900 transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5 brightness-0 invert" />
        <span className="font-bold text-sm tracking-wide">Expert Chat</span>
      </div>
    </div>
  );
}
