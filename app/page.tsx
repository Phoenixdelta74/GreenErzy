import HeroSection from "@/components/home/HeroSection";
import BiggerPictureSection from "@/components/home/BiggerPictureSection";
import ThreeDimensionsSection from "@/components/home/ThreeDimensionsSection";
import ConnectedEcosystemSection from "@/components/home/ConnectedEcosystemSection";
import CircularResourceSection from "@/components/home/CircularResourceSection";
import ProgressAndIndiaSection from "@/components/home/ProgressAndIndiaSection";
import FinalCta from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero: DPIIT badge, kinetic "Every" headline, 4 CTAs & Live Intelligence card */}
      <HeroSection />

      {/* 2 & 3. The Bigger Picture + A New Industrial Opportunity (3 Intelligences) */}
      <BiggerPictureSection />

      {/* 4. The GreenERZY Approach: Three Dimensions */}
      <ThreeDimensionsSection />

      {/* 5 & 6. One Connected Ecosystem (3-Tab Switcher) + 6-Stage Orbital Ring & Priority */}
      <ConnectedEcosystemSection />

      {/* 7 & 8. Circular Economy & Resource Management + End-of-Life 4 Focus Streams */}
      <CircularResourceSection />

      {/* 9 & 10. Progress With Purpose + Building for India (Viksit Bharat @ 2047) */}
      <ProgressAndIndiaSection />

      {/* 11. Final CTA: Every connection starts something */}
      <FinalCta />
    </div>
  );
}
