import Nav from "@/components/marketing/Nav";
import Hero from "@/components/marketing/Hero";
import HowItWorks from "@/components/marketing/HowItWorks";
import Features from "@/components/marketing/Features";
import StatsBand from "@/components/marketing/StatsBand";
import ProductPreview from "@/components/marketing/ProductPreview";
import Security from "@/components/marketing/Security";
import CTA from "@/components/marketing/CTA";
import Footer from "@/components/marketing/Footer";

export default function MarketingHome() {
  return (
    <div className="min-h-screen bg-[#0A0B0D]">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <StatsBand />
        <ProductPreview />
        <Security />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
