import { Metadata } from "next";
import { AboutHero } from "./AboutHero";
import { Values } from "./Values";
import { TechStack } from "./TechStack";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "How our team decides where AI can help, what needs human review and how to measure the result.",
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
