"use client";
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
 title="GSTR - 10"
 rating={5}
 description="A taxable person whose GST registration is cancelled or surrendered has to file a return in Form GSTR-10 called Final Return. This is a statement of stocks held by such taxpayer on the day immediately preceding the date from which cancellation is made effective."
 exclusiveOffersCount={1}
 features={[
 "Basic",
 "Filed GSTR 10",
 "Acknowledgement Copy"
 ]}
/>

 <DynamicTabContent category="GST" />
 <DynamicPricingSection category="gstr-10" />
 <FAQAccordion />
 <Popularsearches />
 <Footer />
    </main>
  );
}
