"use client";

import { motion } from "framer-motion";

export function WorkHero() {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-alpha-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-fade opacity-30" />
      <motion.div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-alpha-orange/10 rounded-full blur-[128px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-alpha-ink mb-6">
            Our <span className="text-alpha-orange">Work</span>
          </h1>
          <p className="text-lg sm:text-xl text-alpha-muted leading-relaxed">
            A selection of projects we&apos;ve built for clients across industries.
            Each one represents a unique challenge solved with precision and care.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
