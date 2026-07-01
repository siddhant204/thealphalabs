"use client";

import { motion } from "framer-motion";

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-alpha-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-fade opacity-30" />
      <motion.div
        className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-alpha-ember/10 rounded-full blur-[128px]"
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-alpha-ink mb-6">
              We Build Tech That{" "}
              <span className="text-alpha-orange">Matters</span>
            </h1>
            <p className="text-lg sm:text-xl text-alpha-muted leading-relaxed mb-8">
              The Alpha Labs was founded on a simple belief: technology should
              empower businesses, not complicate them. We combine deep technical
              expertise with genuine care for our clients&apos; success.
            </p>
            <p className="text-alpha-muted leading-relaxed">
              Every line of code we write, every system we design, every
              automation we deploy — it all serves one purpose: helping ambitious
              companies achieve more with less friction.
            </p>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square relative">
              {/* Abstract Pattern */}
              <div className="absolute inset-0 bg-alpha-charcoal rounded-sm border border-alpha-graphite overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-50" />
                
                {/* Alpha Symbol */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    width="200"
                    height="200"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-10"
                  >
                    <path
                      d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z M45 52 L50 35 L55 52 L45 52 Z"
                      fill="url(#aboutGradient)"
                    />
                    <path
                      d="M25 72 L75 72"
                      stroke="url(#aboutGradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient
                        id="aboutGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="oklch(0.85 0.15 55)" />
                        <stop offset="100%" stopColor="oklch(0.65 0.20 35)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Floating Elements */}
                <motion.div
                  className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-alpha-orange"
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute bottom-1/3 right-1/4 w-3 h-3 rounded-full bg-alpha-flame"
                  animate={{
                    y: [0, 15, 0],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
