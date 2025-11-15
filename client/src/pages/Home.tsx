import { useRef } from "react";
import PromoBar from "@/components/PromoBar";
import Header from "@/components/Header";
import SecondaryNav from "@/components/SecondaryNav";
import HeroSection from "@/components/HeroSection";
import CategoriesGrid from "@/components/CategoriesGrid";
import PortfolioSlider from "@/components/PortfolioSlider";
import ProcessRoadmap from "@/components/ProcessRoadmap";
import QuoteForm from "@/components/QuoteForm";
import TrustSection from "@/components/TrustSection";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";

export default function Home() {
  const quoteRef = useRef<HTMLDivElement>(null);

  const scrollToQuote = () => {
    quoteRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <PromoBar />
      <Header onGetQuoteClick={scrollToQuote} />
      <SecondaryNav />
      <HeroSection onGetQuoteClick={scrollToQuote} onExploreClick={() => {
        document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
      }} />
      <CategoriesGrid />
      <PortfolioSlider />
      <ProcessRoadmap />
      <div ref={quoteRef}>
        <QuoteForm />
      </div>
      <TrustSection />
      <Footer />
      <FloatingContact />
    </div>
  );
}
