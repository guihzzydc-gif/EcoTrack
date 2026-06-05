import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <div className="fixed inset-0 grid-pattern opacity-40 pointer-events-none z-0" />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <PricingSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
