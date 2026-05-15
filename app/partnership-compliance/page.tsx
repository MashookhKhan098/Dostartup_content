import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/PartnershipComplianceHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "Partnership Compliance - DoStartup",
  description: "Stay compliant with partnership laws in India. Expert assistance for annual filings, tax returns, and statutory requirements.",
};

export default function PartnershipCompliancePage() {
  const heroProps = {
    heading: "Simplify Your ",
    headingHighlight: "Partnership Compliance",
    description: "Ensure your partnership firm stays legally compliant with our expert-led annual filing and tax services. From ITR-5 to GST returns, we handle it all while you focus on business growth.",
    features: [
      { text: "Statutory Annual Filing support" },
      { text: "Income Tax Return (ITR-5) filing" },
      { text: "GST compliance and return filing" },
      { text: "Expert bookkeeping assistance" },
      { text: "Fast and reliable processing" },
    ],
    buttonText: "Get Compliant Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <div className="py-12">
        <DynamicTabContent category="partnership-compliance" />
      </div>
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="partnership-compliance" />
      </div>
      <FAQAccordion category="partnership-compliance" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
