import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/CaSupportHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "Professional CA Support Services - DoStartup",
  description: "Get expert financial guidance and tax consultation from certified Chartered Accountants. Support for audits, tax planning, and corporate compliance.",
};

export default function CaSupportPage() {
  const heroProps = {
    heading: "Certified ",
    headingHighlight: "CA Support Services",
    description: "Navigate complex financial and tax landscapes with confidence. Our team of experienced Chartered Accountants provides expert advisory on tax planning, statutory audits, and strategic business growth.",
    features: [
      { text: "Expert Tax Planning & Consultation" },
      { text: "Statutory & Internal Audit Support" },
      { text: "Detailed Business Advisory" },
      { text: "Representation in Tax Notices" },
      { text: "Comprehensive Financial Audits" },
    ],
    buttonText: "Book CA Consultation",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <div className="py-12">
        <DynamicTabContent category="ca-support" />
      </div>
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="ca-support" />
      </div>
      <FAQAccordion category="ca-support" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
