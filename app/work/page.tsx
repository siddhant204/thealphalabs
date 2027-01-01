import { Metadata } from "next";
import { WorkHero } from "./WorkHero";
import { CaseStudies } from "./CaseStudies";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Try a campaign workflow and calculate the costs of a sample trip with Fleet Manager.",
};

export default function WorkPage() {
  return (
    <>
      <WorkHero />
      <CaseStudies />
      <CTA />
    </>
  );
}
