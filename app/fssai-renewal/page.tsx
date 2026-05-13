import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/FssaiRenewalHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "FSSAI Renewal - DoStartup",
  description: "Ensure your food business stays compliant with FSSAI by renewing your license before it expires. Fast and secure online renewal service.",
};

export default function FssaiRenewalPage() {
  const heroProps = {
    heading: "Get Your ",
    headingHighlight: "FSSAI Renewal",
    description: "Ensure your food business stays compliant with FSSAI by renewing your license before it expires. Our professional team simplifies the renewal process with a fast, secure, and fully online service.",
    features: [
      { text: "100% Online renewal process" },
      { text: "Expert assistance throughout the process" },
      { text: "Fast, effortless, and transparent" },
      { text: "Swift processing and quick approval" },
      { text: "Receive your FSSAI certificate without delay" },
    ],
    buttonText: "Apply Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <DynamicTabContent category="fssai-renewal" />
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="fssai-renewal" />
      </div>
      <FAQAccordion category="fssai-renewal" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
