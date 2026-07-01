import { Metadata } from "next";
import { ServicesHero } from "./ServicesHero";
import { ServiceBlock } from "./ServiceBlock";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack development, CRM automation, AI/ML solutions, and tech consulting. Explore our comprehensive range of technology services.",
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
