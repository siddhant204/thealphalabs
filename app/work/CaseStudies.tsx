"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Workflow, Brain } from "lucide-react";
import Link from "next/link";

const caseStudies = [
  {
    id: "saas-platform",
    title: "SaaS Analytics Platform",
    category: "Full-Stack Development",
    description:
      "Built a real-time analytics dashboard for a B2B SaaS company, processing millions of events daily with sub-second query response times.",
    tags: ["React", "Node.js", "PostgreSQL", "Redis", "AWS"],
    icon: Code2,
    metrics: [
      { label: "Events/day", value: "50M+" },
      { label: "Query time", value: "<100ms" },
      { label: "Uptime", value: "99.99%" },
    ],
  },
  {
    id: "crm-automation",
    title: "Sales Automation Suite",
    category: "CRM & Automation",
    description:
      "Designed and implemented a complete sales automation workflow, connecting HubSpot, Slack, and custom tools to reduce manual work by 80%.",
    tags: ["HubSpot", "Zapier", "n8n", "Slack API", "Custom Integrations"],
    icon: Workflow,
    metrics: [
      { label: "Time saved", value: "80%" },
      { label: "Lead response", value: "<5min" },
      { label: "Deals tracked", value: "10K+" },
    ],
  },
  {
    id: "ai-assistant",
    title: "AI Customer Support Agent",
    category: "AI/ML Solutions",
    description:
      "Deployed an AI-powered support agent that handles 60% of customer inquiries automatically, with seamless handoff to human agents for complex issues.",
    tags: ["OpenAI", "LangChain", "Python", "Vector DB", "React"],
    icon: Brain,
    metrics: [
      { label: "Auto-resolved", value: "60%" },
      { label: "Response time", value: "<30s" },
      { label: "CSAT score", value: "4.8/5" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function CaseStudies() {
  return (
    <section className="py-16 sm:py-24 bg-alpha-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              variants={itemVariants}
              className="group"
            >
              <div className="p-8 lg:p-10 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50 hover:border-alpha-orange/30 transition-all duration-300">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Main Content */}
                  <div className="lg:col-span-2">
                    {/* Category & Icon */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-sm bg-alpha-graphite flex items-center justify-center">
                        <study.icon className="w-6 h-6 text-alpha-orange" />
                      </div>
                      <span className="text-sm font-medium text-alpha-orange">
                        {study.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl lg:text-3xl font-bold text-alpha-ink mb-4 group-hover:text-alpha-orange transition-colors">
                      {study.title}
                    </h2>

                    {/* Description */}
                    <p className="text-alpha-muted leading-relaxed mb-6">
                      {study.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-sm bg-alpha-graphite text-alpha-ink rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-alpha-orange hover:text-alpha-flame transition-colors font-medium"
                    >
                      Discuss a similar project
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Metrics */}
                  <div className="lg:border-l lg:border-alpha-graphite/50 lg:pl-8">
                    <h3 className="text-sm font-medium text-alpha-muted mb-6">
                      Key Results
                    </h3>
                    <div className="space-y-6">
                      {study.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-3xl font-bold text-alpha-orange mb-1">
                            {metric.value}
                          </div>
                          <div className="text-sm text-alpha-muted">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* More Projects Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 rounded-sm bg-alpha-charcoal/50 border border-alpha-graphite/30"
        >
          <p className="text-alpha-muted mb-4">
            These are just a few examples. We&apos;ve worked with startups,
            enterprises, and everyone in between.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-alpha-orange hover:text-alpha-flame transition-colors font-medium"
          >
            Tell us about your project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
