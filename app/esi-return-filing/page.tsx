"use client";

import { useEffect, useState } from "react";
import { Check, Shield, Clock, Users, FileText } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import PopularSearches from "../components/PopularSearches";
import { supabase } from "@/lib/supabase";
import ServiceModal from "../components/ServiceModal";

const EMPLOYEE_RANGES = [
  "1–10 employees",
  "11–20 employees",
  "21–50 employees",
  "51–100 employees",
  "101–500 employees",
  "500+ employees",
];

export default function EsiReturnFilingPage(): React.ReactElement {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [panGstin, setPanGstin] = useState("");
  const [employees, setEmployees] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Auto-fill if logged in
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setIsLoggedIn(true);
        setEmail(user.email || "");
        setName(user.user_metadata?.full_name || "");
        const { data: profile } = await supabase
          .from("profiles")
          .select("phone, name")
          .eq("id", user.id)
          .single();
        if (profile) {
          if (profile.phone) setPhone(profile.phone);
          if (profile.name) setName(profile.name);
        }
      }
    };
    fetchUser();
  }, []);

  const validatePanGstin = (val: string) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[A-Z0-9]{1}$/;
    return panRegex.test(val) || gstRegex.test(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !employees) {
      alert("Please fill in all required fields.");
      return;
    }
    if (!isLoggedIn && !email) {
      alert("Please provide your email address.");
      return;
    }
    if (panGstin && !validatePanGstin(panGstin)) {
      alert("Invalid PAN or GSTIN format.\nPAN: AAAAA0000A\nGSTIN: 22AAAAA0000A1Z5");
      return;
    }
    setShowModal(true);
  };

  const handlePaymentSuccess = async (response: any, paidAmount: number): Promise<string | void> => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      const insertData: any = {
        name,
        email,
        phone_no: phone,
        pan_gstin: panGstin.toUpperCase(),
        employees,
        payment_state: "paid",
        payment_id: response.razorpay_payment_id,
        amount: paidAmount,
      };
      if (user) insertData.user_id = user.id;
      const { data, error } = await supabase
        .from("esi_return_filing")
        .insert(insertData)
        .select()
        .single();
      if (error) console.error("ESI filing save error:", error.message);
      return data?.id;
    } catch (err: any) {
      console.error("ESI filing insertion error:", err.message);
    }
  };

  const benefits = [
    { title: "Dedicated Expert", desc: "Experienced HR compliance specialist assigned to your account" },
    { title: "Timely Filings", desc: "Never miss ESI deadlines with automated reminders" },
    { title: "Contribution Mapping", desc: "Accurate employee contribution tracking and reconciliation" },
    { title: "ESIC Portal Filing", desc: "Direct submission to ESIC portal with acknowledgment" },
  ];

  return (
    <div className="min-h-screen bg-[#F4F3EE]">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-left">
        <nav className="text-sm text-[#6F6B63]">
          <span className="hover:text-[#C15F3C] cursor-pointer" onClick={() => window.location.href = '/'}>Home</span> /
          <span className="hover:text-[#C15F3C] cursor-pointer ml-1">Compliance</span> /
          <span className="text-[#C15F3C] font-medium ml-1">ESI Return Filing</span>
        </nav>
      </div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 text-left">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* LEFT: Content */}
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 bg-white border border-[#E5E2DA] rounded-full px-4 py-1.5 shadow-sm">
              <div className="w-2 h-2 bg-[#C15F3C] rounded-full" />
              <span className="text-xs font-medium text-[#C15F3C] uppercase tracking-wider font-bold">HR & Payroll Compliance</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-[#2F2E2B] leading-tight">
              Professional <span className="text-[#C15F3C]">ESI Return</span> <br /> Filing Service
            </h1>

            <p className="text-lg text-[#6F6B63] max-w-2xl">
              Ensure timely ESI contribution management, mapping, and monthly filing.
              Supported by a dedicated accountant and the LEDGERS HR system.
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
                <span className="text-xs font-medium text-[#6F6B63]">100% Compliant Filings</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-medium text-[#6F6B63]">On-time Every Month</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                <span className="text-xs font-medium text-[#6F6B63]">10,000+ Businesses</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Form Card */}
          <div className="w-full lg:w-[420px] sticky top-24">
            <div className="bg-white rounded-3xl shadow-xl border border-[#E5E2DA] p-8">
              <h3 className="text-xl font-bold text-[#2F2E2B] mb-2">Get Started Now</h3>
              <p className="text-sm text-[#6F6B63] mb-6">Fill in your details for ESI Return Filing assistance.</p>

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
                  <label className="text-[10px] font-bold text-[#B1ADA1] uppercase ml-1">PAN / GSTIN</label>
                  <input
                    value={panGstin}
                    maxLength={15}
                    onChange={(e) => setPanGstin(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
                    className="w-full border border-[#E5E2DA] rounded-xl px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none transition-all bg-white font-mono uppercase font-bold"
                    placeholder="AAAAA0000A or 22AAAAA0000A1Z5"
                  />
                  <p className="text-[9px] text-[#B1ADA1] ml-1 italic">PAN (10 chars) or GSTIN (15 chars)</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-[#B1ADA1] uppercase ml-1">Number of Employees</label>
                  <select
                    required
                    value={employees}
                    onChange={(e) => setEmployees(e.target.value)}
                    className="w-full border border-[#E5E2DA] rounded-xl px-4 py-3 text-sm text-[#2F2E2B] focus:ring-1 focus:ring-[#C15F3C] outline-none transition-all bg-white font-bold"
                  >
                    <option value="">Select employee range</option>
                    {EMPLOYEE_RANGES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <button
                  disabled={loading}
                  className="w-full bg-[#C15F3C] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#A94E30] transition-all transform active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : "Request ESI Assistance"}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-[#F4F3EE] flex items-center justify-between font-bold">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-[#F4F3EE]" />
                  ))}
                </div>
                <p className="text-[10px] text-[#B1ADA1] font-medium uppercase tracking-tight">Trusted by 10,000+ businesses</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* INFO SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Filing Deadlines */}
        <div className="bg-white rounded-3xl shadow-sm border border-[#E5E2DA] p-8 text-left">
          <h2 className="text-xl font-bold text-[#2F2E2B] mb-6">ESI Return Filing Deadlines</h2>
          <div className="overflow-x-auto rounded-xl border border-[#E5E2DA]">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FFF8F4]">
                <tr>
                  <th className="py-4 px-6 font-bold text-[#C15F3C]">Return Type</th>
                  <th className="py-4 px-6 font-bold text-[#C15F3C]">Due Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-[#F4F3EE]"><td className="py-4 px-6 font-bold text-[#2F2E2B]">Monthly Contribution</td><td className="py-4 px-6 text-[#6F6B63] font-bold">15th of the following month</td></tr>
                <tr className="border-t border-[#F4F3EE]"><td className="py-4 px-6 font-bold text-[#2F2E2B]">Annual Return</td><td className="py-4 px-6 text-[#6F6B63] font-bold">31st January of the following year</td></tr>
                <tr className="border-t border-[#F4F3EE]"><td className="py-4 px-6 font-bold text-[#2F2E2B]">Half-yearly Contribution Returns</td><td className="py-4 px-6 text-[#6F6B63] font-bold italic">Within 42 days of the end of each contribution period</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Documents + Penalty */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-white rounded-3xl shadow-sm border border-[#E5E2DA] p-8">
            <h3 className="text-lg font-bold text-[#2F2E2B] mb-5">Essential Documents</h3>
            <ul className="space-y-3">
              {["Attendance register", "Form 6", "Register of wages", "Accident register", "Cancelled cheque of the company", "PAN card of the organisation", "Monthly challans and returns for ESI"].map((doc, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-[#6F6B63] font-bold">
                  <div className="w-6 h-6 flex items-center justify-center bg-[#FFF8F4] border border-[#E5E2DA] rounded-lg flex-shrink-0">
                    <FileText size={12} className="text-[#C15F3C]" />
                  </div>
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-[#E5E2DA] p-8">
            <h3 className="text-lg font-bold text-[#2F2E2B] mb-5">Penalty Structure</h3>
            <div className="space-y-3">
              {[
                { label: "Delay under 2 months", value: "5% per annum" },
                { label: "Delay 2–4 months", value: "10% per annum" },
                { label: "Delay 4–6 months", value: "15% per annum" },
                { label: "Delay over 6 months", value: "25% per annum" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-[#F4F3EE] text-sm font-bold">
                  <span className="text-[#6F6B63]">{item.label}</span>
                  <span className="font-semibold text-[#2F2E2B]">{item.value}</span>
                </div>
              ))}
              <div className="pt-2 flex justify-between items-center text-sm font-bold">
                <span className="text-[#6F6B63]">Interest for delayed payments</span>
                <span className="font-bold text-[#C15F3C]">12% annually</span>
              </div>
            </div>
          </div>
        </div>

        {/* How We Help */}
        <div className="bg-white rounded-3xl shadow-sm border border-[#E5E2DA] p-8 text-left">
          <h2 className="text-xl font-bold text-[#2F2E2B] mb-6">How We Support ESI Return Filing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Document Collection", desc: "An expert will gather all necessary data and documents required for ESI return preparation specific to your business needs." },
              { title: "Return Preparation", desc: "Our ESI expert will meticulously prepare your ESI return ensuring accuracy and compliance with regulations." },
              { title: "Return Filing", desc: "Following your verification, our dedicated professional will file the ESI return with the ESIC department and secure your compliance." },
            ].map((item, i) => (
              <div key={i} className="p-6 bg-[#F4F3EE]/50 rounded-2xl border border-white">
                <div className="w-10 h-10 bg-[#C15F3C]/10 rounded-xl flex items-center justify-center mb-4">
                  <Check className="w-5 h-5 text-[#C15F3C]" />
                </div>
                <h4 className="font-bold text-[#2F2E2B] mb-2">{item.title}</h4>
                <p className="text-sm text-[#6F6B63] leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* PRICING & FAQ */}
      <div className="bg-white">
        <DynamicPricingSection category="esi-return-filing" />
      </div>

      <FAQAccordion category="esi-return-filing" />
      <PopularSearches />
      <Footer />

      {/* ServiceModal */}
      <ServiceModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        registrationId="new-esi-filing"
        packageName="Standard Package - ₹1,999"
        serviceName="ESI Return Filing"
        tableName="esi_return_filing"
        skipDocuments={true}
        prefillName={name}
        prefillEmail={email}
        prefillPhone={phone}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
