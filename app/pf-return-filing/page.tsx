import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/PfReturnFilingHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "PF Return Filing Services - DoStartup",
  description: "Accurate and timely monthly PF return filing for your business. Expert assistance for ECR generation and EPFO compliance.",
};

export default function PfReturnFilingPage() {
  const heroProps = {
    heading: "Timely & Accurate ",
    headingHighlight: "PF Return Filing",
    description: "Ensure 100% compliance with EPFO regulations. Our payroll experts manage your monthly ECR filings, employee UAN management, and challan generation, so you can focus on growing your business.",
    features: [
      { text: "Monthly ECR generation & filing" },
      { text: "New employee UAN registration" },
      { text: "PF challan payment support" },
      { text: "Compliance with EPS & EDLI rules" },
      { text: "Detailed payroll & PF reports" },
    ],
    buttonText: "Start Filing Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <div className="py-12">
        <DynamicTabContent category="pf-return-filing" />
      </div>
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="pf-return-filing" />
      </div>
      <FAQAccordion category="pf-return-filing" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
