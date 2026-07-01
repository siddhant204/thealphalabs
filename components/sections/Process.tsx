"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description:
      "We dive deep into your business, goals, and challenges to understand exactly what you need.",
  },
  {
    icon: PenTool,
    title: "Architecture",
    description:
      "We design the technical blueprint — choosing the right tools, patterns, and infrastructure.",
  },
  {
    icon: Code,
    title: "Build",
    description:
      "Our team develops your solution with clean code, thorough testing, and regular updates.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description:
      "We deploy with care — monitoring, optimizing, and ensuring everything runs smoothly.",
  },
  {
    icon: HeartHandshake,
    title: "Support",
    description:
      "We don't disappear after launch. Ongoing maintenance, updates, and improvements.",
  },
];

export function Process() {
  return (
    <section className="py-24 sm:py-32 bg-alpha-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-alpha-ink mb-4">
            Our Process
          </h2>
          <p className="text-alpha-muted max-w-2xl mx-auto">
            A proven methodology that ensures every project is delivered on time,
            on budget, and exceeds expectations.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-alpha-graphite to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-2 text-6xl font-bold text-alpha-charcoal opacity-50">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="relative bg-alpha-charcoal rounded-sm p-6 border border-alpha-graphite/50 hover:border-alpha-orange/30 transition-colors duration-300 h-full">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-sm bg-alpha-graphite flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6 text-alpha-orange" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-alpha-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-alpha-muted text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Mobile/Tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-alpha-graphite" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
