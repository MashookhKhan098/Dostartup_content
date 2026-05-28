"use client";

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import TdsReturnFilingHero from "../components/Registration/TdsReturnFilingHero";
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
  Receipt,
  PieChart,
  Layout,
  UserCheck,
  Settings,
  Calendar,
  ChevronRight,
} from "lucide-react";

export default function TdsReturnFilingPage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans">
      <Navbar />
      <main>
        <TdsReturnFilingHero
          heading="TDS Return"
          headingHighlight="Filing"
          description="Ensure 100% compliance with quarterly TDS filings. Avoid heavy penalties and interest with our expert-managed return preparation and reconciliation service."
          features={[
            { icon: "check", text: "Quarterly Return Filing (24Q, 26Q, 27Q)" },
            { icon: "check", text: "TRACES Reconciliation & Form 26AS Match" },
            { icon: "check", text: "Form 16 & 16A Generation" },
            { icon: "check", text: "Late Fee & Interest Calculation Audit" },
          ]}
          buttonText="Start TDS Filing"
        />

        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            
            {/* Services Offered */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[#C15F3C] mb-6 text-center">Services Offered</h2>
              <p className="text-slate-600 mb-10 text-center max-w-2xl mx-auto">
                We provide comprehensive accounting support tailored to meet the day-to-day financial needs of your business.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { 
                    icon: <Layout className="text-[#C15F3C]" />, 
                    title: "Access to LEDGERS", 
                    desc: "Record and review TDS deductions, challans, and payments in real time with automated calculation, PAN validation, and a clear audit trail—inside one shared workspace." 
                  },
                  { 
                    icon: <FileText className="text-[#C15F3C]" />, 
                    title: "TDS Return Filing", 
                    desc: "Preparation and filing of all TDS returns (Form 24Q, 26Q, 27Q), reconciliation with challans, automated due-date tracking, and timely submission to avoid penalties." 
                  },
                  { 
                    icon: <PieChart className="text-[#C15F3C]" />, 
                    title: "Summary & Reports", 
                    desc: "Monthly and quarterly TDS summaries, deduction statements, mismatch reports, and year-end Form 16/16A generation—ensuring full visibility." 
                  },
                  { 
                    icon: <ShieldCheck className="text-[#C15F3C]" />, 
                    title: "Deductor–Deductee Reconciliation", 
                    desc: "Matching TDS deducted and deposited with TDS credit appearing in Form 26AS/AIS to avoid mismatches and notices." 
                  }
                ].map((service, i) => (
                  <div key={i} className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-[#C15F3C] transition-colors">
                    <div className="w-12 h-12 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center mb-6">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-10 text-center">How It Works</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: <UserCheck />, title: "Assign Accountant", desc: "You get a named accountant familiar with your industry and a clear kickoff checklist." },
                  { icon: <Settings />, title: "System Setup", desc: "Connect bank feeds, import masters, map ledgers, and configure LEDGERS." },
                  { icon: <Calendar />, title: "Monthly Close", desc: "Reconciliations, TDS tracking, challan mapping, quarterly returns, and MIS reports." }
                ].map((step, i) => (
                  <div key={i} className="text-center group">
                    <div className="w-20 h-20 bg-[#C15F3C]/10 rounded-full flex items-center justify-center text-[#C15F3C] mx-auto mb-6 border-4 border-white shadow-md group-hover:bg-amber-600 group-hover:text-white transition-all">
                      {step.icon}
                    </div>
                    <h4 className="text-lg font-bold text-slate-800 mb-3">{step.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* TDS Deep Dive */}
            <div className="mb-16">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <h3 className="text-2xl font-bold text-[#C15F3C] mb-6">TDS Return Filing</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Tax Deduction at Source refers to deducting tax from income at the point of payment. Entities and individuals who engage in tax deductions at the source are legally required to file TDS returns quarterly before the TDS due date, detailing the specifics of these deductions.
                </p>
                <p className="text-slate-600 leading-relaxed font-bold">
                  <strong>DoStartup</strong> provides expert assistance to streamline the process — from deposit of TDS online to filing TDS returns and reconciling them with TRACES and Form 26AS.
                </p>
              </div>
            </div>

            {/* Eligibility & Due Dates */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h4 className="text-xl font-bold text-slate-900 mb-4">Who should deduct TDS?</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Individuals, HUFs, firms, companies, and other entities required to deduct TDS under the Income Tax Act, 1961 depending on turnover and specific conditions.
                </p>
                <h4 className="text-xl font-bold text-slate-900 mb-4">Deposit of TDS</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The deposit of TDS refers to the process of remitting the deducted TDS to the government within the prescribed TDS due date. Timely deposits are essential to avoid interest and penalties.
                </p>
              </div>
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Calendar size={80} className="text-[#C15F3C]" />
                </div>
                <h4 className="text-xl font-bold text-[#C15F3C] mb-4">TDS Due Date</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  Usually by the 7th of the subsequent month. For TDS deducted in March, the deposit rules may have special provisions for some government deductors.
                </p>
                <div className="bg-[#C15F3C]/5 p-4 rounded-xl border border-[#C15F3C]/20">
                  <h5 className="text-[#C15F3C] font-bold text-sm mb-2 flex items-center gap-2"><AlertCircle size={14} /> Penalty for Non-Compliance</h5>
                  <p className="text-[#C15F3C] text-xs leading-relaxed font-medium">Interest and penalties apply for late deduction, late remittance, and late filing. Fees for late filing and penalties may be imposed by the assessing officer.</p>
                </div>
              </div>
            </div>

            {/* Documents Checklist */}
            <div className="bg-white p-10 rounded-[40px] mb-16 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Documents Required For TDS Return Filing</h3>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  "TDS Acknowledgement", "PAN Card", "Bank Statement / Challan", "Previous TDS Records"
                ].map((doc, i) => (
                  <div key={i} className="text-center">
                    <div className="w-12 h-12 bg-[#C15F3C]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <FileText size={20} className="text-[#C15F3C]" />
                    </div>
                    <div className="text-sm font-bold text-slate-700">{doc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Guides */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Guides</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "TAN Registration Process", href: "/tan-registration" },
                  { title: "GST Registration for Businesses", href: "/gst-registration" },
                  { title: "Income Tax E-Filing Guide", href: "/income-tax-efiling" },
                  { title: "Professional Tax Registration", href: "/professional-tax-registration" },
                  { title: "Company Annual Compliance", href: "/company-compliance" }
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
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32" />
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-6">Automate your TDS Compliance</h3>
                <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                  DoStartup provides expert assistance to streamline your TDS process — from online deposits to reconciliation with TRACES.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="#registration-form" className="bg-white text-[#C15F3C] px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-slate-50 transition-all">Start TDS Filing</Link>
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
             <DynamicPricingSection category="TDS Return Filing" />
          </div>
        </section>

        <FAQAccordion category="tds-return-filing" />
        <PopularSearches />
      </main>
      <Footer />
    </div>
  );
}
