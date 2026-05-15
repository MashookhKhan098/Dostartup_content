"use client";


import React, { useState } from "react";
import {
 Star,
 ChevronRight,
 ShoppingBag,
 Plus,
 CheckCircle,
 Search,
 MessageCircle,
 Grid,
 Zap,
} from "lucide-react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import SidebarCart from "../components/SidebarCart";
import Footer from "../components/Footer";
import PopularSearches from "../components/PopularSearches";
import BlogSidebar from "../components/BlogSidebar";
import NameChangeCompanyHero from "../components/Registration/NameChangeCompanyHero";

export default function CompanyNameChange() {
 const [gstChecked, setGstChecked] = useState(false);

 const ASSETS = {
 logo: "/logo2.png",
 hero: "/images/dostartup-compliance.png",
 ledgers: "/images/ledgers.jpg",
 whatsapp: "/images/whatsapp.png",
 cartIcon: "/images/cart-icon.svg",
 indiaFlag: "/images/india-flag.png",
 adRight1: "/images/dostartup-compliance.png",
 dinEkyc: "/images/din.jpg",
 };

 return (
 <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800">
 {/* Navbar - Imported */}
 <Navbar />

  <NameChangeCompanyHero
    heading="Company Name Change"
    description="Change your company name seamlessly with our expert-assisted process. Get your new company name approved and incorporated with 100% digital and paperless filing."
    features={[
      { text: "AI-Powered Name Approval" },
      { text: "Expert Guidance Throughout" },
      { text: "Paperless & Digital Process" }
    ]}
  />

  {/* Main Content */}
  <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
  {/* Left Column */}
  <section className="lg:col-span-8 space-y-6">

 {/* Article */}
 <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
 <h1 className="text-3xl font-extrabold text-slate-900 mb-8 border-b pb-4">
 Company Name Change Process Under Companies Act, 2013
 </h1>

 <div className="space-y-6 text-[15px] leading-relaxed text-gray-700 font-bold">
 <p>
 Changing a company's name is a strategic decision that may be
 driven by rebranding, expansion, or legal requirements. Under
 the Companies Act, 2013, a company can change its name by
 following a proper legal procedure and obtaining approval from
 the Registrar of Companies (ROC).
 </p>

 <h3 className="text-xl font-bold text-slate-900 pt-4 flex items-center gap-2">
    <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
    Documents Required to Change Business Name
 </h3>
 <p>
 The documents required for changing a company name include:
 </p>

 <h4 className="font-bold text-slate-900 text-lg mt-4">
 Attachments to Form MGT-14 (For Changing Company Name):
 </h4>
 <ul className="list-none space-y-3 bg-gray-50 p-6 rounded-xl border border-gray-100">
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Certified True Copies of the Special Resolutions along with the explanatory statement.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>A copy of the meeting notice was sent to members, including all annexures.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Altered Memorandum & Article of Association.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Copy of the Attendance Sheet of the General Meeting.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Shorter Notice Consent, if applicable.</span>
 </li>
 </ul>

 <h4 className="font-bold text-slate-900 text-lg mt-6">
 Attachments to Form INC-24 (For Name Change Approval):
 </h4>
 <ul className="list-none space-y-3 bg-gray-50 p-6 rounded-xl border border-gray-100">
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Notice along with Explanatory Statements.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Certified True Copy of the Special Resolution.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Altered Memorandum & Article of Association.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Minutes of the General Meeting.</span>
 </li>
 <li className="flex items-start gap-3">
 <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
 <span>Affidavit from Directors.</span>
 </li>
 </ul>

 <p className="mt-6 text-sm text-gray-500">
 Changing a company's name typically takes around 10 to 15 working
 days due to the need for approvals from various departments.
 </p>

 <h3 className="text-xl font-bold text-slate-900 pt-6 flex items-center gap-2">
    <div className="w-1.5 h-6 bg-amber-600 rounded-full" />
    Procedure for Company Name Change
 </h3>
 <ol className="list-decimal pl-5 space-y-3 p-4">
 <li>Convene a Board Meeting and pass a resolution for name change.</li>
 <li>Check name availability with ROC (apply for name reservation).</li>
 <li>Call a General Meeting and pass Special Resolution.</li>
 <li>File Form MGT-14 with ROC within 30 days.</li>
 <li>File Form INC-24 for name change approval.</li>
 <li>Obtain fresh Certificate of Incorporation with new name.</li>
 </ol>
 </div>
 </article>

 {/* Documents + other registrations */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
 <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
 <h3 className="text-xl font-bold mb-6 text-slate-900 border-b pb-3">
 Documents Required For Name Change
 </h3>
 <ul className="space-y-4 text-sm text-gray-700 font-bold">
 <li className="flex items-center gap-3 hover:text-amber-700 cursor-pointer transition-colors">
    <ChevronRight className="w-4 h-4 text-amber-500" /> Board Resolution for Name Change
 </li>
 <li className="flex items-center gap-3 hover:text-amber-700 cursor-pointer transition-colors">
    <ChevronRight className="w-4 h-4 text-amber-500" /> Special Resolution (Form MGT-14)
 </li>
 <li className="flex items-center gap-3 hover:text-amber-700 cursor-pointer transition-colors">
    <ChevronRight className="w-4 h-4 text-amber-500" /> Altered Memorandum of Association
 </li>
 <li className="flex items-center gap-3 hover:text-amber-700 cursor-pointer transition-colors">
    <ChevronRight className="w-4 h-4 text-amber-500" /> Altered Articles of Association
 </li>
 <li className="flex items-center gap-3 hover:text-amber-700 cursor-pointer transition-colors">
    <ChevronRight className="w-4 h-4 text-amber-500" /> Notice of General Meeting
 </li>
 </ul>
 <button className="mt-8 px-6 py-2 border-2 border-slate-900 rounded-lg text-sm font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition-all w-full">
 LOAD MORE
 </button>
 </div>

 <aside className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
 <h3 className="text-xl font-bold mb-6 text-slate-900 border-b pb-3">
 Other Registrations
 </h3>
 <ul className="space-y-4 text-sm font-bold">
 {[
 ["Documents Required for LLP Registration", 8],
 ["Documents Required for Proprietorship Registration", 2],
 ["Documents Required for Company Registration", 2],
 ["Documents Required for Trademark Registration", 7],
 ["Documents Required for GST Registration", 10],
 ].map(([label, count]) => (
 <li
 key={label as string}
 className="flex justify-between items-start hover:text-amber-700 cursor-pointer transition-colors group"
 >
 <span className="group-hover:translate-x-1 transition-transform">{label}</span>
 <span className="bg-amber-100 text-amber-800 rounded-full w-6 h-6 inline-flex items-center justify-center text-xs ml-3 shrink-0">
 {count}
 </span>
 </li>
 ))}
 </ul>
 </aside>
 </div>


 </section>

 {/* Right column (sidebar) */}
 <aside className="lg:col-span-4 hidden lg:block relative">
    <div className="sticky top-28 z-30 mb-6">
      <SidebarCart />
    </div>

 <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 border border-gray-100">
 <h4 className="font-bold mb-4 text-slate-900 text-sm uppercase tracking-wider border-b pb-2">Related Guides</h4>
 <ul className="text-sm space-y-3 font-bold text-gray-700">
 <li className="hover:text-amber-700 cursor-pointer flex gap-3 group items-center">
    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-amber-600 transition-colors" />
    <span className="group-hover:translate-x-1 transition-transform">Company Name Change Process</span>
 </li>
 <li className="hover:text-amber-700 cursor-pointer flex gap-3 group items-center">
    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-amber-600 transition-colors" />
    <span className="group-hover:translate-x-1 transition-transform">Form INC-24 Filing Guide</span>
 </li>
 <li className="hover:text-amber-700 cursor-pointer flex gap-3 group items-center">
    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-amber-600 transition-colors" />
    <span className="group-hover:translate-x-1 transition-transform">MCA Name Approval Guidelines</span>
 </li>
 <li className="hover:text-amber-700 cursor-pointer flex gap-3 group items-center">
    <div className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-amber-600 transition-colors" />
    <span className="group-hover:translate-x-1 transition-transform">MOA & AOA Amendment</span>
 </li>
 </ul>
 </div>

  <div className="rounded-2xl overflow-hidden shadow-sm mb-6 border border-gray-100 group cursor-pointer relative">
    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
    <img
      src={ASSETS.adRight1}
      alt="company compliance"
      className="w-full h-56 object-cover object-top group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute bottom-4 left-4 right-4 z-20">
       <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg text-center">
          <h4 className="font-bold text-slate-900 text-sm">Automated Compliance</h4>
       </div>
    </div>
  </div>

 <div className="rounded-2xl overflow-hidden shadow-sm mb-8 border border-gray-100 group cursor-pointer relative">
    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
    <img
    src={ASSETS.dinEkyc}
    alt="din ekyc"
    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute bottom-4 left-4 right-4 z-20">
       <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg text-center">
          <h4 className="font-bold text-slate-900 text-sm">DIN eKYC Filing</h4>
       </div>
    </div>
 </div>

 </aside>
 </main>
 
 <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
    <DynamicPricingSection category="name-change" />
 </div>

 <FAQAccordion category="name-change" title="FAQs for Company Name Change" />

 <PopularSearches />
 
 {/* Re-added Footer as requested */}
 <Footer />

 {/* WhatsApp CTA */}
 <div className="fixed right-6 bottom-6 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:scale-105 transition-all cursor-pointer">
 <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5 brightness-0 invert" />
 <span className="font-bold text-sm tracking-wide">Expert Chat</span>
 </div>
 </div>
 );
}
