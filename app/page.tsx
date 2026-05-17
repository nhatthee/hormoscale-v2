import FinalCTASection from "@/components/home/FinalCTASection";
import HeroSection from "@/components/home/HeroSection";
import ProductCardsSection from "@/components/home/ProductCardsSection";
import ResearchMethodologySection from "@/components/home/ResearchMethodologySection";
import SocialProofSection from "@/components/home/SocialProofSection";
import TrackingMattersSection from "@/components/home/TrackingMattersSection";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white font-sans text-[#0B1026] antialiased">
      <HeroSection />
      <ProductCardsSection />
      <TrackingMattersSection />
      <ResearchMethodologySection />
      <SocialProofSection />
      <FinalCTASection />
    </main>
  );
}
