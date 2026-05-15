import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearchesComponent from "../components/PopularSearches";
import Hero from "../components/Registration/BusinessTaxFilingHero";
import { CheckCircle, AlertCircle, FileText, Calendar, ShieldCheck, HelpCircle } from "lucide-react";

export default function BusinessTaxFilingPage() {
  const heroProps = {
    heading: "Business Tax",
    headingHighlight: "Filing",
    description:
      "File your Business Income Tax Return accurately and on time with expert CA support. Covers Proprietorship, Partnership, LLP, and Company ITR filings (ITR-3 to ITR-6).",
    features: [
      { icon: "check", text: "ITR-3, ITR-4, ITR-5, ITR-6 – All Forms Covered" },
      { icon: "check", text: "Proprietorship, Partnership, LLP & Company" },
      { icon: "check", text: "CA-Assisted Filing with Expert Review" },
      { icon: "check", text: "GST & TDS Compliance Included" },
      { icon: "check", text: "Advance Tax & Penalty Advisory" },
    ],
    buttonText: "Pay & File Business ITR",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />

      <section className="py-12 bg-transparent text-slate-800">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-3xl shadow-sm border border-slate-200">
          
          {/* Introduction */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-amber-800 mb-6">Business ITR Filing Online in India</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              Filing an income tax return for business is a mandatory compliance requirement for every business entity in India. Whether you are a sole proprietor, partnership firm, LLP, or company, timely business tax return filing ensures legal compliance, avoids penalties, and strengthens your financial credibility. <strong>DoStartup</strong> provides expert assistance for all your tax compliance needs.
            </p>
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex gap-4 items-start">
              <FileText className="w-6 h-6 text-amber-600 mt-1 shrink-0" />
              <div>
                <h3 className="font-bold text-amber-900 mb-2">What is ITR Filing for Business Income in India?</h3>
                <p className="text-slate-700 text-sm leading-relaxed">
                  ITR filing for business refers to the process of declaring your business income, expenses, deductions, and tax liability to the Income Tax Department of India. Every business entity — whether a sole proprietorship, partnership firm, LLP, or company Registration — is legally required to file an income tax return annually.
                </p>
              </div>
            </div>
          </div>

          {/* Types of Filing */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Types of Business Tax Return Filing</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Sole Proprietorship ITR", form: "ITR-3 or ITR-4" },
                { title: "Partnership Firm ITR", form: "ITR-5" },
                { title: "LLP ITR", form: "ITR-5" },
                { title: "Private Limited Company", form: "ITR-6" },
                { title: "Trust / NGO ITR", form: "ITR-7" },
                { title: "Foreign Entities", form: "ITR-6 (Non-Resident)" },
              ].map((item, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="font-bold text-slate-800 mb-1">{item.title}</div>
                  <div className="text-amber-700 text-xs font-bold uppercase tracking-wider">{item.form}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ITR Forms Table */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Which ITR Form Should You Use?</h3>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-900 font-bold border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">ITR Form</th>
                    <th className="px-6 py-4">Applicable For</th>
                    <th className="px-6 py-4">Business Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {[
                    ["ITR-3", "Individuals/HUFs with business/profession income", "Proprietorship, Freelancers"],
                    ["ITR-4 (Sugam)", "Presumptive taxation scheme (Sec 44AD/44ADA)", "Small businesses, Professionals"],
                    ["ITR-5", "Partnership Firms, LLPs, AOPs, BOIs", "Firms, LLPs"],
                    ["ITR-6", "Companies (other than Sec 11 exemption)", "Pvt Ltd, Public Ltd Companies"],
                    ["ITR-7", "Trusts, NGOs, Political Parties", "Charitable Organisations"]
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-amber-700">{row[0]}</td>
                      <td className="px-6 py-4">{row[1]}</td>
                      <td className="px-6 py-4 font-medium">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Eligibility & Selection */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Who is Eligible to File?</h3>
              <ul className="space-y-4">
                {[
                  "All companies and LLPs regardless of profit or loss",
                  "Individuals with income exceeding basic exemption limit",
                  "Partnership firms with any level of income",
                  "Businesses with foreign assets or income",
                  "Entities claiming specific tax deductions"
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-slate-600 leading-relaxed font-medium">
                    <CheckCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Factors to Consider</h3>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex gap-2"><span>•</span> Identify your business entity type</li>
                <li className="flex gap-2"><span>•</span> Check eligibility for presumptive taxation (Sec 44AD)</li>
                <li className="flex gap-2"><span>•</span> Determine if a tax audit is applicable</li>
                <li className="flex gap-2"><span>•</span> Check for capital gains or foreign income</li>
                <li className="flex gap-2"><span>•</span> Consult a CA for multiple income sources</li>
              </ul>
            </div>
          </div>

          {/* Taxation Schemes */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Taxation Schemes for Business Income</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm">
                <h4 className="text-xl font-bold text-amber-800 mb-4">Regular Taxation Scheme</h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Declare actual income and expenses. A tax audit under Section 44AB is mandatory if turnover exceeds ₹1 crore (₹10 crore for digital transactions).
                </p>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mandatory for large turnover</div>
              </div>
              <div className="p-8 bg-[#C15F3C] text-white rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <h4 className="text-xl font-bold mb-4 relative z-10">Presumptive Scheme (44AD)</h4>
                <p className="text-white/90 text-sm leading-relaxed mb-4 relative z-10">
                  Small businesses (up to ₹3 crore turnover) can declare 6-8% of turnover as net profit. No detailed books of accounts required.
                </p>
                <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest relative z-10">
                  Uses ITR-4 Sugam
                </div>
              </div>
            </div>
          </div>

          {/* Process Steps */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-10 text-center">Step-by-Step Filing Process</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                "Login to Portal", "Select AY", "Choose Form", "Fill Details", "Verify Tax", "Submit & Verify"
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-800 font-bold mx-auto mb-3 border-2 border-amber-200">
                    {i + 1}
                  </div>
                  <div className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">{step}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Documents Checklist */}
          <div className="bg-white p-10 rounded-[40px] mb-16 border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">What Documents Are Required?</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <FileText className="w-4 h-4" /> Financials
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• P&L and Balance Sheet</li>
                  <li>• Bank Statements (All accounts)</li>
                  <li>• Sales & Purchase Invoices</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> Tax Records
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• TDS Certificates (Form 16A)</li>
                  <li>• Advance Tax Challans</li>
                  <li>• GST Return Summary</li>
                  <li>• TAN Registration Details</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-amber-800 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Personal/Other
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• PAN & Aadhaar (KYC)</li>
                  <li>• Previous Year ITR copy</li>
                  <li>• Form 15CA/15CB</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Deadlines */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Important Deadlines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { date: "31st July", label: "Non-Audit Cases", sub: "Proprietors, HUFs" },
                { date: "31st October", label: "Audit Cases", sub: "Businesses under Sec 44AB" },
                { date: "30th November", label: "Transfer Pricing", sub: "Intl. Transactions" },
                { date: "31st December", label: "Belated/Revised", sub: "Final Deadline" }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
                  <div className="text-xl font-bold text-amber-700 mb-1">{item.date}</div>
                  <div className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">{item.label}</div>
                  <div className="text-[10px] text-slate-400 font-medium">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Penalties & Mistakes */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" /> Penalties for Non-Filing
              </h3>
              <p className="text-red-700 text-sm leading-relaxed mb-4">
                Failure to file can result in late fees up to ₹5,000, interest at 1% per month on unpaid tax, and even prosecution for willful evasion.
              </p>
              <ul className="space-y-2 text-xs text-red-600 font-bold uppercase tracking-tight">
                <li>• No Carry Forward of Losses</li>
                <li>• Higher Interest Liability</li>
                <li>• Income Tax Notices</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Common Mistakes</h3>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex gap-2"><span className="text-amber-500">⚠</span> Wrong ITR form selection</li>
                <li className="flex gap-2"><span className="text-amber-500">⚠</span> Not reconciling with Form 26AS</li>
                <li className="flex gap-2"><span className="text-amber-500">⚠</span> Missing bank account disclosures</li>
                <li className="flex gap-2"><span className="text-amber-500">⚠</span> Not e-verifying the return</li>
              </ul>
            </div>
          </div>

          {/* Final CTA/Why Us */}
          <div className="text-center bg-[#C15F3C] text-white p-12 rounded-[40px] shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/5 rounded-full -ml-24 -mb-24" />
            
            <h3 className="text-3xl font-bold mb-6 relative z-10">Why Choose DoStartup?</h3>
            <p className="text-white/90 max-w-2xl mx-auto mb-8 relative z-10 leading-relaxed font-medium">
              DoStartup is India's leading business compliance platform trusted by over 1 million businesses. Our expert CAs provide accurate, hassle-free online ITR filing for all business types.
            </p>
            <button className="px-10 py-4 bg-white text-[#C15F3C] hover:bg-slate-50 font-bold rounded-full transition-all relative z-10 shadow-lg shadow-black/20">
              Start Your Filing Now
            </button>
          </div>

        </div>
      </section>

      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="business-tax-filing" />
      </div>
      <FAQAccordion category="business-tax-return-filing" />
      <PopularSearchesComponent />
      <Footer />
    </main>
  );
}
