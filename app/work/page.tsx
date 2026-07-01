import { Metadata } from "next";
import { WorkHero } from "./WorkHero";
import { CaseStudies } from "./CaseStudies";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore our portfolio of successful projects — from custom software to automation systems and AI implementations.",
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
