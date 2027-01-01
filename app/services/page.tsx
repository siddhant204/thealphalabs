import { Metadata } from "next";
import { ServicesHero } from "./ServicesHero";
import { ServiceBlock } from "./ServiceBlock";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore AI consulting, a 14-day implementation pilot, CRM integrations and custom software development.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceBlock />
      <CTA />
    </>
  );
}
