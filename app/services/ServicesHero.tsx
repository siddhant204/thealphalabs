"use client";

import { motion } from "framer-motion";

export function ServicesHero() {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-alpha-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-fade opacity-30" />
      <motion.div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-alpha-orange/10 rounded-full blur-[128px]"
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
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-alpha-ink mb-6">
            Services Built for{" "}
            <span className="text-alpha-orange">Growth</span>
          </h1>
          <p className="text-lg sm:text-xl text-alpha-muted leading-relaxed">
            From custom software development to AI-powered automation, we deliver
            end-to-end technology solutions that transform how businesses operate.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
