"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ProductCard } from "./ProductCard";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProductFeature {
  title: string;
  description: string;
}

interface ProductMetric {
  label: string;
  value: string;
}

interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  features: ProductFeature[];
  metrics: ProductMetric[];
}

const products: Product[] = [
  {
    id: "fleet-manager",
    name: "Fleet Manager",
    tagline: "Every Rupee. Every Route. Every Day.",
    description: "Fleet management software for Indian transport agencies. Track driver advances, vehicle profits, and vendor margins — all in one place. Built for businesses that need clear visibility into their transport operations.",
    url: "https://fleetmanager.thealphalabs.io",
    features: [
      {
        title: "Salary & Advance Tracking",
        description: "Log every advance against each driver. See net payable instantly.",
      },
      {
        title: "Vehicle-by-Vehicle Profit",
        description: "Every trip logged with fuel, toll, and driver cost. Net car profit, always current.",
      },
      {
        title: "Vendor Margin Tracking",
        description: "Set client and vendor rates per KM. Automatically calculate earnings.",
      },
    ],
    metrics: [
      { label: "Ledgers", value: "3" },
      { label: "Workflow", value: "Log → Pay" },
    ],
  },
];

function SectionDivider() {
  return (
    <div className="relative py-16">
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-px h-full"
        style={{
          background: "linear-gradient(to bottom, transparent, oklch(0.75 0.18 45 / 0.3), transparent)",
        }}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: easeOutExpo }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-alpha-orange/30 border border-alpha-orange/50"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.5 }}
        style={{ boxShadow: "0 0 12px oklch(0.75 0.18 45 / 0.4)" }}
      />
    </div>
  );
}

function ComingSoonCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: easeOutExpo }}
      className="relative p-12 rounded-2xl bg-alpha-charcoal/10 border border-dashed border-alpha-graphite/40 text-center"
    >
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: "radial-gradient(ellipse at center, oklch(0.75 0.18 45 / 0.02) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10">
        <motion.div
          className="w-16 h-16 mx-auto mb-6 rounded-xl bg-alpha-graphite/30 flex items-center justify-center"
          animate={{
            boxShadow: [
              "0 0 0 0 oklch(0.75 0.18 45 / 0)",
              "0 0 20px 5px oklch(0.75 0.18 45 / 0.1)",
              "0 0 0 0 oklch(0.75 0.18 45 / 0)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            className="w-8 h-8 text-alpha-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </motion.div>
        <h3 className="text-xl font-semibold text-alpha-ink mb-2">More Products Coming</h3>
        <p className="text-alpha-muted max-w-md mx-auto">
          We&apos;re always building. Stay tuned for more tools designed to solve real business challenges.
        </p>
      </div>
    </motion.div>
  );
}

export function ProductShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const progressBarScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} className="relative py-24 sm:py-32">
      {/* Background elements */}
      <div className="absolute inset-0 bg-alpha-black" />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-grid-fade opacity-10" />

      {/* Progress indicator line */}
      <motion.div
        className="fixed left-0 top-0 bottom-0 w-1 z-50 origin-top hidden lg:block"
        style={{
          scaleY: progressBarScale,
          background: "linear-gradient(to bottom, oklch(0.75 0.18 45), oklch(0.65 0.20 35))",
          boxShadow: "0 0 10px oklch(0.75 0.18 45 / 0.5)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
        >
          <motion.span
            className="inline-block text-alpha-orange text-sm font-semibold uppercase tracking-wider mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.1 }}
          >
            Our Portfolio
          </motion.span>
          <h2 className="text-3xl sm:text-4xl font-bold text-alpha-ink mb-4">
            Built for{" "}
            <span className="bg-gradient-to-r from-alpha-flame via-alpha-orange to-alpha-ember bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <p className="text-alpha-muted max-w-2xl mx-auto">
            Each product we build starts with a real problem and ends with a solution that delivers measurable value.
          </p>
        </motion.div>

        {/* Products */}
        <div className="space-y-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} {...product} index={index} />
          ))}
        </div>

        <SectionDivider />

        {/* Coming soon */}
        <ComingSoonCard />
      </div>
    </section>
  );
}
