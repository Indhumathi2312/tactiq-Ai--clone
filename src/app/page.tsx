import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import BenefitSection from "@/components/BenefitSection";
import ProofSection from "@/components/ProofSection";
import BannerSection from "@/components/BannerSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-hidden bg-white">
      <HeroSection />
      <FeaturesSection />
      <BenefitSection />
      <ProofSection />
      <BannerSection />
      <Footer />
    </main>
  );
}
