"use client";

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import Ca15Cb15FilingHero from "../components/Registration/Ca15Cb15FilingHero";
import {
  CheckCircle,
  Shield,
  Clock,
  Users,
  ShieldCheck,
  Globe,
  FileText,
  Lock,
  MessageCircle,
  AlertCircle,
  Info,
} from "lucide-react";

export default function FifteenCa15CbPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans">
      <Navbar />
      <main>
        <Ca15Cb15FilingHero
          heading="15CA & 15CB"
          headingHighlight="Filing Compliance"
          description="Mandatory compliance for foreign remittances from India. Our expert CAs handle Form 15CA and 15CB to ensure smooth global payments and tax compliance."
          features={[
            { icon: "check", text: "Form 15CA (Declaration) Filing" },
            { icon: "check", text: "Chartered Accountant Certified 15CB" },
            { icon: "check", text: "DTAA Tax Benefit Analysis" },
            { icon: "check", text: "Faster Bank Remittance Approval" },
          ]}
          buttonText="File 15CA/15CB Now"
        />

        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            
            {/* Introduction */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[#C15F3C] mb-6">15CA-15CB Filing - Compliance for Foreign Remittances</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Suppose you are an Indian resident making payments to a foreign entity or receiving payments from a foreign entity. In that case, it is mandatory to comply with the legal provisions of the Income Tax Act 1961. According to the Act, you must file Form 15CA and Form 15CB with the tax authorities before remitting funds to a foreign entity.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Filing these 15 CA and CB Forms can be complex, requiring extensive knowledge of tax laws and regulations. <strong>DoStartup</strong> can assist you in navigating the process of filing form 15CA and form 15CB with ease; our team of experts ensures that your compliance requirements are met without any hassle.
              </p>
              
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Info className="text-[#C15F3C]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Section 195 of the Income-tax Act, 1961</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    As per Section 195 of the Income Tax Act 1961, any individual or entity responsible for making payment to a non-resident, which includes a foreign company, must deduct income tax at the applicable rate prior to the payment being made.
                  </p>
                </div>
              </div>
            </div>

            {/* Forms Importance */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h3 className="text-xl font-bold text-[#C15F3C] mb-4">Importance of Form 15CA & 15CB</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  These forms are necessary for any payments made by a resident to a non-resident. <strong>Form 15CA</strong> is a declaration made by the person making the payment, while <strong>Form 15CB</strong> is a certificate issued by a Chartered Accountant (CA).
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-[#C15F3C] uppercase tracking-widest">
                  <ShieldCheck size={16} /> DTAA Compliance Guaranteed
                </div>
              </div>
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Tracking Remittances</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The purpose is to enable the income tax department to track foreign remittances and ensure that the remitter is paying taxes according to the provisions of the Income Tax Act.
                </p>
              </div>
            </div>

            {/* Deep Dive into Forms */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-[#C15F3C] transition-colors">
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Form 15CA</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  A mandatory online declaration to be submitted on the income tax department's website before remitting to a non-resident. It serves as a record of the transaction and tax treatment.
                </p>
              </div>
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-[#C15F3C] transition-colors">
                <h4 className="text-2xl font-bold text-slate-900 mb-4">Form 15CB</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  A certificate issued by a CA under Section 195(6). It verifies that the payment complies with the Income Tax Act and DTAA (Double Taxation Avoidance Agreement) between India and the foreign country.
                </p>
              </div>
            </div>

            {/* Applicability Grid */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Applicability of Forms</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h4 className="font-bold text-[#C15F3C] uppercase tracking-widest text-xs flex items-center gap-2">
                    <CheckCircle size={14} /> When to file 15CA
                  </h4>
                  <ul className="space-y-4">
                    {[
                      "Any remittance to non-resident/foreign company",
                      "Irrespective of whether remittance is subject to tax",
                      "Can be filed by resident or non-resident entities",
                      "Required when income accrues or is received in India"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 text-slate-600 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C15F3C] mt-1.5 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h4 className="font-bold text-[#C15F3C] uppercase tracking-widest text-xs flex items-center gap-2">
                    <CheckCircle size={14} /> When to file 15CB
                  </h4>
                  <ul className="space-y-4">
                    {[
                      "Required when the remittance is taxable",
                      "The payment exceeds INR 5,00,000",
                      "When AO certificate has not been received",
                      "Mandatory for verifying DTAA benefits"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-3 text-slate-600 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C15F3C] mt-1.5 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Exemptions */}
            <div className="bg-white p-10 rounded-[40px] mb-16 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">When are these forms NOT required?</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-3xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 mb-3">15CA Not Required</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Exempt if remittance is in the specified list (Rule 37BB), doesn't require RBI approval per FEMA, or is exempt under tax treaty.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 mb-3">15CB Not Required</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Not required if remittance is not taxable in India or total remittances in the fiscal year do not exceed ₹5 Lakhs.
                  </p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
                  Includes: Advance payments, small imports, travel under BTQ, and donations.
                </p>
              </div>
            </div>

            {/* Form Parts - Structured */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Contents of the Forms</h3>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <h4 className="font-bold text-[#C15F3C] text-lg mb-4">Parts of Form 15CA</h4>
                  {[
                    { p: "Part A", d: "Remittances up to ₹5 Lakhs (Taxable)" },
                    { p: "Part B", d: "Exceeding ₹5 Lakhs with AO Certificate" },
                    { p: "Part C", d: "Taxable > ₹5 Lakhs requiring 15CB" },
                    { p: "Part D", d: "Remittances not chargeable to tax" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                      <div className="text-xs font-black text-[#C15F3C] w-12">{item.p}</div>
                      <div className="text-sm text-slate-600 font-medium">{item.d}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h4 className="font-bold text-[#C15F3C] text-lg mb-4">Structure of Form 15CB</h4>
                  {[
                    { p: "Part A", d: "Remitter & Beneficiary details" },
                    { p: "Part B", d: "Income Tax & DTAA Compliance" },
                    { p: "Part C", d: "CA Certification of accuracy" },
                    { p: "Annex", d: "Optional additional disclosures" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                      <div className="text-xs font-black text-[#C15F3C] w-12">{item.p}</div>
                      <div className="text-sm text-slate-600 font-medium">{item.d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Penalty & Requirements */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="p-8 bg-[#C15F3C]/5 rounded-3xl border border-[#C15F3C]/20 shadow-sm">
                <h4 className="text-xl font-bold text-[#C15F3C] mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" /> Penalty for Non-Filing
                </h4>
                <p className="text-[#C15F3C] text-sm leading-relaxed font-bold">
                  The penalty for not filing or late filing of 15 CA and CB form may be ₹10,000 per instance.
                </p>
                <div className="mt-4 text-xs text-[#C15F3C]/60 font-bold uppercase tracking-widest">Check current laws for updates</div>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <h4 className="text-xl font-bold text-slate-900 mb-4">Details Required</h4>
                <ul className="grid grid-cols-1 gap-2 text-xs text-slate-500 font-bold">
                  <li className="flex items-center gap-2"><CheckCircle size={12} className="text-[#C15F3C]" /> PAN of Remitter & Beneficiary</li>
                  <li className="flex items-center gap-2"><CheckCircle size={12} className="text-[#C15F3C]" /> Amount in INR</li>
                  <li className="flex items-center gap-2"><CheckCircle size={12} className="text-[#C15F3C]" /> Nature & Purpose</li>
                  <li className="flex items-center gap-2"><CheckCircle size={12} className="text-[#C15F3C]" /> Bank Account Details</li>
                </ul>
              </div>
            </div>

            {/* Procedure Steps */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-10 text-center">Procedure for Filing</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {[
                  "Obtain valid PAN", "Check if 15CB required", "Fill 15CA online", "Get CA-Certified 15CB", "Submit & Acknowledge"
                ].map((step, i) => (
                  <div key={i} className="text-center">
                    <div className="w-12 h-12 bg-[#C15F3C]/10 rounded-full flex items-center justify-center text-[#C15F3C] font-bold mx-auto mb-3 border-2 border-[#C15F3C]/30">
                      {i + 1}
                    </div>
                    <div className="text-[10px] font-bold text-slate-700 uppercase tracking-tight leading-tight px-2">{step}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Final CTA */}
            <div className="text-center bg-[#C15F3C] text-white p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mb-32" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Need Expert Help with Foreign Payments?</h3>
                <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                  DoStartup can help you file Form 15 CA-CB, from preparation to submission, and ensure that you comply with all the applicable regulations.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="#registration-form" className="bg-white text-[#C15F3C] px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-slate-50 transition-all">Start Your Filing Now</Link>
                  <button onClick={() => window.open(`https://wa.me/919999644807`, "_blank")} className="flex items-center justify-center gap-2 border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#C15F3C] transition-all">
                    <MessageCircle size={20} /> Chat with CA
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="pricing" className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto">
             <DynamicPricingSection category="15ca-15cb-filing" />
          </div>
        </section>

        <FAQAccordion category="15ca-15cb-filing" />
        <PopularSearches />
      </main>
      <Footer />
    </div>
  );
}
