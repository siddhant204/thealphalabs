"use client";

import { motion } from "framer-motion";
import { Target, Zap, Shield, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision",
    description:
      "Every detail matters. We approach each project with meticulous attention, ensuring nothing is left to chance.",
  },
  {
    icon: Zap,
    title: "Velocity",
    description:
      "Speed without sacrifice. We deliver quickly while maintaining the highest standards of quality.",
  },
  {
    icon: Shield,
    title: "Reliability",
    description:
      "We build systems that work — and keep working. Uptime, security, and stability are non-negotiable.",
  },
  {
    icon: Users,
    title: "Partnership",
    description:
      "We're not just vendors; we're partners in your success. Your wins are our wins.",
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
            Our Values
          </h2>
          <p className="text-alpha-muted max-w-2xl mx-auto">
            The principles that guide everything we do — from how we write code
            to how we work with clients.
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
