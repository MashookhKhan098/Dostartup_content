"use client";

import React from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import IncomeTaxNoticeHero from "../components/Registration/IncomeTaxNoticeHero";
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
  ChevronRight,
  TrendingUp,
  Scale,
  SearchCheck,
  Search,
  BookOpen,
} from "lucide-react";

export default function IncomeTaxNoticePage() {
  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans">
      <Navbar />
      <main>
        <IncomeTaxNoticeHero
          heading="Income Tax"
          headingHighlight="Notice Response"
          description="Don't panic about tax notices. Get expert legal representation and professional drafting to resolve your income tax issues efficiently."
          features={[
            { icon: "check", text: "Expert Notice Authentication" },
            { icon: "check", text: "Professional Reply Drafting" },
            { icon: "check", text: "E-filing Portal Submission" },
            { icon: "check", text: "End-to-End Case Management" },
          ]}
          buttonText="Get Expert Help"
        />

        <section className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-[2.5rem] shadow-sm border border-slate-200">
            
            {/* Introduction */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-[#C15F3C] mb-6">Income Tax Notice: Check & Authenticate ITR Notices Online</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Even after filing your Income Tax Return (ITR) on time, you may still receive notices from the Income Tax Department (ITD). While this can be concerning, it is often a routine part of the tax process. Some notices request additional information or clarifications that require timely responses, while others are simply for your information.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed font-bold">
                <strong>DoStartup</strong> helps you handle income tax notices quickly and easily. We assist in verifying notices and preparing the right responses. Get expert support to stay compliant and avoid penalties.
              </p>
              
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Search className="text-[#C15F3C]" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">What is an Income Tax Notice?</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    An income tax notice is an official letter sent by the Income Tax Department to a taxpayer. It informs the taxpayer about an issue or query related to their tax return or tax payments.
                  </p>
                </div>
              </div>
            </div>

            {/* Services Offered */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Our Specialized Support</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-[#C15F3C] transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-[#C15F3C]/10 rounded-2xl flex items-center justify-center">
                      <Clock className="text-[#C15F3C]" />
                    </div>
                    <span className="text-[10px] font-black text-[#C15F3C] bg-[#C15F3C]/5 px-3 py-1 rounded-full uppercase">Consultation</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">30 Minutes - Tax Consultation</h4>
                  <p className="text-slate-500 text-xs mb-4 uppercase tracking-widest font-bold">Online • Preferred language Selection</p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle size={14} className="text-[#C15F3C]" /> Corporate Financial Consultation</li>
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle size={14} className="text-[#C15F3C]" /> Detailed Consultation Report</li>
                  </ul>
                  <button className="w-full py-3 bg-[#C15F3C] text-white rounded-xl font-bold hover:shadow-lg transition-all">Book Session</button>
                </div>
                <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-[#C15F3C] transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-[#C15F3C]/10 rounded-2xl flex items-center justify-center">
                      <BookOpen className="text-[#C15F3C]" />
                    </div>
                    <span className="text-[10px] font-black text-[#C15F3C] bg-[#C15F3C]/5 px-3 py-1 rounded-full uppercase">Legal Drafting</span>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Professional Services</h4>
                  <p className="text-slate-500 text-xs mb-4 uppercase tracking-widest font-bold">Section 139 • Reply Submission</p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle size={14} className="text-[#C15F3C]" /> Professional Consultation</li>
                    <li className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle size={14} className="text-[#C15F3C]" /> Expert Reply Drafting</li>
                  </ul>
                  <button className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:shadow-lg transition-all">Request Quote</button>
                </div>
              </div>
            </div>

            {/* Types of Notices */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Types of Income Tax Notices</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { section: "142(1)", desc: "Requests additional documents or asks you to file a return if not filed." },
                  { section: "139(9)", desc: "Issued when a return filed is found to be defective or incomplete." },
                  { section: "143(1)", desc: "Computerised intimation sent after processing your return." },
                  { section: "143(2)", desc: "Selected for detailed scrutiny of your filed return." },
                  { section: "245", desc: "Adjustment of refunds against outstanding tax demands." },
                  { section: "148", desc: "Reassessment notice if income is believed to have escaped assessment." }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="text-[#C15F3C] font-black text-xs mb-2 uppercase tracking-widest">Section {item.section}</div>
                    <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents Checklist */}
            <div className="bg-white p-10 rounded-[40px] mb-16 border border-slate-200 shadow-sm text-center">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Documents Required For Notice Response</h3>
              <div className="flex flex-wrap justify-center gap-8">
                {[
                  { t: "TDS Certificate", s: "Form 16 / 16A" },
                  { t: "Salary Slips", s: "Last 6-12 Months" },
                  { t: "Notice Copy", s: "With Authenticated DIN" }
                ].map((doc, i) => (
                  <div key={i} className="max-w-[200px]">
                    <div className="w-16 h-16 bg-[#C15F3C]/5 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-100">
                      <FileText className="text-[#C15F3C]" />
                    </div>
                    <div className="font-bold text-slate-800 text-sm">{doc.t}</div>
                    <div className="text-xs text-slate-400 font-medium">{doc.s}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Guides */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Guides</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Income Tax E-Filing Guide", href: "/income-tax-efiling" },
                  { title: "Business Tax Compliance", href: "/business-tax-filing" },
                  { title: "Understanding Form 26AS", href: "/blog/form-26as-guide" },
                  { title: "Penalty for Late Filing", href: "/blog/itr-late-filing-penalty" },
                  { title: "How to check ITR Status", href: "/blog/check-itr-status" }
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
                <h3 className="text-3xl font-bold mb-6">Resolve your Tax Notices Today</h3>
                <p className="text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                  DoStartup helps you handle income tax notices quickly and easily. Get expert support to prepare the right responses and stay compliant.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="#registration-form" className="bg-white text-[#C15F3C] px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-slate-50 transition-all">Submit My Notice</Link>
                  <button onClick={() => window.open(`https://wa.me/919999644807`, "_blank")} className="flex items-center justify-center gap-2 border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#C15F3C] transition-all">
                    <MessageCircle size={20} /> Chat with Specialist
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        <section id="pricing" className="py-12 px-4">
          <div className="max-w-[1200px] mx-auto">
             <DynamicPricingSection category="Income Tax Notice" />
          </div>
        </section>

        <FAQAccordion category="income-tax-notice" />
        <PopularSearches />
      </main>
      <Footer />
    </div>
  );
}
