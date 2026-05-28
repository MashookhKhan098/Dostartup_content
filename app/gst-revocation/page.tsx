import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Gst/Hero';
import DynamicTabContent from '../components/DynamicTabContent';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero
        imageUrl="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop"
        title="GST Revocation"
        rating={5}
        description="GST Revocation service by DoStartup helps businesses restore their canceled GST registration by assisting with application preparation, submission, and follow-up. Our experts ensure seamless and timely reinstatement, allowing businesses to resume operations without interruptions."
        exclusiveOffersCount={2}
        features={[
          "Andaman and Nicobar Islands",
          "Filing Revocation Application",
          "Followup and Clarifications",
          "Reactivated GSTIN",
          "GST Compliance Advisory"
        ]}
      />
      <DynamicTabContent category="GST" />
      <DynamicPricingSection />
      <FAQAccordion />
      <Popularsearches />
      <Footer />
    </main>
  );
}
