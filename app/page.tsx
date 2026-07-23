import NewHero from "@/components/home/NewHero";
import About from "@/components/home/About";
import MyBrands from "@/components/home/MyBrands";
import BrandValues from "@/components/home/BrandValues";
import ServicesPreview from "@/components/home/ServicesPreview";
import Rebuild from "@/components/home/Rebuild";
// import Resources from "@/components/home/Resources";
// import FeaturedWork from "@/components/home/FeaturedWork";
import SpeakingTeaser from "@/components/home/SpeakingTeaser";
import CTABanner from "@/components/ui/CTABanner";

export default function Home() {
  return (
    <>
      <NewHero />
      <About />
      <MyBrands />
      <BrandValues />
      <ServicesPreview />
      <Rebuild />
      {/* <Resources /> */}
      {/* <FeaturedWork /> */}
      <SpeakingTeaser />
      <CTABanner />
    </>
  );
}
