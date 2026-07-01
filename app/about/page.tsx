import { Metadata } from "next";
import { AboutHero } from "./AboutHero";
import { Values } from "./Values";
import { TechStack } from "./TechStack";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about The Alpha Labs — our mission, values, and the technology stack that powers the solutions we build.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Values />
      <TechStack />
      <CTA />
    </>
  );
}
