import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/FssaiReturnFilingHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "FSSAI Return Filing - DoStartup",
  description: "Ensure your food business stays compliant with mandatory FSSAI return filing. Expert assistance for Form D1, D2, and other FSSAI compliance returns.",
};

export default function FssaiReturnFilingPage() {
  const heroProps = {
    heading: "Hassle-Free ",
    headingHighlight: "FSSAI Return Filing",
    description: "Avoid daily penalties and keep your food license active. Our experts handle your mandatory annual and half-yearly FSSAI returns (Form D1/D2) accurately and on time.",
    features: [
      { text: "Accurate filing of Form D1 & D2" },
      { text: "Expert review of purchase/sale data" },
      { text: "Timely alerts for filing deadlines" },
      { text: "End-to-end support on FoSCoS portal" },
      { text: "Digital confirmation & records" },
    ],
    buttonText: "Start Filing Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <DynamicTabContent category="fssai-return-filing" />
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="fssai-return-filing" />
      </div>
      <FAQAccordion category="fssai-return-filing" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
