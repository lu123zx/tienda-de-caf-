import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedBundle } from "@/components/home/FeaturedBundle";
import { BestSellers } from "@/components/home/BestSellers";
import { TrustBar } from "@/components/layout/TrustBar";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedBundle />
      <BestSellers />
      <TrustBar />
      <Testimonials />
    </>
  );
}
