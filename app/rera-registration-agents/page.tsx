import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import ReraRegistrationHero from '../components/Registration/ReraRegistrationHero';
import DynamicTabContent from '../components/DynamicTabContent';

export default function Home() {

  const heroProps = {
    heading: "Fast & Compliant ",
    headingHighlight: "RERA Registration",
    description: "Get your RERA registration approved quickly and ensure full legal compliance for your real estate projects. Our experts guide you end-to-end for a smooth and hassle-free registration.",
    features: [
      { icon: "document", text: "End-to-End Assistance for All Registrations" },
      { icon: "chart", text: "Smart Solutions Tailored to Your Business Needs" },
      { icon: "users", text: "100% Online and Paperless Process" },
      { icon: "plus", text: "Quick Turnaround with Zero Hassle" },
      { icon: "document", text: "Dedicated Experts to Guide You at Every Step" },
    ],
    buttonText: "Apply Now",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <ReraRegistrationHero {...heroProps}/>
      <DynamicTabContent category="Proprietorship" />
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="rera-registration-agents" />
      </div>
      <FAQAccordion category="rera-registration-agents" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
