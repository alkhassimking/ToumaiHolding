import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Ecosystem from "@/components/sections/Ecosystem";
import About from "@/components/sections/About";
import Vision from "@/components/sections/Vision";
import Mission from "@/components/sections/Mission";
import BusinessActivities from "@/components/sections/BusinessActivities";
import Academy from "@/components/sections/Academy";
import WhyToumai from "@/components/sections/WhyToumai";
import Statistics from "@/components/sections/Statistics";
import Partnership from "@/components/sections/Partnership";
import type { Locale } from "@/i18n";
import { pageMetadata } from "@/lib/seo";

export function homeMetadata(locale: Locale): Metadata {
  return pageMetadata({ locale, path: "/" });
}

export function HomePage() {
  return (
    <>
      <Hero />
      <Ecosystem />
      <About />
      <Vision />
      <Mission />
      <BusinessActivities />
      <Academy />
      <WhyToumai />
      <Statistics />
      <Partnership />
    </>
  );
}
