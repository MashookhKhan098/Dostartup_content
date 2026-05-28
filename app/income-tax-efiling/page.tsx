import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from "../components/PopularSearches";
import Hero from "../components/Registration/IncomeTaxFilingHero";
import DynamicTabContent from "../components/DynamicTabContent";
import { CheckCircle } from "lucide-react";

export default function IncomeTaxEFilingPage() {
  const heroProps = {
    heading: "Income Tax ",
    headingHighlight: "E-Filing",
    description:
      "File your Income Tax Return accurately and on time with expert CA support. Get maximum refunds, compare Old vs New regime, and stay fully compliant with India's tax laws.",
    features: [
      { icon: "check", text: "ITR-1 to ITR-7 – All Forms Covered" },
      { icon: "check", text: "Old & New Regime Comparison" },
      { icon: "check", text: "CA-Assisted Filing with Expert Review" },
      { icon: "check", text: "Refund Tracking & Notice Handling" },
      { icon: "check", text: "AIS / 26AS Reconciliation" },
    ],
    buttonText: "Pay & File ITR",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />

      <section className="py-12 bg-transparent text-slate-800">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-12 bg-white rounded-3xl shadow-sm border border-slate-200">
          <h2 className="text-3xl font-bold text-[#C15F3C] mb-6">Business Income Tax Return (ITR) Filing Online</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Setting up a business and understanding the complexities of filing returns is essential to running a business. A business tax filing is an income tax return filing applicable to companies and other business entities. It serves as a comprehensive record of the business's earnings and expenses.
          </p>
          <p className="text-slate-600 mb-10 leading-relaxed">
            Business Income Tax return filings in India just got more straightforward with <strong>DoStartup</strong>. We help businesses easily file their tax returns and offer LEDGERS small business tax filing software. Our expert team makes the process less stressful and ensures deadlines and compliance requirements are met.
          </p>

          <div className="bg-white p-8 rounded-2xl mb-12 border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-bold text-[#C15F3C] mb-4">What is a business tax return?</h3>
            <p className="text-slate-600 leading-relaxed">
              A business tax return is a comprehensive report that outlines a business's income, expenses, and pertinent tax details, all presented in the designated ITR form. It entails annual submission and reporting of TDS, payroll-related entries and other statutory disclosures.
            </p>
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-6">Who should file a Business Income Tax Return?</h3>
          <p className="text-slate-600 mb-6">Filing a business income tax return is mandatory for:</p>
          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            {[
              { title: "Sole Proprietorships", desc: "For individual-owned businesses" },
              { title: "Partnership Firms", desc: "For businesses owned by two or more people" },
              { title: "Limited Liability Partnerships (LLPs)", desc: "For hybrid corporate structures" },
              { title: "Companies", desc: "Private, Public, or One Person Companies" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <CheckCircle className="w-5 h-5 text-[#C15F3C] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900 text-sm">{item.title}</div>
                  <div className="text-slate-500 text-xs">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-6">Types of Business Tax Filing</h3>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Different entity types use different forms: Proprietorships may use ITR-3 or ITR-4 (Sugam); Partnership firms file ITR-5; LLPs file ITR-5; Companies file ITR-6 (as applicable). The correct choice depends on turnover, nature of income, and audit status.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#C15F3C]/40 shadow-sm transition-colors">
              <h4 className="text-lg font-bold text-[#C15F3C] mb-3">Proprietorship Tax Return Filing</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Proprietorship income is taxed in the hands of the proprietor. Thresholds and slab rates are the same as individual tax rules. Proprietors may file ITR-3 or ITR-4 depending on whether they opt for presumptive taxation.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#C15F3C]/40 shadow-sm transition-colors">
              <h4 className="text-lg font-bold text-[#C15F3C] mb-3">Partnership Firm Tax Return Filing</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Partnership firms are taxed as separate entities and must file an income tax return every year irrespective of profit or loss. Partnership firms typically file ITR-5.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#C15F3C]/40 shadow-sm transition-colors">
              <h4 className="text-lg font-bold text-[#C15F3C] mb-3">LLP & Company Filing</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                LLPs and Companies are taxed at corporate rates and are required to file ITR-5 / ITR-6 respectively. Audit, transfer pricing, and other compliance obligations can affect due dates and filing methods.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl border border-[#C15F3C]/10 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">How DoStartup helps</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                We offer end-to-end Income Tax Return preparation and filing — income aggregation, deductions review, tax computation, and submission — with automated document reminders and expert verification.
              </p>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Powered by LEDGERS</h3>
              <p className="text-slate-600 leading-relaxed">
                Leverage intelligent automation to import financial data, detect eligible deductions, validate computations, securely manage documents, and generate fully compliant ITR forms — all from one unified platform.
              </p>
            </div>
            <div className="bg-[#FDF1EC] p-8 rounded-2xl border border-[#C15F3C]/20">
              <h3 className="text-2xl font-bold text-[#C15F3C] mb-4">Due Date & Important Timelines</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Due dates depend on entity type and audit requirement — companies and audited entities often have later deadlines. Always confirm the due date applicable to your entity and assessment year.
              </p>
              <div className="p-4 bg-white/50 rounded-xl border border-[#C15F3C]/20 text-[#C15F3C] font-bold text-sm text-center">
                Check Your Applicable Due Date Today
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Procedure for Business ITR Filing</h3>
          <div className="grid md:grid-cols-5 gap-4 mb-12">
            {[
              "Gather documents", "Choose Form", "Compute Income", "Pay Tax Due", "File & Verify"
            ].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-[#FDF1EC] rounded-full flex items-center justify-center text-[#C15F3C] font-bold mx-auto mb-3 border-2 border-[#C15F3C]/20">
                  {i + 1}
                </div>
                <div className="text-xs font-bold text-slate-700">{step}</div>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl mb-12 border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Why timely filing matters</h3>
            <p className="text-slate-600 leading-relaxed">
              Timely and accurate filings help you claim refunds, carry forward losses, support loan applications, and avoid penalties and notices. They also build credibility with banks, investors and regulators.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#C15F3C] to-[#A94E30] p-10 rounded-3xl text-white shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <h3 className="text-2xl font-bold mb-8 relative z-10">Documents Required to File Your Business ITR</h3>
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <ul className="space-y-4">
                {[
                  "PAN & Aadhaar",
                  "Books of Accounts / Financial Statements",
                  "Bank Statements"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <CheckCircle className="w-5 h-5 text-white/80 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <ul className="space-y-4">
                {[
                  "GST Returns (if applicable)",
                  "TDS Certificates & Form 26AS",
                  "Invoices & supporting vouchers"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <CheckCircle className="w-5 h-5 text-white/80 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Popularsearches />
      <Footer />
    </main>
  );
}
