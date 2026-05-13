import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/FdiFilingRbiHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "FDI Filing with RBI - DoStartup",
  description: "Expert assistance for FEMA and RBI compliance. File FC-GPR, FC-TRS, and FLA returns seamlessly with our regulatory experts.",
};

export default function FdiFilingRbiPage() {
  const heroProps = {
    heading: "Expert Assistance for ",
    headingHighlight: "FDI Filing (RBI)",
    description: "Ensure your foreign investments are compliant with RBI and FEMA regulations. From FIRMS portal registration to filing FC-GPR and FC-TRS, our experts manage the entire reporting process for you.",
    features: [
      { text: "FC-GPR & FC-TRS filing on FIRMS portal" },
      { text: "Annual FLA Return assistance" },
      { text: "Entity Master & SMF registration" },
      { text: "FEMA & RBI regulatory consultation" },
      { text: "Documentation & Valuation support" },
    ],
    buttonText: "Get Compliant Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <DynamicTabContent category="fdi-filing-rbi" />
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="fdi-filing-rbi" />
      </div>
      <FAQAccordion category="fdi-filing-rbi" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
