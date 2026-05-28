"use client";

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import TanRegistrationHero from "../components/Registration/TanRegistrationHero";
import {
  CheckCircle,
  FileText,
  Shield,
  Clock,
  Briefcase,
  AlertCircle,
  MessageCircle,
  Users,
  ShieldCheck,
  Fingerprint,
  Info,
  HelpCircle,
  Layout,
  ChevronRight,
} from "lucide-react";

export default function TanRegistrationPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans">
      <Navbar />
      <main>
        <TanRegistrationHero
          heading="TAN"
          headingHighlight="Registration"
          description="Tax Deduction and Collection Account Number is mandatory for every business deductor. Get your TAN certificate quickly with our expert-assisted filing service."
          features={[
            { icon: "check", text: "New TAN Application (Form 49B)" },
            { icon: "check", text: "Expert PAN & Address Verification" },
            { icon: "check", text: "TDS/TCS Compliance Advisory" },
            { icon: "check", text: "Lifetime Validity Guarantee" },
          ]}
          buttonText="Register for TAN"
        />

        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            
            {/* Introduction */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[#C15F3C] mb-6">TAN Registration</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                In India, it is mandatory for businesses to have a Tax Deduction Account Number (TAN). This number is issued by the Income Tax Department and is used as a unique identifier for individuals or entities responsible for deducting or collecting Tax at source. It is compulsory to mention the TAN in all TDS returns and on other documents related to income tax procedures. Non-compliance may lead to penalties.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                <strong>DoStartup</strong> can help both individuals and companies with their TAN application online and secure their company TAN Number (Tax Deduction and Collection Account Number) in a prompt and efficient manner. Leveraging our proficiency in tax and regulatory affairs, <strong>DoStartup</strong> makes the complex TAN Registration process straightforward.
              </p>
              
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Fingerprint className="text-[#C15F3C]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">What is TAN Registration Number?</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    TAN, or Tax Deduction and Collection Account Number, is a unique 10-digit alphanumeric identifier issued by the Income Tax Department. It's primarily used by individuals or entities responsible for deducting or collecting Tax at source (TDS/TCS).
                  </p>
                </div>
              </div>
            </div>

            {/* TAN Configuration */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">TAN Number: Definition and Configuration</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "First 4 Characters", desc: "Initial 3 represent jurisdiction; 4th is the first letter of the entity/individual name.", type: "Alphabetic" },
                  { title: "Middle 5 Characters", desc: "These central five characters are system-generated unique numbers.", type: "Numeric" },
                  { title: "Final Character", desc: "The concluding character is a system-generated unique letter.", type: "Alphabetic" }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="text-[#C15F3C] font-black text-xs mb-2 uppercase tracking-widest">{item.type}</div>
                    <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Importance & Eligibility */}
            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Who Should Obtain a TAN?</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Any individual or organization that needs to deduct Tax at source during certain transactions, such as salary distributions, contractor payments, or rent payments exceeding regulatory thresholds.
                </p>
                <ul className="space-y-4">
                  {[
                    "Employers deducting TDS on salaries",
                    "Businesses paying contractors or rent",
                    "Entities making payments subject to TDS",
                    "Branch offices making taxable payments"
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-slate-600 text-sm font-medium">
                      <CheckCircle className="w-5 h-5 text-[#C15F3C] shrink-0 mt-0.5" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#C15F3C] text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <h3 className="text-xl font-bold mb-4 relative z-10 text-white">Importance of Securing a TAN</h3>
                <p className="text-white/90 text-sm leading-relaxed mb-6 relative z-10">
                  As per <strong>Section 203A</strong> of the Income-tax Act, 1961, any entity tasked with deducting tax at source MUST obtain a TAN and incorporate it into TDS returns, challans, and certificates.
                </p>
                <div className="p-4 bg-white/20 rounded-xl border border-white/20 text-xs font-bold uppercase tracking-widest text-center relative z-10 text-white">
                  Lifetime Validity once issued
                </div>
              </div>
            </div>

            {/* Process Steps */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-10 text-center">TAN Registration Process</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {[
                  "Collect Documents", "Fill Form 49B", "Submit to Portal", "Pay Processing Fee", "Receive Allotment"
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

            {/* Practical Tips & Features */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-[#C15F3C]" /> Practical Tips
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Always double-check your PAN and registered office address before submitting. Keep scanned copies of supporting documents ready for faster online submission. Ensure the form is filled legibly to avoid delays.
                </p>
              </div>
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#C15F3C]" /> Features & Advantages
                </h3>
                <ul className="space-y-2 text-xs text-slate-500 font-bold">
                  <li className="flex items-center gap-2">• Lifetime validity once issued</li>
                  <li className="flex items-center gap-2">• Mandatory for all TDS/TCS documents</li>
                  <li className="flex items-center gap-2">• Simplifies tax reconciliation & tracking</li>
                </ul>
              </div>
            </div>

            {/* Common Issues & Resolutions */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Common Issues and Resolutions</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { q: "Mismatch in PAN details", a: "Ensure PAN spelling and DOB matches government records. Update PAN if needed." },
                  { q: "Incorrect office address", a: "Use official utility bills or rent agreements; verify postal pin code." },
                  { q: "Delayed processing", a: "Check status on NSDL portal using the acknowledgement number." },
                  { q: "Bank refuses TDS deposit", a: "Always ensure TAN is quoted; banks may reject deposits without it." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <h4 className="font-bold text-[#C15F3C] text-sm mb-2">{item.q}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Use Cases */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Use Cases</h3>
              <p className="text-slate-600 mb-8 leading-relaxed">
                TAN is required across several scenarios, many of which are listed here to help you decide if you need to apply:
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "Salary Payments", desc: "Employers deducting TDS on salary distributions to employees." },
                  { title: "Contractor & Rent", desc: "Businesses deducting TDS on contractor payments, rent, or commission." },
                  { title: "Branch Offices", desc: "Branch offices making taxable payments where individual TAN quoting is required." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <div className="w-10 h-10 bg-[#C15F3C]/5 rounded-full flex items-center justify-center mb-4">
                      <Briefcase size={18} className="text-[#C15F3C]" />
                    </div>
                    <h4 className="font-bold text-slate-800 mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Documents */}
            <div className="bg-white p-10 rounded-[40px] mb-16 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Key Documents for TAN Application</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  "Form 49B Application", "PAN Card copy", "Proof of Office Address", "Passport Photo (if individual)"
                ].map((doc, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 text-center shadow-sm">
                    <div className="w-8 h-8 bg-[#C15F3C]/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <FileText size={16} className="text-[#C15F3C]" />
                    </div>
                    <div className="text-xs font-bold text-slate-700">{doc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Guides */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Guides</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Private Limited Company Registration", href: "/company-registration" },
                  { title: "Current Account for Pvt Ltd Company", href: "/blog/current-account-opening" },
                  { title: "Proprietorship to Private Limited", href: "/proprietorship-to-private-limited" },
                  { title: "How to apply for PAN online", href: "/pan-registration" },
                  { title: "GST registration for businesses", href: "/gst-registration" }
                ].map((guide, i) => (
                  <Link key={i} href={guide.href} className="group flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-[#C15F3C] transition-all">
                    <span className="text-sm font-medium text-slate-600 group-hover:text-[#C15F3C] transition-colors">{guide.title}</span>
                    <ChevronRight size={16} className="text-slate-300 group-hover:text-[#C15F3C] group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Final CTA */}
            <div className="text-center bg-[#C15F3C] text-white p-12 rounded-[40px] shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mb-32" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Ready to get your TAN Allotted?</h3>
                <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                  DoStartup makes the complex TAN Registration process straightforward. Our expert-assisted service ensures 100% compliance.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="#registration-form" className="bg-white text-[#C15F3C] px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-slate-50 transition-all">Apply for TAN Now</Link>
                  <button onClick={() => window.open(`https://wa.me/919999644807`, "_blank")} className="flex items-center justify-center gap-2 border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#C15F3C] transition-all">
                    <MessageCircle size={20} /> Chat with Expert
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="pricing" className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto">
             <DynamicPricingSection category="tan-registration" />
          </div>
        </section>

        <FAQAccordion category="tan-registration" />
        <PopularSearches />
      </main>
      <Footer />
    </div>
  );
}
