import CategorySection from "@/components/home/CategorySection";
import EditSection from "@/components/home/EditSection";
import HeroSection from "@/components/home/HeroSection";
import NewArrivalsSection from "@/components/home/NewArrivalsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <NewArrivalsSection />
      <EditSection />
    </>
  );
}