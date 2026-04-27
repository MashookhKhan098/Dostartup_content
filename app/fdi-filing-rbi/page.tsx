"use client";

/* eslint-disable @next/next/no-img-element */

import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import PopularSearches from '../components/PopularSearches';
import SidebarCart from "../components/SidebarCart";
import { Check, ChevronRight, ChevronDown, Star, CheckCircle } from "lucide-react";

const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "";
const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "";

const ASSETS = {
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
  fdiFallback: "/images/FDI-filing-RBI.jpg",
};

export default function FdiFilingRbiPage() {
  const [heroImage, setHeroImage] = useState<string>(ASSETS.fdiFallback);

  const getImageUrl = (image: any) => {
    if (!image) return null;
    let path = "";
    if (typeof image === "string") {
      path = image;
    } else if (image && typeof image === "object" && image.path) {
      path = image.path;
    } else {
      return null;
    }
    if (!path) return null;
    if (path.startsWith("http")) return path;
    const base = CMS_URL.endsWith("/") ? CMS_URL.slice(0, -1) : CMS_URL;
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${base}/storage/uploads${cleanPath}`;
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const serviceRes = await fetch(`${CMS_URL}/api/content/items/service?token=${TOKEN}&filter=${encodeURIComponent(JSON.stringify({ name: "FDI filing with RBI" }))}`);
        const serviceData = await serviceRes.json();
        const entries = Array.isArray(serviceData) ? serviceData : (serviceData?.entries || []);
        if (entries.length > 0 && entries[0].image) {
          const url = getImageUrl(entries[0].image);
          if (url) setHeroImage(url);
        }
      } catch (error) {
        console.error("Data fetch error:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="bg-[#F4F3EE] min-h-screen font-sans antialiased text-[#4F4C45]">
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="bg-[#F4F3EE] py-5">
        <div className="max-w-7xl mx-auto px-6 text-sm text-gray-500 font-bold">
          Home / Services / <span className="text-[#C15F3C] font-medium italic">FDI filing with RBI</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-3 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* TOP PRODUCT CARD SECTION */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6">
            
            {/* Left Image Card */}
            <div className="md:w-1/3 flex-shrink-0">
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
                <div className="bg-[#A74A2F] rounded-t-xl p-4 text-white text-center">
                  <h2 className="text-xl font-bold uppercase tracking-tight leading-tight">FDI filing with RBI</h2>
                  <div className="text-[10px] mt-1 opacity-90 uppercase font-semibold tracking-widest">FDI filing with RBI</div>
                </div>
                <div className="bg-white px-4 py-6 flex justify-center">
                  <div className="w-44 h-44 rounded-2xl overflow-hidden bg-white shadow-sm border-4 border-white flex items-center justify-center -mt-4">
                    <img src={heroImage} alt="FDI filing hero" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <ul className="mt-5 text-[10px] space-y-1.5 text-gray-400 font-bold uppercase tracking-tight">
                <li>FDI filing with RBI</li>
                <li className="text-[#C15F3C]">FDI filing with RBI</li>
                <li className="text-gray-400 normal-case italic font-medium leading-tight">FCGPR for filing Convertible Note including CS certificate</li>
                <li className="pt-3">
                   <button className="text-[10px] font-black text-[#C15F3C] underline decoration-dotted tracking-widest hover:text-[#A94E30] transition-colors uppercase">Load More</button>
                </li>
              </ul>
            </div>

            {/* Right Content Area within Card */}
            <div className="md:w-2/3 flex-1 flex flex-col">
              <div className="inline-flex items-center gap-1.5 bg-[#FFF8F4] border border-[#FAE5DC] rounded-full px-3 py-1 mb-3 w-fit">
                <div className="w-1.5 h-1.5 bg-[#C15F3C] rounded-full" />
                <span className="text-[10px] font-bold text-[#C15F3C] uppercase tracking-widest">RBI COMPLIANCE</span>
              </div>
              
              <h1 className="text-2xl font-extrabold text-[#0B2545] mb-1">FDI filing with RBI</h1>
              
              <div className="flex items-center gap-1.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                ))}
                <span className="text-xs text-slate-500 font-bold">(5)</span>
              </div>

              <p className="text-[11px] text-[#A74A2F] italic font-medium mb-6 leading-relaxed">
                FCGPR for filing Convertible Note including CS certificate
              </p>

              {/* Offer Box (The 2 Exclusive Offers Box) */}
              <div className="relative mb-6">
                <div className="absolute -top-3 left-6 bg-white px-2 rounded-md text-[10px] font-bold text-[#C15F3C] border border-orange-100 uppercase tracking-widest shadow-sm">
                  2 Exclusive Offers
                </div>
                <div className="border-2 border-dashed rounded-xl border-orange-100 p-5 bg-[#FFF8F4]/30">
                  <div className="font-bold text-slate-900 text-sm">Basic</div>
                  <ul className="mt-3 text-xs text-gray-500 font-bold space-y-2">
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> FDI Compliance Report Preparation</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> Issuance and Submission</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> Approval and Acknowledgement Copy</li>
                  </ul>
                  <div className="mt-5">
                    <button className="bg-white border-2 border-[#C15F3C] text-[#C15F3C] px-6 py-2 rounded-lg hover:bg-orange-50 transition-colors text-[10px] font-black uppercase tracking-widest">
                      ADD
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-50 pt-4 text-[10px] flex justify-between items-center text-gray-400 font-bold uppercase tracking-widest mb-6">
                <a className="text-[#C15F3C] hover:text-[#A94E30] cursor-pointer underline decoration-dotted">Terms and conditions</a>
                <a className="text-[#C15F3C] hover:text-[#A94E30] cursor-pointer underline decoration-dotted">Refer a Friend</a>
              </div>

              {/* Offers and discounts moved BELOW terms and conditions */}
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-gray-50 space-y-4">
                <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Offers and discounts</h4>
                <div className="flex flex-wrap gap-6">
                   <div className="flex items-center gap-3 group cursor-pointer">
                      <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform">
                         <img src="/logo2.png" alt="DoStartup" className="w-full h-full object-contain grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                      </div>
                      <div>
                         <h6 className="text-[9px] font-black text-[#0B2545] uppercase tracking-tight leading-tight">LEDGERS Platform</h6>
                         <p className="text-[8px] text-gray-400 font-bold italic leading-tight">Invoicing, GST & Payroll</p>
                      </div>
                   </div>

                   <div className="flex items-center gap-3 group cursor-pointer">
                      <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform">
                         <img src="/logo2.png" alt="DoStartup" className="w-full h-full object-contain grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                      </div>
                      <div>
                         <h6 className="text-[9px] font-black text-[#0B2545] uppercase tracking-tight leading-tight">Save 18% with GST</h6>
                         <p className="text-[8px] text-gray-400 font-bold italic leading-tight">Get GST eInvoice with ITC</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Educational Content Section */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-10 space-y-8">
            <h2 className="text-2xl font-bold text-[#0B2545]">What is FDI Filing with RBI?</h2>
            <p className="text-[15px] text-[#4F4C45] leading-relaxed">
              Foreign Direct Investment (FDI) refers to investment made by a foreign entity into an Indian company. When a foreign investor receives shares or convertible instruments from an Indian company, the company is required to report this to the Reserve Bank of India (RBI) within a specified timeline. This reporting is done through the filing of Form FC-GPR (Foreign Currency — Gross Provisional Return).
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                 <h4 className="font-bold text-[#C15F3C] text-[14px] mb-3 uppercase tracking-wide">Who Must File</h4>
                 <ul className="space-y-2 text-sm text-[#4F4C45]">
                   {["Indian companies receiving FDI from foreign entities", "Startups issuing convertible notes to foreign investors", "Companies allotting equity/preference shares to NRIs or OCIs", "Firms receiving ESOP conversions by foreign employees"].map((item, i) => (
                     <li key={i} className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-[#C15F3C] rounded-full mt-1.5 shrink-0" /><span>{item}</span></li>
                   ))}
                 </ul>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                 <h4 className="font-bold text-[#C15F3C] text-[14px] mb-3 uppercase tracking-wide">Key Requirements</h4>
                 <ul className="space-y-2 text-sm text-[#4F4C45]">
                   {["Filing within 30 days of allotment of shares", "Reporting via RBI's FIRMS portal (Form FC-GPR)", "Certification from a Company Secretary (CS)", "KYC documents of foreign investor through AD Bank"].map((item, i) => (
                     <li key={i} className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-[#C15F3C] rounded-full mt-1.5 shrink-0" /><span>{item}</span></li>
                   ))}
                 </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Sidebar) */}
        <aside className="lg:col-span-4 space-y-6">
          <SidebarCart />
          
          {/* Offers and Discounts Box in Sidebar */}
          <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden">
             <div className="bg-white border-t border-gray-50 p-10 space-y-8">
                <h5 className="text-[14px] font-extrabold text-[#0B2545] uppercase tracking-tight">Offers and discounts</h5>
                
                <div className="flex items-center gap-5 group cursor-pointer">
                   <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                      <img src="/logo2.png" alt="DoStartup" className="w-full h-full object-contain grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                   </div>
                   <div>
                      <h6 className="text-[12px] font-bold text-[#0B2545] uppercase tracking-tight">LEDGERS Platform</h6>
                      <p className="text-[10px] text-gray-400 font-medium italic">Invoicing, GST & Payroll</p>
                   </div>
                </div>

                <div className="flex items-center gap-5 group cursor-pointer border-t border-gray-50 pt-6">
                   <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-2 group-hover:scale-110 transition-transform">
                      <img src="/logo2.png" alt="DoStartup" className="w-full h-full object-contain grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                   </div>
                   <div>
                      <h6 className="text-[12px] font-bold text-[#0B2545] uppercase tracking-tight leading-tight">Save 18% with GST Registration</h6>
                      <p className="text-[10px] text-gray-400 font-medium italic">Get GST eInvoice with Input Tax Credit</p>
                   </div>
                </div>
             </div>
          </div>
        </aside>

      </main>

      <DynamicPricingSection category="fdi-filing-rbi" />
      <FAQAccordion category="fdi-filing-rbi" />
      <PopularSearches />

      <Footer />

      {/* WhatsApp CTA */}
      <div className="fixed right-6 bottom-6 bg-gradient-to-r from-[#C15F3C] to-[#A94E30] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 hover:scale-105 transition-all cursor-pointer">
        <img src={ASSETS.whatsapp} alt="wa" className="w-5 h-5" />
        <span className="font-bold text-xs uppercase tracking-widest">Live Chat</span>
      </div>
    </div>
  );
}
