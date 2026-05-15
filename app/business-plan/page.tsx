import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/BusinessPlanHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "Professional Business Plan Services - DoStartup",
  description: "Get an investor-ready business plan crafted by experts. Strategy, market research, and financial projections for your startup.",
};

export default function BusinessPlanPage() {
  const heroProps = {
    heading: "Investor-Ready ",
    headingHighlight: "Business Plans",
    description: "Launch your business with a professional roadmap. Our expert strategists craft detailed business plans, financial projections, and pitch decks to help you secure funding and scale effectively.",
    features: [
      { text: "Comprehensive PDF Business Plan" },
      { text: "Investor Pitch Deck (PPT/PDF)" },
      { text: "3-5 Year Financial Projections" },
      { text: "Detailed Market & Competitor Analysis" },
      { text: "Expert Consultation & Revisions" },
    ],
    buttonText: "Build My Business Plan",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <div className="py-12">
        <DynamicTabContent category="business-plan" />
      </div>
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="business-plan" />
      </div>
      <FAQAccordion category="business-plan" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
