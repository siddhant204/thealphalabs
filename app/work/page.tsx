import { Metadata } from "next";
import { WorkHero } from "./WorkHero";
import { CaseStudies } from "./CaseStudies";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore our products and capabilities in software engineering, workflow automation and AI.",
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
