"use client";

import { motion } from "framer-motion";
import { Code2, Workflow, Brain, Lightbulb, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Web applications, APIs, and mobile apps built with modern frameworks. Scalable, secure, and performant.",
    href: "/services#development",
  },
  {
    icon: Workflow,
    title: "CRM & Automation",
    description:
      "HubSpot, Salesforce, Zapier, n8n — we connect your tools and automate repetitive workflows.",
    href: "/services#automation",
  },
  {
    icon: Brain,
    title: "AI/ML Solutions",
    description:
      "Custom models, data pipelines, and intelligent automation. Transform your data into competitive advantage.",
    href: "/services#ai",
  },
  {
    icon: Lightbulb,
    title: "Tech Consulting",
    description:
      "Architecture review, tech stack decisions, and scaling strategy. Expert guidance when you need it.",
    href: "/services#consulting",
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

export function ServicesPreview() {
  return (
    <section className="py-24 sm:py-32 bg-alpha-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-alpha-ink mb-4">
            What We Do
          </h2>
          <p className="text-alpha-muted max-w-2xl mx-auto">
            From concept to deployment, we handle the full spectrum of technology challenges.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group"
            >
              <Link href={service.href}>
                <div className="relative p-8 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50 hover:border-alpha-orange/50 transition-all duration-300 hover:shadow-lg hover:shadow-alpha-orange/5 h-full">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-alpha-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-sm bg-alpha-graphite flex items-center justify-center mb-6 group-hover:bg-alpha-orange/20 transition-colors duration-300">
                      <service.icon className="w-6 h-6 text-alpha-orange" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-alpha-ink mb-3 group-hover:text-alpha-orange transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-alpha-muted leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Link */}
                    <div className="flex items-center gap-2 text-alpha-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-sm font-medium">Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-alpha-orange hover:text-alpha-flame transition-colors font-medium"
          >
            View all services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
