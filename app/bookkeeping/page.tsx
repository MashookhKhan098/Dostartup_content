"use client";

import { useState, useEffect } from "react";
import { Check, Shield, Clock } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import { supabase } from "@/lib/supabase";
import ServiceModal from "../components/ServiceModal";

export default function BookkeepingPage(): React.ReactElement {
  const [gstin, setGstin] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Auto-fill user data if logged in
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setIsLoggedIn(true);
        setEmail(user.email || "");
        setName(user.user_metadata?.full_name || "");
        
        // Fetch phone from profile if available
        const { data: profile } = await supabase
          .from('profiles')
          .select('phone, name')
          .eq('id', user.id)
          .single();
          
        if (profile) {
          if (profile.phone) setPhone(profile.phone);
          if (profile.name) setName(profile.name);
        }
      }
    };
    fetchUser();
  }, []);

  const validateGST = (gst: string) => {
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[A-Z0-9]{1}$/;
    return gstRegex.test(gst.toUpperCase());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name || !phone) {
      alert("Please fill in all required fields.");
      return;
    }

    if (gstin) {
      if (gstin.length !== 15) {
        alert("GSTIN must be exactly 15 characters long.");
        return;
      }
      if (!validateGST(gstin)) {
        alert("Invalid GSTIN format. Example: 22AAAAA0000A1Z5");
        return;
      }
    }

    // Now we JUST show the modal. Insertion happens after payment.
    setShowModal(true);
  };

  const handlePaymentSuccess = async (response: any, paidAmount: number) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const insertData: any = {
        name,
        email,
        phone_no: phone,
        gstin: gstin.toUpperCase(),
        payment_state: "paid",
        payment_id: response.razorpay_payment_id,
        amount: paidAmount, // The modal passes the amount in Rupees
      };

      if (user) insertData.user_id = user.id;

      const { data, error } = await supabase
        .from("bookkeeping")
        .insert(insertData)
        .select()
        .single();

      if (error) {
        console.error("Final insertion error:", error.message);
      }
      return data?.id;
    } catch (err: any) {
      console.error("Late insertion error:", err.message);
    }
  };

  const benefits = [
    { title: "Dedicated Accountant", desc: "Expert support for your daily books" },
    { title: "Statutory Compliance", desc: "Timely GST, IT, and ROC filings" },
    { title: "Automated Reconciliations", desc: "Seamless bank feed integration" },
    { title: "Audit Ready Reports", desc: "Balance sheet & P&L on demand" },
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE]">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left">
        <nav className="text-sm text-[#6F6B63]">
          <span className="hover:text-[#C15F3C] cursor-pointer" onClick={() => window.location.href='/'}>Home</span> / 
          <span className="hover:text-[#C15F3C] cursor-pointer ml-1">Services</span> / 
          <span className="text-[#C15F3C] font-medium ml-1">Bookkeeping</span>
        </nav>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 text-left">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* LEFT: Content */}
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white border border-[#E5E2DA] rounded-full px-4 py-1.5 shadow-sm">
              <div className="w-2 h-2 bg-[#C15F3C] rounded-full" />
              <span className="text-xs font-medium text-[#C15F3C] uppercase tracking-wider">Accounting Services</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-[#2F2E2B] leading-tight">
              Professional <span className="text-[#C15F3C]">Bookkeeping</span> & <br /> Statutory Compliance
            </h1>
            
            <p className="text-lg text-[#6F6B63] max-w-2xl">
              A dedicated accountant to keep your books accurate, reconcile accounts, 
              and handle statutory filings—GST, Income Tax, and ROC—without the cost of full-time staff.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex gap-4 p-4 bg-white/50 rounded-2xl border border-white transition-all hover:bg-white hover:shadow-sm">
                  <div className="w-10 h-10 bg-[#C15F3C]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-[#C15F3C]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2F2E2B] text-sm">{benefit.title}</h3>
                    <p className="text-xs text-[#6F6B63] mt-0.5">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-8 pt-6">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="text-xs font-medium text-[#6F6B63]">100% Secure Data</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-medium text-[#6F6B63]">24/7 Portal Access</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Form Card */}
          <div className="w-full lg:w-[420px] sticky top-24">
            <div className="bg-white rounded-3xl shadow-xl border border-[#E5E2DA] p-8">
              <h3 className="text-xl font-bold text-[#2F2E2B] mb-2">Get Started Now</h3>
              <p className="text-sm text-[#6F6B63] mb-6">Enter your details for a custom bookkeeping plan.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#B1ADA1] uppercase ml-1">Full Name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-[#E5E2DA] rounded-xl px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none transition-all bg-white font-bold"
                    placeholder="e.g. John Doe"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#B1ADA1] uppercase ml-1">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^0-9+]/g, ""))}
                    className="w-full border border-[#E5E2DA] rounded-xl px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none transition-all bg-white font-bold"
                    placeholder="+91 00000 00000"
                  />
                </div>

                {!isLoggedIn && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#B1ADA1] uppercase ml-1">Email Address</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#E5E2DA] rounded-xl px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none transition-all bg-white font-bold"
                      placeholder="john@example.com"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#B1ADA1] uppercase ml-1">GSTIN (Official Format)</label>
                  <input
                    value={gstin}
                    maxLength={15}
                    onChange={(e) => setGstin(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
                    className="w-full border border-[#E5E2DA] rounded-xl px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none transition-all bg-white font-mono uppercase font-bold"
                    placeholder="22AAAAA0000A1Z5"
                  />
                  <p className="text-[9px] text-[#B1ADA1] ml-1 mt-0.5 italic">Example: 22AAAAA0000A1Z5</p>
                </div>

                <button
                  disabled={loading}
                  className="w-full bg-[#C15F3C] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#A94E30] transition-all transform active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    "Request Setup"
                  )}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-[#F4F3EE] flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-[#F4F3EE]" />
                  ))}
                </div>
                <p className="text-[10px] text-[#B1ADA1] font-medium">Joined by 10k+ entrepreneurs</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* PRICING & FAQ */}
      <div className="bg-white">
        <DynamicPricingSection category="bookkeeping" />
      </div>

      <FAQAccordion category="bookkeeping" />

      <Footer />

      {/* MODAL */}
      <ServiceModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        registrationId="new-bookkeeping"
        packageName="Standard Bookkeeping"
        serviceName="Bookkeeping Service"
        tableName="bookkeeping"
        skipDocuments={true}
        prefillName={name}
        prefillEmail={email}
        prefillPhone={phone}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
