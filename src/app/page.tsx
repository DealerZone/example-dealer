import { HomeHero } from "@/components/home/HomeHero";
import { FeaturedVehicles } from "@/components/home/FeaturedVehicles";
import { AboutSection } from "@/components/home/AboutSection";

export default function Home() {
  return (
    <>
      <HomeHero />
      <FeaturedVehicles />
      <AboutSection />
    </>
  );
}
