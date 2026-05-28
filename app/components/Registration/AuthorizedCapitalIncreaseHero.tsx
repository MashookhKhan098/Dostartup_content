"use client";
import { useState, useEffect } from "react";
import { handleNeedHelpWhatsApp } from "@/lib/form-utils";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, MessageCircle, ExternalLink, X } from "lucide-react";
import AuthGateModal from "@/app/components/AuthGateModal";

export type Feature = { icon?: string; text: string };

export type AuthorizedCapitalIncreaseHeroProps = {
  heading?: string;
  headingHighlight?: string;
  description?: string;
  features?: Feature[];
  buttonText?: string;
};

const COCKPIT_BASE = process.env.NEXT_PUBLIC_COCKPIT_URL;
const COCKPIT_TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY;

const FALLBACK_PACKAGES = [
  { label: "Standard Capital Increase – ₹3,999", amount: 3999 },
];

export default function AuthorizedCapitalIncreaseHero({
  heading,
  headingHighlight,
  description,
  features,
  buttonText,
}: AuthorizedCapitalIncreaseHeroProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthGate, setShowAuthGate] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [countdown, setCountdown] = useState(0);
  const [pricingPackages, setPricingPackages] = useState(FALLBACK_PACKAGES);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company_pan: "",
    company_name: "",
    existing_authorized_capital: "",
    proposed_new_authorized_capital: "",
    package: FALLBACK_PACKAGES[0]?.label || "",
  });

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (error) throw error;
        setIsLoggedIn(!!user);
        if (user) {
          setFormData(prev => ({ ...prev, email: user.email || "" }));
        }
      } catch (err: any) {
        console.warn("Auth check skipped:", err.message);
      }
    };
    checkUser();

    const fetchPricing = async () => {
      try {
        const filter = JSON.stringify({ category: { "$regex": "^authorized-capital-increase$", "$options": "i" } });
        const res = await fetch(
          `${COCKPIT_BASE}/api/content/items/pricingCard?token=${COCKPIT_TOKEN}&filter=${encodeURIComponent(filter)}`,
          { cache: "no-store" }
        );
        const data = await res.json();
        const entries: any[] = Array.isArray(data) ? data : (data?.entries || []);
        const plans = entries.filter((e: any) => e.price).map((e: any) => ({ label: e.title || "Standard Plan", amount: Number(e.price) }));
        if (plans.length > 0) {
          setPricingPackages(plans);
          setFormData(prev => ({ ...prev, package: plans[0]?.label || "" }));
        }
      } catch {}
    };
    fetchPricing();

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showSuccessModal && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (showSuccessModal && countdown === 0 && whatsappUrl && paymentSuccess) {
      window.open(whatsappUrl, "_blank");
    }
    return () => clearTimeout(timer);
  }, [showSuccessModal, countdown, whatsappUrl, paymentSuccess]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const selectedPackage = (pricingPackages.find(p => p.label === formData.package) || pricingPackages[0] || FALLBACK_PACKAGES[0])!;

  const handlePayment = async () => {
    setLoading(true);
    const amount = selectedPackage.amount;

    try {
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, packageName: "Authorized Capital Increase" }),
      });
      const { orderId } = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: "INR",
        name: "DoStartup",
        description: "Authorized Capital Increase Service",
        order_id: orderId,
        handler: async function (response: any) {
          let user = null;
          try {
            const { data: { user: currentUser } } = await supabase.auth.getUser();
            user = currentUser ?? null;
          } catch (e) {
            console.warn("Auth check in payment handler failed");
          }

          // Update profile
          try {
            const finalEmail = user?.email || formData.email;
            const userName = user?.user_metadata?.full_name || formData.name || finalEmail?.split("@")[0];
            if (finalEmail) {
              const profileData: any = {
                name: userName,
                email: finalEmail,
                phone: formData.phone,
                phone_no: formData.phone,
                updated_at: new Date().toISOString(),
              };
              if (user?.id) profileData.id = user.id;
              await supabase.from("profiles").upsert(profileData, { onConflict: "email" });
            }
          } catch (profileErr: any) {
            console.error("Profile saving error:", profileErr.message);
          }

          const whatsappMsg =
            `🔔 *New Authorized Capital Increase Request*\n\n` +
            `👤 *Name:* ${formData.name}\n` +
            `📞 *Phone:* ${formData.phone}\n` +
            `📧 *Email:* ${formData.email || "Not provided"}\n` +
            `🏢 *Company:* ${formData.company_name} (PAN: ${formData.company_pan})\n` +
            `📈 *Existing Capital:* ${formData.existing_authorized_capital || "N/A"}\n` +
            `💰 *Proposed Capital:* ${formData.proposed_new_authorized_capital || "N/A"}\n` +
            `📦 *Package:* ${formData.package}\n` +
            `💵 *Payment ID:* ${response.razorpay_payment_id}\n\n` +
            `I have successfully completed the payment. Please proceed with my Authorized Capital Increase.`;

          const waUrl = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999644807"}?text=${encodeURIComponent(whatsappMsg)}`;

          // Save to Supabase
          try {
            const finalEmail = user?.email || formData.email || null;
            const { error: dbError } = await supabase.from("authorized_capital_increase").insert({
              name: formData.name,
              email: finalEmail,
              phone_no: formData.phone,
              company_pan: formData.company_pan,
              company_name: formData.company_name,
              existing_authorized_capital: formData.existing_authorized_capital,
              proposed_new_authorized_capital: formData.proposed_new_authorized_capital,
              amount: amount,
              payment_id: response.razorpay_payment_id,
              payment_state: "paid",
              created_at: new Date().toISOString(),
            });
            if (dbError) {
              console.error("DB insert error:", dbError);
              alert("Save Failed: " + dbError.message);
            }
          } catch (dbErr) {
            console.error("Failed to insert record:", dbErr);
          }

          // Send confirmation email
          fetch("/api/send-confirmation", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              service: "Authorized Capital Increase",
              paymentId: response.razorpay_payment_id,
              details: {
                "Company Name": formData.company_name,
                "Company PAN": formData.company_pan,
                "Existing Capital": formData.existing_authorized_capital,
                "Proposed Capital": formData.proposed_new_authorized_capital,
              },
            }),
          }).catch(err => console.error("Confirmation email failed", err));

          setWhatsappUrl(waUrl);
          setCountdown(5);
          setShowSuccessModal(true);
          setPaymentSuccess(true);
          setLoading(false);
          setStep(0);
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: { color: "#C15F3C" },
        modal: { ondismiss: () => setLoading(false) },
      };

      const rzp = (window as any).Razorpay ? new (window as any).Razorpay(options) : null;
      if (rzp) rzp.open();
      else alert("Razorpay script not loaded. Please refresh.");
    } catch (err: any) {
      console.error("Payment error:", err);
      alert("Something went wrong with the payment.");
      setLoading(false);
    }
  };

  const handleAuthSuccess = (user: any) => {
    setIsLoggedIn(true)
    setFormData((prev: any) => ({ ...prev, email: user.email || prev.email }))
    setShowAuthGate(false)
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.name || !formData.phone || (!isLoggedIn && !formData.email)) {
        alert("Please fill in all required fields");
        return;
      }
      if (formData.phone.length !== 10) {
        alert("Please enter a valid 10-digit phone number");
        return;
      }
      if (!isLoggedIn && formData.email) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          alert("Please enter a valid email address");
          return;
        }
      }
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      if (!currentUser) { setShowAuthGate(true); return }
      setStep(2);
    } else if (step === 2) {
      if (!formData.company_pan || !formData.company_name || !formData.existing_authorized_capital || !formData.proposed_new_authorized_capital) {
        alert("Please fill in all company and capital details");
        return;
      }
      setStep(3);
    }
  };

  return (
    <div className="bg-[#F4F3EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT SECTION */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-[#E5E2DA] p-6">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-64 flex-shrink-0">
                <div className="w-full h-48 bg-gradient-to-br from-[#C15F3C] to-[#C15F3C] rounded-xl border border-[#E5E2DA] flex items-center justify-center p-4 text-center shadow-inner">
                  <span className="text-white font-semibold text-xl">Authorized<br/>Capital Increase</span>
                </div>
                <div className="mt-4 space-y-2">
                  {["Fast & Compliant", "Expert MCA Guidance", "End-to-End Support"].map((item) => (
                    <p key={item} className="text-sm text-[#6F6B63] hover:text-[#C15F3C] cursor-pointer">{item}</p>
                  ))}
                  <button className="text-sm text-[#C15F3C] font-medium hover:underline">Learn More →</button>
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 bg-white border border-[#E5E2DA] rounded-full px-3 py-1 shadow-sm">
                  <div className="w-2 h-2 bg-[#C15F3C] rounded-full" />
                  <span className="text-[10px] font-medium text-[#C15F3C] tracking-widest uppercase">MCA COMPLIANCE</span>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-[#2F2E2B] leading-tight">
                    {heading}<br />
                    <span className="text-[#C15F3C]">{headingHighlight}</span>
                  </h1>
                  <p className="text-sm text-[#6F6B63] leading-relaxed mt-3 max-w-md">{description}</p>
                </div>

                <div className="bg-[#C15F3C]/5 border border-[#C15F3C]/20 rounded-2xl p-6">
                  <span className="inline-block bg-[#C15F3C] text-white text-[10px] font-medium px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">What We Provide</span>
                  <div className="space-y-3">
                    {features?.map((f, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#C15F3C] border border-[#C15F3C]/20 shadow-sm">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-[#2F2E2B]">{f.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <button className="text-[#C15F3C] hover:text-[#C15F3C]/90 transition-colors">Terms and conditions</button>
                  <button onClick={() => handleNeedHelpWhatsApp(headingHighlight || heading || "Authorized Capital Increase")} className="text-[#C15F3C] hover:text-[#C15F3C]/90 transition-colors">Need Help?</button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR – FORM */}
          <div id="registration-form" className="lg:w-[400px] bg-white rounded-2xl shadow-sm border border-[#E5E2DA] overflow-hidden self-start">
            <div className="bg-gradient-to-r from-[#C15F3C] to-[#C15F3C] px-6 py-4">
              <h2 className="text-lg font-semibold text-white">Authorized Capital Increase</h2>
              <p className="text-sm text-[#C15F3C]/80">Complete MCA filing</p>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-[#6F6B63] mb-1">Your Name *</label>
                      <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Full Name"
                        className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white" />
                    </div>
                    {!isLoggedIn && (
                      <div>
                        <label className="block text-xs text-[#6F6B63] mb-1">Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Email Address"
                          className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white" />
                      </div>
                    )}
                    <div>
                      <label className="block text-xs text-[#6F6B63] mb-1">Phone Number *</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required maxLength={10}
                        onInput={(e: React.FormEvent<HTMLInputElement>) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, ""); }}
                        placeholder="10-digit mobile number"
                        className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white" />
                    </div>
                    <button type="submit" className="w-full bg-[#C15F3C] text-white font-medium py-3 rounded-lg text-sm hover:bg-[#A94E30] transition shadow-sm">
                      Continue →
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-[#6F6B63] mb-1">Company PAN *</label>
                        <input type="text" name="company_pan" value={formData.company_pan} onChange={handleInputChange} required maxLength={15}
                          placeholder="ABCDE1234F"
                          className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white uppercase" />
                      </div>
                      <div>
                        <label className="block text-xs text-[#6F6B63] mb-1">Company Name *</label>
                        <input type="text" name="company_name" value={formData.company_name} onChange={handleInputChange} required
                          placeholder="Name"
                          className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs text-[#6F6B63] mb-1">Existing Authorized Capital *</label>
                      <input type="text" name="existing_authorized_capital" value={formData.existing_authorized_capital} onChange={handleInputChange} required
                        placeholder="e.g. ₹ 1,00,000"
                        className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white" />
                    </div>

                    <div>
                      <label className="block text-xs text-[#6F6B63] mb-1">Proposed New Authorized Capital *</label>
                      <input type="text" name="proposed_new_authorized_capital" value={formData.proposed_new_authorized_capital} onChange={handleInputChange} required
                        placeholder="e.g. ₹ 5,00,000"
                        className="w-full border border-[#E5E2DA] rounded-lg px-4 py-3 text-sm text-[#2F2E2B] placeholder-[#B1ADA1] focus:outline-none focus:ring-1 focus:ring-[#C15F3C] bg-white" />
                    </div>

                    <div className="flex gap-2">
                      <button type="button" onClick={() => setStep(1)} className="flex-1 bg-white border border-[#E5E2DA] text-[#6F6B63] font-medium py-3 rounded-lg text-sm hover:bg-[#F9F8F6] transition">Back</button>
                      <button type="submit" className="flex-[2] bg-[#C15F3C] text-white font-medium py-3 rounded-lg text-sm hover:bg-[#A94E30] transition shadow-sm">
                        Review & Pay →
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-center gap-2 text-xs text-[#B1ADA1] pt-2">
                  <svg className="w-4 h-4 text-[#C15F3C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Secure Gateway · Instant access</span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* REVIEW MODAL */}
      <AnimatePresence>
        {step === 3 && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
              <div className="bg-gradient-to-r from-[#C15F3C] to-[#C15F3C] px-8 py-6 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold text-white">Review Your Details</h3>
                  <p className="text-white/80 text-xs font-bold">Final check before ROC filing</p>
                </div>
                <button onClick={() => setStep(2)} className="text-white/60 hover:text-white transition"><X className="w-6 h-6" /></button>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold text-[#B1ADA1] uppercase tracking-wider">Contact Info</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-[#6F6B63] font-bold">Name:</span> <span className="font-extrabold text-[#2F2E2B]">{formData.name}</span></p>
                      <p><span className="text-[#6F6B63] font-bold">Email:</span> <span className="font-extrabold text-[#2F2E2B] break-all">{formData.email}</span></p>
                      <p><span className="text-[#6F6B63] font-bold">Phone:</span> <span className="font-extrabold text-[#2F2E2B]">{formData.phone}</span></p>
                    </div>
                  </div>
                  <div className="space-y-4 border-l border-[#E5E2DA] pl-6">
                    <h4 className="text-[10px] font-bold text-[#B1ADA1] uppercase tracking-wider">Company Details</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-[#6F6B63] font-bold">Name:</span> <span className="font-extrabold text-[#2F2E2B]">{formData.company_name}</span></p>
                      <p><span className="text-[#6F6B63] font-bold">PAN:</span> <span className="font-extrabold text-[#2F2E2B] uppercase">{formData.company_pan}</span></p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#C15F3C]/5 rounded-2xl p-6 border border-[#C15F3C]/20 flex justify-between items-center">
                  <div>
                    <span className="text-[#6F6B63] text-sm font-bold">Package Amount</span>
                    <p className="text-2xl font-extrabold text-[#2F2E2B]">₹{selectedPackage.amount.toLocaleString()} <span className="text-xs font-bold text-[#B1ADA1]">incl. taxes</span></p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="flex-1 border border-[#E5E2DA] hover:bg-[#F9F8F6] text-[#6F6B63] font-bold py-4 rounded-2xl transition uppercase tracking-wide text-sm">Edit</button>
                  <button onClick={handlePayment} disabled={loading}
                    className="flex-[2] bg-[#C15F3C] hover:bg-[#C15F3C]/90 text-white font-bold py-4 rounded-2xl transition shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wide text-sm">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      <>{buttonText || `Pay ₹${selectedPackage.amount.toLocaleString()} Online`} →</>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AuthGateModal isOpen={showAuthGate} onClose={() => setShowAuthGate(false)} onSuccess={handleAuthSuccess} prefillName={formData.name || ''} prefillPhone={formData.phone || ''} />

      {/* SUCCESS MODAL */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
              <div className="bg-gradient-to-r from-[#C15F3C] to-[#C15F3C] p-8 text-center relative">
                <button onClick={() => setShowSuccessModal(false)} className="absolute top-4 right-4 text-white/80 hover:text-white transition"><X className="w-6 h-6" /></button>
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <CheckCircle2 className="w-12 h-12 text-[#C15F3C]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Payment Successful!</h3>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-3 text-center">
                  <p className="text-[#2F2E2B] font-extrabold text-lg">Thank you, {formData.name}!</p>
                  <p className="text-[#6F6B63] text-sm leading-relaxed font-bold">
                    Your payment of <span className="font-extrabold text-[#C15F3C]">₹{selectedPackage.amount.toLocaleString()}</span> has been received successfully.
                  </p>
                </div>
                <div className="bg-[#C15F3C]/5 rounded-2xl p-4 border border-[#C15F3C]/20 space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#6F6B63]">Service</span>
                    <span className="font-extrabold text-[#2F2E2B]">Authorized Capital Increase</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#6F6B63]">Status</span>
                    <span className="text-[#10B981] font-extrabold">PAID</span>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="text-center text-[10px] text-[#B1ADA1] mb-4 uppercase tracking-widest font-extrabold">What&apos;s Next?</div>
                  <button onClick={() => window.open(whatsappUrl, "_blank")}
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 uppercase tracking-wide text-sm">
                    <MessageCircle className="w-5 h-5" />
                    Complete via WhatsApp
                    <ExternalLink className="w-4 h-4 opacity-70" />
                  </button>
                  <div className="mt-4 text-center">
                    <p className="text-xs text-[#6F6B63] font-bold flex items-center justify-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      Redirecting to WhatsApp in <span className="font-extrabold text-[#C15F3C]">{countdown}s</span>...
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
