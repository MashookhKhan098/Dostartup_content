"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { Star, ChevronRight, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SidebarCart from "../components/SidebarCart";
import FAQAccordion from "../components/Faq";
import PopularSearches from "../components/PopularSearches";
import DynamicPricingSection from "../components/DynamicPricingSection";

const ASSETS = {
  logo: "/images/india-logo.jpg",
  hero: "/images/FDI-filing-RBI.jpg",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  adRight1: "/images/company-compliance.jpg",
  dinEkyc: "/images/din.jpg",
  cartIcon: "/images/cart.png",
  indiaFlag: "/images/india-flag.png",
  assuredBadge: "/images/Steps.png",
};

const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "";
const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "";

export default function FlaReturnFilingPage() {
  const [heroImage, setHeroImage] = useState<string>(ASSETS.hero);
  const [incomeTaxImage, setIncomeTaxImage] = useState<string>(ASSETS.ledgers);
  const [complianceImage, setComplianceImage] = useState<string>(ASSETS.adRight1);
  const [dinEkycImage, setDinEkycImage] = useState<string>(ASSETS.dinEkyc);

  const getImageUrl = (image: any) => {
    if (!image) return null;
    let path = "";
    if (typeof image === "string") {
      path = image;
    } else if (image && typeof image === "object") {
      path = image.path || image.url || "";
    }
    if (!path) return null;
    if (path.startsWith("http")) return path;
    const baseUrl = CMS_URL.replace(/\/$/, "");
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${baseUrl}/storage/uploads${cleanPath}`;
  };

  React.useEffect(() => {
    async function fetchData() {
      try {
        const baseUrl = CMS_URL.replace(/\/$/, "");
        const res = await fetch(`${baseUrl}/api/content/items/service?token=${TOKEN}`);
        const data = await res.json();
        const services = Array.isArray(data) ? data : (data?.entries || []);
        
        if (services.length > 0) {
          const hero = services.find((s: any) => s.name?.toLowerCase().includes("fla"));
          if (hero?.image) setHeroImage(getImageUrl(hero.image) || ASSETS.hero);

          const it = services.find((s: any) => s.name?.toLowerCase().includes("income tax"));
          if (it?.image) setIncomeTaxImage(getImageUrl(it.image) || ASSETS.ledgers);

          const comp = services.find((s: any) => s.name?.toLowerCase().includes("compliance") && s.name?.toLowerCase().includes("company"));
          if (comp?.image) setComplianceImage(getImageUrl(comp.image) || ASSETS.adRight1);

          const din = services.find((s: any) => s.name?.toLowerCase().includes("din"));
          if (din?.image) setDinEkycImage(getImageUrl(din.image) || ASSETS.dinEkyc);
        }
      } catch (error) {
        console.error("Data fetch error:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F3EE] font-sans text-gray-800 antialiased">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-[#F4F3EE] py-4">
        <div className="max-w-7xl mx-auto px-6 text-[13px] text-gray-500 font-bold">
          Home / Compliance Services / <span className="text-[#C15F3C] font-medium italic">FLA Return Filing</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column (Main Content) */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* Top Product Card */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6">
              {/* Left card part */}
              <div className="md:w-1/3 flex-shrink-0">
                <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                  <div className="bg-gradient-to-r from-[#C15F3C] to-[#A94E30] rounded-t-2xl p-4 text-white text-center">
                    <h2 className="text-xl font-bold uppercase tracking-tight">FLA RETURN</h2>
                    <div className="text-[10px] mt-1 opacity-90 font-semibold uppercase tracking-widest">Annual filing for investments</div>
                  </div>
                  <div className="bg-white px-4 py-6 flex justify-center">
                    <div className="w-40 h-40 rounded-2xl overflow-hidden bg-white shadow-sm border-4 border-white flex items-center justify-center -mt-4">
                      <img src={heroImage} alt="FLA hero" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
                <ul className="mt-5 text-[10px] space-y-2 text-gray-400 font-bold uppercase tracking-tight">
                  <li>FLA Return Filing</li>
                  <li className="text-[#C15F3C]">Companies with FDI must file</li>
                  <li className="text-gray-400 italic normal-case font-medium leading-tight">Annual submission to RBI to stay compliant.</li>
                  <li className="pt-2">
                    <button className="text-[#C15F3C] underline decoration-dotted font-black tracking-widest uppercase">Load More</button>
                  </li>
                </ul>
              </div>

              {/* Right card part */}
              <div className="md:w-2/3 flex-1 flex flex-col">
                <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-100 rounded-full px-3 py-1 mb-2 w-fit">
                  <div className="w-1.5 h-1.5 bg-[#C15F3C] rounded-full" />
                  <span className="text-[10px] font-bold text-[#C15F3C] uppercase tracking-widest">RBI COMPLIANCE</span>
                </div>
                <h1 className="text-2xl font-extrabold text-[#0B2545] mb-1 leading-tight tracking-tight">FLA Return Filing</h1>
                <div className="flex items-center gap-1.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                  ))}
                  <span className="text-xs text-slate-500 font-bold">(128 reviews)</span>
                </div>
                <p className="text-[11px] text-gray-500 font-medium leading-relaxed italic mb-6">
                  Companies that have received FDI and/or made FDI overseas in any financial year must complete FLA Return Filing with the RBI.
                </p>

                {/* Pricing Offer */}
                <div className="relative mt-auto">
                  <div className="absolute -top-3 left-6 bg-white px-2 rounded-md text-[10px] font-bold text-[#C15F3C] border border-orange-100 uppercase tracking-widest shadow-sm">
                    2 Exclusive Offers
                  </div>
                  <div className="border-2 border-dashed rounded-xl border-orange-100 p-5 bg-orange-50/20">
                    <div className="font-bold text-slate-900 text-sm">RBI Compliance</div>
                    <ul className="mt-3 text-[11px] text-gray-500 font-bold space-y-2">
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> Annual FLA Return Filing</li>
                      <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> RBI Compliance Support</li>
                    </ul>
                    <div className="mt-5">
                      <button className="bg-white border-2 border-[#C15F3C] text-[#C15F3C] px-6 py-2 rounded-lg hover:bg-orange-50 transition-colors text-[10px] font-black uppercase tracking-widest">
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-5 border-t border-gray-50 pt-4 text-[10px] flex justify-between items-center text-gray-400 font-bold uppercase tracking-widest">
                  <a className="text-[#C15F3C] hover:text-[#A94E30] cursor-pointer underline decoration-dotted">Terms and conditions</a>
                  <a className="text-[#C15F3C] hover:text-[#A94E30] cursor-pointer underline decoration-dotted">Refer a Friend</a>
                </div>
              </div>
            </div>

            {/* Main Article */}
            <article className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-6">FLA <span className="text-[#C15F3C]">Return Filing</span></h2>
              <div className="space-y-4 text-gray-500 text-[14px] leading-relaxed font-bold">
                <p>
                  The FLA Return is a mandatory annual filing for Indian companies, LLPs, and other entities engaged in receiving or making foreign direct investments. This includes entities involved in Foreign Direct Investment (FDI) within India or Overseas Direct Investment (ODI).
                </p>
                <p className="italic border-l-4 border-[#C15F3C] pl-6 bg-gray-50 py-4 rounded-r-2xl">
                   DoStartup provide expert services to help Indian Companies and LLPs efficiently handle their FLA Return filings.
                </p>
                <h3 className="text-lg font-bold text-slate-900 pt-2 uppercase tracking-widest border-b border-gray-50 pb-2">Introduction to FLA Return</h3>
                <p>
                  The Foreign Liabilities and Asset (FLA) Return is a mandatory annual report for Indian organisations that have received foreign direct investment (FDI) or have invested in FDI overseas. This report, submitted to the Reserve Bank of India (RBI), collects detailed information on the foreign liabilities and assets listed on these entities&apos; balance sheets.
                </p>
              </div>
            </article>

            {/* Related Guides (Compact size) */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-[12px] font-black mb-6 text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50 pb-3">Related Guides</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
                {[
                  "FLA Return Filing",
                  "What is FLA Return?",
                  "FDI in Insurance sector",
                  "8 Measure to Promote FDI",
                  "Types of Foreign investments in India"
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="flex items-center justify-between group">
                      <span className="text-xs font-bold text-gray-500 group-hover:text-gray-900 transition-colors uppercase tracking-tight">{item}</span>
                      <ChevronRight className="w-4 h-4 text-[#C15F3C] group-hover:translate-x-1 transition-transform" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Advisor Section */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3">
                <h4 className="text-[16px] font-black text-[#0B2545] uppercase tracking-widest border-b-2 border-[#C15F3C] w-fit pb-1">Contact Advisor</h4>
                <p className="text-[13px] text-gray-500 font-bold italic leading-relaxed max-w-md">
                  Need help with FLA filings? Our advisors can assist with end-to-end filing and documentation.
                </p>
              </div>
              <div className="shrink-0">
                <button className="bg-gradient-to-r from-[#C15F3C] to-[#A94E30] text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:from-[#A94E30] hover:to-[#8F3F27] transition-all shadow-xl hover:scale-105">
                  Schedule a Call
                </button>
              </div>
            </div>

          </section>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <SidebarCart />
            
            {/* Income Tax E-Filing Box (Compact) */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
               <h4 className="font-bold text-[#0B2545] mb-5 text-[12px] uppercase tracking-widest border-b border-gray-50 pb-3">Income Tax E-Filing</h4>
               <div className="flex items-center gap-4 group cursor-pointer">
                 <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                   <img src="/logo2.png" alt="DoStartup" className="w-full h-full object-contain" />
                 </div>
                 <div>
                   <div className="text-[#C15F3C] font-bold text-[10px] uppercase tracking-tight">Income Tax E-Filing</div>
                   <div className="text-gray-400 font-bold text-[8px] mt-0.5 uppercase">Income Tax E-Filing</div>
                 </div>
               </div>
               
               <div className="mt-5 flex items-center gap-4 group cursor-pointer border-t border-gray-50 pt-5">
                 <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                   <img src="/logo2.png" alt="DoStartup" className="w-full h-full object-contain" />
                 </div>
                 <div>
                   <div className="text-[#C15F3C] font-bold text-[10px] uppercase tracking-tight">Partnership Compliance</div>
                   <div className="text-gray-400 font-bold text-[8px] mt-0.5 uppercase">Partnership Compliance</div>
                 </div>
               </div>
            </div>

            {/* Company Compliance Ad (Ensuring content is not cut) */}
            <div className="rounded-[40px] overflow-hidden shadow-2xl border border-gray-100 bg-white group cursor-pointer">
              <div className="h-44 bg-slate-50 flex items-center justify-center p-2">
                <img src={complianceImage} alt="company compliance" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 text-center bg-white border-t border-gray-50">
                <span className="text-[10px] font-black text-[#0B2545] uppercase tracking-widest">Company Compliance</span>
              </div>
            </div>

            {/* DIN eKYC Ad (Ensuring content is not cut) */}
            <div className="rounded-[40px] overflow-hidden shadow-2xl border border-gray-100 bg-white group cursor-pointer">
              <div className="h-44 bg-slate-50 flex items-center justify-center p-2">
                <img src={dinEkycImage} alt="din ekyc" className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5 text-center bg-white border-t border-gray-50">
                <span className="text-[10px] font-black text-[#0B2545] uppercase tracking-widest">DIN eKYC</span>
              </div>
            </div>

          </aside>
        </div>

        {/* Dynamic sections */}
        <div className="mt-12">
          <DynamicPricingSection category="fla-return-filing" />
          <FAQAccordion category="fla-return-filing" />
          <PopularSearches />
        </div>

      </main>

      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-6 bottom-6 bg-gradient-to-r from-[#C15F3C] to-[#A94E30] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:scale-105 transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
        <span className="font-bold text-xs uppercase tracking-widest">Live Chat</span>
      </div>
    </div>
  );
}
