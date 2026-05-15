import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/FlaReturnFilingHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "FLA Return Filing Services - DoStartup",
  description: "Mandatory annual Foreign Liabilities and Assets (FLA) return filing with RBI. Expert assistance for companies with FDI and ODI.",
};

export default function FlaReturnFilingPage() {
  const heroProps = {
    heading: "Accurate & Timely ",
    headingHighlight: "FLA Return Filing",
    description: "Keep your company compliant with RBI's mandatory annual reporting. Our FEMA experts manage your Foreign Liabilities and Assets (FLA) return filing on the FLAIR portal, ensuring precision and zero penalties.",
    features: [
      { text: "Annual FLA Return on FLAIR portal" },
      { text: "Detailed Foreign Asset reporting" },
      { text: "Expert RBI & FEMA consultation" },
      { text: "Verification of financial schedules" },
      { text: "Digital acknowledgement & records" },
    ],
    buttonText: "Start My Filing",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <div className="py-12">
        <DynamicTabContent category="fla-return-filing" />
      </div>
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="fla-return-filing" />
      </div>
      <FAQAccordion category="fla-return-filing" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
