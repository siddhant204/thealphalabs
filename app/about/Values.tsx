"use client";

import { motion } from "framer-motion";
import { Target, Zap, Shield, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Trace the problem",
    description:
      "Follow one request across the tools and people involved. Look for the point where the same work happens twice.",
  },
  {
    icon: Zap,
    title: "Start small",
    description:
      "Test one change with the people doing the work before extending it to another team.",
  },
  {
    icon: Shield,
    title: "Keep people in control",
    description:
      "When AI suggests an update, show the source so a reviewer can check and correct it.",
  },
  {
    icon: Users,
    title: "Count the rework",
    description:
      "Measure review time and corrections too. A faster first draft can still create a longer day.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Values() {
  return (
    <section className="py-24 sm:py-32 bg-alpha-charcoal relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-alpha-ink mb-4">
            How we make decisions
          </h2>
          <p className="text-alpha-muted max-w-2xl mx-auto">
            A missed deadline tells us more than a process chart. We start by asking what happened the last time a handoff went wrong.
          </p>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-sm bg-alpha-graphite flex items-center justify-center mb-6">
                <value.icon className="w-8 h-8 text-alpha-orange" />
              </div>
              <h3 className="text-xl font-semibold text-alpha-ink mb-3">
                {value.title}
              </h3>
              <p className="text-alpha-muted leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
