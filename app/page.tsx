import FinalCTASection from "@/components/home/FinalCTASection";
import HeroSection from "@/components/home/HeroSection";
import ProductCardsSection from "@/components/home/ProductCardsSection";
import SocialProofSection from "@/components/home/SocialProofSection";
import TrackingMattersSection from "@/components/home/TrackingMattersSection";
import SampleReportSection from "@/components/landing/SampleReportSection";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white font-sans text-[#0B1026] antialiased">
      <div id="top" tabIndex={-1} className="sr-only" aria-hidden />
      <HeroSection />
      <ProductCardsSection />
      <SampleReportSection />
      <TrackingMattersSection />
      <SocialProofSection />
      <FinalCTASection />
    </main>
  );
}
