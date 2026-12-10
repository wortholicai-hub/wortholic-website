import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import OurServices from "@/components/OurServices";
import FeaturedWork from "../components/ProvidedService/FeaturedWork";
import ProcessSection from "@/components/Process/ProcessSection";
import TechMarquee from "@/components/Hero/TechMarquee";
import IndustriesPage from "@/components/IndustriesPage/IndustriesPage";


import { cardsDataByPage } from "../components/ProvidedService/featurepage1";
import {
  featuredWork1,
  featuredWork2,
  featuredWork3,
  featuredWork4,
  featuredWork5,
  featuredWork6,
} from "../components/ProvidedService/featurepage1";
import { createMetadata } from "@/lib/seo";


export const metadata = createMetadata({
  title: "AI Product Engineering & Custom Software Development",
  description:
    "Wortholic builds AI products, custom software, automation workflows, and dedicated engineering teams for companies that need senior execution.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <OurServices />

      {/* Sticky Featured Works Container - 600vh for 6x full-screen scroll */}
      <div className="relative h-[600vh] mt-10">
        <FeaturedWork
          {...featuredWork1}
          cardsData={cardsDataByPage[0]}
          sectionType="apps"
          additionalClass="sticky top-15 h-screen w-full overflow-hidden"
        />
        <FeaturedWork
          {...featuredWork2}
          cardsData={cardsDataByPage[1]}
          sectionType="ai-products"
          additionalClass="sticky top-15 h-screen w-full overflow-hidden"
        />
        <FeaturedWork
          {...featuredWork3}
          cardsData={cardsDataByPage[2]}
          sectionType="ai-ml"
          additionalClass="sticky top-15 h-screen w-full overflow-hidden"
        />
        <FeaturedWork
          {...featuredWork4}
          cardsData={cardsDataByPage[3]}
          sectionType="automation"
          additionalClass="sticky top-15 h-screen w-full overflow-hidden"
        />
        <FeaturedWork
          {...featuredWork5}
          cardsData={cardsDataByPage[4]}
          sectionType="educators"
          additionalClass="sticky top-15 h-screen w-full overflow-hidden"
        />
        <FeaturedWork
          {...featuredWork6}
          cardsData={cardsDataByPage[5]}
          sectionType="crm"
          additionalClass="sticky top-15 h-screen w-full overflow-hidden"
        />
      </div>

      <ProcessSection />
      <TechMarquee />
      <IndustriesPage />
    </>
  );
}
