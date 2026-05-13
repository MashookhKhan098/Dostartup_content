import ProfessionalTaxReturnFilingHero from "@/app/components/Registration/ProfessionalTaxReturnFilingHero";
import DynamicTabContent from "@/app/components/DynamicTabContent";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Tax Return Filing Online | State Compliance Solutions",
  description: "File your Professional Tax (PT) returns online across all Indian states. Expert assistance for monthly and annual PT filings, compliance advisory, and registration.",
  keywords: "professional tax return, pt filing online, professional tax compliance, state tax filing, pt registration, dostartup",
};

export default function ProfessionalTaxReturnFilingPage() {
  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <div className="pt-20">
        <ProfessionalTaxReturnFilingHero 
          heading="Stay Compliant with"
          headingHighlight="Professional Tax Filing"
          description="Manage your state-level tax obligations effortlessly. We provide end-to-end support for Professional Tax filings across all applicable states in India, ensuring accuracy and timely submission."
          features={[
            { text: "Multi-State PT Compliance" },
            { text: "Monthly & Annual Returns" },
            { text: "Expert Slab Rate Analysis" },
            { text: "Zero Non-Compliance Risk" }
          ]}
        />
        <DynamicTabContent category="professional-tax-return-filing" />
      </div>
      <Footer />
    </main>
  );
}
