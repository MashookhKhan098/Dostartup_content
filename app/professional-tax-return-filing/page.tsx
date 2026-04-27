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
  heroFallback: "/images/professional-tax-hero.png",
  ledgers: "/images/ledgers.jpg",
  whatsapp: "/images/whatsapp.png",
};

export default function ProfessionalTaxReturnPage() {
  const [heroImage, setHeroImage] = useState<string>(ASSETS.heroFallback);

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
        const serviceRes = await fetch(`${CMS_URL}/api/content/items/service?token=${TOKEN}&filter=${encodeURIComponent(JSON.stringify({ name: "Professional Tax Return Filing" }))}`);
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
          Home / Services / <span className="text-[#C15F3C] font-medium">Professional Tax Return Filing</span>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-3 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* TOP PRODUCT CARD SECTION (Matching FDI/WindingUp Style) */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6">
            
            {/* Left Image Card */}
            <div className="md:w-1/3 flex-shrink-0">
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100">
                <div className="bg-[#C15F3C] rounded-t-xl p-4 text-white text-center">
                  <h2 className="text-xl font-bold uppercase tracking-tight leading-tight">Professional Tax <br/> Return Filing</h2>
                  <div className="text-[10px] mt-1 opacity-90 uppercase font-semibold">Professional Tax Return Filing</div>
                </div>
                <div className="bg-white px-4 py-6 flex justify-center">
                  <div className="w-44 h-44 rounded-2xl overflow-hidden bg-white shadow-sm border-4 border-white flex items-center justify-center -mt-4">
                    <img src={heroImage} alt="Professional Tax hero" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              <ul className="mt-5 text-[10px] space-y-1.5 text-gray-400 font-bold uppercase tracking-tight">
                <li>Professional Tax Return Filing</li>
                <li className="text-[#C15F3C]">Professional Tax Return Filing</li>
                <li className="text-gray-400 normal-case italic font-medium leading-tight">Expert-assisted PT Return Filing with complete compliance support.</li>
                <li className="pt-3">
                   <button className="text-[10px] font-black text-[#C15F3C] underline decoration-dotted tracking-widest hover:text-[#A94E30] transition-colors">Load More</button>
                </li>
              </ul>
            </div>

            {/* Right Content Area within Card */}
            <div className="md:w-2/3 flex-1">
              <div className="inline-flex items-center gap-1.5 bg-[#FFF8F4] border border-[#FAE5DC] rounded-full px-3 py-1 mb-3">
                <div className="w-1.5 h-1.5 bg-[#C15F3C] rounded-full" />
                <span className="text-[10px] font-bold text-[#C15F3C] uppercase tracking-widest">STATE COMPLIANCE</span>
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Professional Tax Return Filing</h1>
              
              <div className="flex items-center gap-1.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                ))}
                <span className="text-xs text-slate-500 font-bold">(5)</span>
              </div>

              <p className="text-sm text-gray-500 font-bold leading-relaxed mb-6 italic">
                Simplified Filing with Expert Support. Ensure timely submission, avoid penalties, and keep your business compliant with state PT regulations.
              </p>

              {/* Offer Box (The 2 Exclusive Offers Box) */}
              <div className="relative mt-8">
                <div className="absolute -top-3 left-6 bg-white px-2 rounded-md text-[10px] font-bold text-[#C15F3C] border border-orange-100 uppercase tracking-widest">
                  2 Exclusive Offers
                </div>
                <div className="border-2 border-dashed rounded-xl border-orange-100 p-5 bg-[#FFF8F4]/30">
                  <div className="font-bold text-slate-900 text-sm">Basic</div>
                  <ul className="mt-3 text-xs text-gray-500 font-bold space-y-2">
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> PT Return Preparation</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> Government Portal Submission</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-[#C15F3C]" /> Acknowledgment Receipt</li>
                  </ul>
                  <div className="mt-5">
                    <button className="bg-white border-2 border-[#C15F3C] text-[#C15F3C] px-6 py-2 rounded-lg hover:bg-orange-50 transition-colors text-[10px] font-bold uppercase tracking-widest">
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-gray-50 pt-4 text-[10px] flex justify-between items-center text-gray-400 font-bold uppercase tracking-widest">
                <a className="text-[#C15F3C] hover:text-[#A94E30] cursor-pointer">Terms and conditions</a>
                <a className="text-[#C15F3C] hover:text-[#A94E30] cursor-pointer">Refer a Friend</a>
              </div>
            </div>
          </div>

          {/* Educational Content Section */}
          <article className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8">
            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Professional Tax <span className="text-[#C15F3C]">Return Filing</span></h2>
            <div className="space-y-6 text-gray-500 text-base leading-relaxed font-bold">
              <p>
                Professional Tax Return Filing is mandatory for individuals and businesses liable to pay Professional Tax. Professional Tax is a tax levied by the State Government on salaried individuals, professionals, or persons engaged in any trade, calling, or employment. In contrast, Professional Tax Return is a document filed with the state government containing details of the Tax paid by the individual or business.
              </p>
              <p className="italic border-l-4 border-[#C15F3C] pl-6 bg-gray-50 py-4 rounded-r-2xl">
                Filing Professional Tax Returns can be a complex and time-consuming process. <strong>DoStartup</strong> provides Professional Tax Return Filing services to assist clients in fulfilling their tax obligations. Our team of experts ensures that the entire process of PT return filing is completed promptly and hassle-free.
              </p>
            </div>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white rounded-2xl border border-gray-100 p-10 shadow-sm space-y-4">
               <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest border-b border-gray-50 pb-4">Tax Overview</h3>
               <p className="text-sm text-gray-400 font-bold leading-relaxed italic">
                 Professional Tax is a form of direct taxation imposed on individuals who earn an income through employment, profession, calling, or trade. Unlike the income tax levied by the Central Government, Professional Tax is imposed by the government of a particular state.
               </p>
             </div>

             <div className="bg-white rounded-2xl border border-gray-100 p-10 shadow-sm space-y-4">
               <h3 className="text-lg font-black text-gray-900 uppercase tracking-widest border-b border-gray-50 pb-4">Employer Obligations</h3>
               <p className="text-sm text-gray-400 font-bold leading-relaxed italic">
                 Employers must deduct professional tax from employees&apos; salaries, remit the collected amount to the relevant government department and file the prescribed Professional Tax Return within stipulated timeframes.
               </p>
             </div>
          </div>

        </div>

        {/* Right Column (Sidebar) */}
        <aside className="lg:col-span-4 space-y-6">
          <SidebarCart />
          
          {/* Offers and Discounts Box in Sidebar - Matching FDI styling */}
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

          <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6 border-b border-gray-50 pb-4">Related Guides</h4>
            <ul className="space-y-4">
              {[
                "Gujarat Professional Tax", "Telangana Professional Tax", "Professional Tax in Andhra Pradesh", "Kerala Professional Tax"
              ].map((guide, i) => (
                <li key={i}>
                  <a href="#" className="flex items-center justify-between group">
                    <span className="text-xs font-bold text-gray-500 group-hover:text-gray-900 transition-colors uppercase tracking-tight">{guide}</span>
                    <ChevronRight className="w-4 h-4 text-[#C15F3C] group-hover:translate-x-1 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

      </main>

      <DynamicPricingSection category="professional-tax-return-filing" />
      <FAQAccordion category="professional-tax-return-filing" />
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
