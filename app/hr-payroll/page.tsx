import Navbar from "../components/Navbar";
import DynamicPricingSection from "../components/DynamicPricingSection";
import FAQAccordion from "../components/Faq";
import Footer from "../components/Footer";
import Popularsearches from '../components/PopularSearches';
import Hero from '../components/Registration/HrPayrollHero';
import DynamicTabContent from '../components/DynamicTabContent';

export const metadata = {
  title: "Professional HR & Payroll Services - DoStartup",
  description: "End-to-end payroll management, statutory compliance (PF, ESI), and HR policy design for startups and established businesses.",
};

export default function HrPayrollPage() {
  const heroProps = {
    heading: "Smart & Scalable ",
    headingHighlight: "HR & Payroll Solutions",
    description: "Streamline your workforce management with our comprehensive payroll services. From monthly salary processing and PF/ESI compliance to professional HR policy design, we handle the details so you can focus on your team's growth.",
    features: [
      { text: "Accurate Monthly Salary Processing" },
      { text: "PF, ESI & PT Statutory Compliance" },
      { text: "Professional HR Policy Frameworks" },
      { text: "Employee Onboarding & Documentation" },
      { text: "TDS on Salary & Form 16 Support" },
    ],
    buttonText: "Get Started with Payroll",
  };

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      <Hero {...heroProps} />
      <DynamicTabContent category="hr-payroll" />
      <div className="bg-[#F4F3EE] py-8">
        <DynamicPricingSection category="hr-payroll" />
      </div>
      <FAQAccordion category="hr-payroll" />
      <Popularsearches />
      <Footer />
    </main>
  );
}
