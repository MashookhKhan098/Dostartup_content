import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/ProprietorshipComplianceHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "Proprietorship Compliance - DoStartup",
  description: "Stay compliant with tax and legal requirements for sole proprietorships. Expert assistance for ITR filing, GST returns, and annual compliance.",
};

export default function ProprietorshipCompliancePage() {
  const heroProps = {
    heading: "Expert-Led ",
    headingHighlight: "Proprietorship Compliance",
    description: "Manage your sole proprietorship's tax and legal filings with ease. Our professionals handle your Income Tax Returns, GST filings, and more, ensuring complete peace of mind and zero penalties.",
    features: [
      { text: "Business Income Tax (ITR) filing" },
      { text: "GST monthly/quarterly return filing" },
      { text: "MSME/Udyam updates and compliance" },
      { text: "Detailed bookkeeping support" },
      { text: "Timely alerts for all tax deadlines" },
    ],
    buttonText: "Start Filing Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <div className="py-12">
        <DynamicTabContent category="proprietorship-compliance" />
      </div>
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="proprietorship-compliance" />
      </div>
      <FAQAccordion category="proprietorship-compliance" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
