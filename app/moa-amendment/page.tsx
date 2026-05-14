"use client";


import React, { useState } from "react";
import { ChevronRight, Star, Plus, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import PopularSearches from "../components/PopularSearches";
import Footer from "../components/Footer";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/moa-hero.jpg",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  adRight1: "/images/company-compliance.jpg",
  dinEkyc: "/images/din.jpg",
  cartIcon: "/images/cart-icon.svg",
  indiaFlag: "/images/india-flag.png",
  companyCompliance: "/images/company-compliance.png",
};

import MoaAmendmentHero from "../components/Registration/MoaAmendmentHero";
export default function MOAAmendmentPage() {
  const DOCUMENTS_REQUIRED = [
    "Revised MOA reflecting proposed changes",
    "Certified copy of special resolution",
    "Explanatory statement",
    "EGM Notice",
    "Form MGT-14"
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE] text-slate-800">
      <Navbar />

      <MoaAmendmentHero 
        heading="MOA"
        headingHighlight="Amendment"
        description="MOA amendment for a private limited company. Our experts assist with drafting, resolutions and filing with ROC."
        features={[
          { text: "Application Filing in MCA" },
          { text: "Drafting of Resolutions & Notice" },
          { text: "Provide Updated MOA & Approval Letter" },
          { text: "Expert Consultation on Clauses" }
        ]}
      />

      <main>
        <div className="max-w-[1240px] mx-auto px-6 py-12 flex flex-col gap-12">
          {/* LONG-FORM CONTENT */}
          <article className="bg-white rounded-3xl border border-gray-100 p-10 shadow-sm leading-relaxed font-bold">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-8 border-b pb-4">
              MOA Amendment
            </h1>

            <div className="space-y-6 text-[15px] leading-relaxed text-gray-700 font-bold">
              <p>
                Companies may need to periodically amend their Memorandum of
                Association (MOA) to reflect changes in their operational,
                structural, or strategic directives. The MOA is the foundational
                legal document defining a company's scope, objectives, and
                operational boundaries. At DoStartup, we understand the
                significance of MOA amendments and offer expert guidance. From
                understanding the intricacies of MOA clauses to navigating the
                legal framework, our team ensures seamless compliance with
                regulatory requirements.
              </p>

              <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                Memorandum of Association (MOA)
              </h3>
              <p>
                The "MOA" refers to the Memorandum of Association, which serves
                as the foundation document for a company. It is crafted during
                the company registration process and holds legal significance.
                The MOA outlines the company's objectives, operational
                boundaries, and internal regulations, establishing a framework
                for its operations and defining its relationship with
                shareholders. It sets the company's scope and legal parameters
                in clear terms.
              </p>

              <p>
                The Memorandum of Association covers many aspects of the
                company, encompassing its operations, delegation of
                responsibilities, policies, and guiding principles.
              </p>

              <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                What is the MOA Amendment?
              </h3>
              <p>
                An MOA (Memorandum of Association) Amendment refers to the
                process through which a company amends the provisions outlined
                in its MOA. An amendment to the Memorandum of Association is
                permissible under Section 13 of The Companies Act, 2013, in
                conjunction with the Company Rules Act, which provides the legal
                framework for modifying the MOA.
              </p>

              <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                When can an MOA be amended?
              </h3>
              <p>
                As mentioned above, the Memorandum of Association (MOA) is a
                critical document for any company, outlining the fundamental
                conditions under which it operates. The MOA contains several key
                clauses:
              </p>
              <ul className="list-none space-y-3 bg-gray-50 p-6 rounded-xl border border-gray-100">
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-amber-600 shrink-0" /> <span><strong className="text-slate-900">Name Clause:</strong> Identifies the company's official name.</span></li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-amber-600 shrink-0" /> <span><strong className="text-slate-900">Situation Clause:</strong> Specifies the location of the company's registered office.</span></li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-amber-600 shrink-0" /> <span><strong className="text-slate-900">Object Clause:</strong> Describes the company's purposes and the scope of activities it can undertake.</span></li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-amber-600 shrink-0" /> <span><strong className="text-slate-900">Liability Clause:</strong> States the liability of the company's members, whether limited by shares or guarantees.</span></li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-amber-600 shrink-0" /> <span><strong className="text-slate-900">Capital Clause:</strong> Details the company's authorised capital, including the number and types of shares.</span></li>
                <li className="flex items-start gap-2"><CheckCircle className="w-5 h-5 text-amber-600 shrink-0" /> <span><strong className="text-slate-900">Subscription Clause:</strong> Includes the signatures of the initial subscribers to the MOA, indicating their agreement to form the company and take up shares.</span></li>
              </ul>

              <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                Key Amendments to the Memorandum of Association (MOA)
              </h3>
              <p>
                An amendment to the MOA can be made to alter any or all of the
                above-mentioned clauses EXCEPT the Subscription Clause. These
                amendments can include:
              </p>
              
              <div className="pl-4 border-l-2 border-amber-200 mt-4 space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Altering Name in MOA</h4>
                  <p className="mt-2 text-sm">
                    The MOA will be altered by passing a special resolution to make
                    changes in the company's name. In the case of a name change for
                    a private or public limited company, no approval from the
                    central government is needed. However, in other cases, the
                    central government's consent is necessary.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Registered Office Change (State to State)</h4>
                  <p className="mt-2 text-sm">
                    A company must change the Memorandum of Association to transfer
                    the registered office to another state. Generally, the reasons
                    for changing the registration to another state include
                    conducting the business more professionally and economically,
                    developing operations in the current location, managing existing
                    objectives, selling the business enterprise wholly or partially,
                    or merging the business with another entity. If shifted from one
                    state to another, a special resolution and approvals must be
                    filed with the Registrars of both states.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Alteration of Objects Clause</h4>
                  <p className="mt-2 text-sm">
                    The changes to the object clause in the case of a Private
                    Limited Company can be made without any hassles. But if the same
                    is to be done for any company that has raised funds from the
                    public, then a special resolution is required to be passed.
                    Also, this must be published in an English and another
                    local-language newspaper where the company's registered office
                    is located.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Alteration of the Liability Clause</h4>
                  <p className="mt-2 text-sm">
                    A change in the clause needs to be made to limit the liability
                    of the Directors or members. A copy of the resolution must be
                    filed with the registrar within 30 days of the change.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-900 text-lg">Alteration of Capital Clause</h4>
                  <p className="mt-2 text-sm">
                    This change may be required as a subdivision of the shares or
                    consolidation of shares. Other reasons include conversion of
                    stock or annulment of unsubscribed capital. These alterations
                    must be filed with the registrar within 30 days.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 pt-6 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                Documents Required for MOA Amendment
              </h3>
              <ul className="list-none space-y-3 p-4">
                {DOCUMENTS_REQUIRED.map((doc, idx) => (
                   <li key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-amber-200 transition-colors">
                     <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
                     <span className="text-sm font-bold text-slate-800">{doc}</span>
                   </li>
                ))}
              </ul>

              <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                Common Procedure for MOA Amendment
              </h3>
              <p>
                Amending the MOA involves a structured legal process as outlined
                by The Companies Act. Steps include preparing board and special
                resolutions, issuing meeting notices, conducting the EGM, filing
                Form MGT-14 and supporting documents with the Registrar, paying
                filing fees, and updating company records after Registrar
                approval.
              </p>

              <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
                <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
                Streamline Your MOA Amendment Process with DoStartup
              </h3>
              <p>
                Choosing DoStartup ensures a seamless process. Our experts
                guide you through drafting resolutions, preparing explanatory
                statements, handling EGM formalities and filing documents with
                the Registrar of Companies. Contact our experts today to get
                started!
              </p>
            </div>
          </article>
        </div>
      </main>

      <div className="mt-0">
        <FAQAccordion category="moa-amendment" title="FAQs on MOA Amendment" />
      </div>

      <div className="max-w-[1240px] mx-auto px-6 mb-4">
        <DynamicPricingSection category="moa-amendment" />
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
