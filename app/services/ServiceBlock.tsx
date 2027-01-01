"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Workflow,
  Brain,
  Lightbulb,
  Server,
  Smartphone,
  Database,
  GitBranch,
  Zap,
  Settings,
  Bot,
  LineChart,
  Puzzle,
  Shield,
  Clock,
  Users,
} from "lucide-react";

const services = [
  {
    id: "consulting",
    icon: Lightbulb,
    title: "AI consulting",
    description:
      "Where does your team lose time? We trace a recent request from start to finish, estimate the cost of rework and recommend the smallest change worth testing.",
    features: [
      {
        icon: Shield,
        title: "Workflow review",
        description: "Map the systems and handoffs behind one recurring task",
      },
      {
        icon: GitBranch,
        title: "Cost comparison",
        description: "Compare a rule, an existing tool and an AI-assisted approach",
      },
      {
        icon: Users,
        title: "Decision ownership",
        description: "Agree on who reviews exceptions and approves changes",
      },
      {
        icon: LineChart,
        title: "Pilot design",
        description: "Choose a measurable result and define a test",
      },
    ],
    techStack: [
      "Architecture",
      "Cloud Strategy",
      "Security",
      "Performance",
      "Scalability",
      "Best Practices",
    ],
  },
  {
    id: "ai",
    icon: Brain,
    title: "AI implementation",
    description:
      "When instructions arrive in long email threads, AI can identify what changed and suggest a task update. In a paid 14-day pilot, we connect one source to one tracker and give one reviewer the final say.",
    features: [
      {
        icon: Bot,
        title: "Message interpretation",
        description: "Extract dates, names and requests from messy inputs",
      },
      {
        icon: LineChart,
        title: "Pilot measurement",
        description: "Compare handling time and corrections before and after",
      },
      {
        icon: Zap,
        title: "AI Integration",
        description: "OpenAI, Claude, custom LLMs in your applications",
      },
      {
        icon: Workflow,
        title: "Review controls",
        description: "Show the original message and flag uncertain matches",
      },
    ],
    techStack: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "OpenAI",
      "LangChain",
      "Pinecone",
      "Hugging Face",
      "AWS SageMaker",
    ],
  },
  {
    id: "automation",
    icon: Workflow,
    title: "CRM & Automation",
    description:
      "Stop copying the same updates into separate tools. We connect forms, inboxes and reporting systems to the right CRM records and give each request an owner.",
    features: [
      {
        icon: Zap,
        title: "Workflow Automation",
        description: "Zapier, n8n, custom integrations that work 24/7",
      },
      {
        icon: Settings,
        title: "CRM Setup",
        description: "HubSpot, Salesforce configuration and customization",
      },
      {
        icon: Puzzle,
        title: "System Integration",
        description: "Connect your existing tools into a unified ecosystem",
      },
      {
        icon: Clock,
        title: "Process Optimization",
        description: "Identify bottlenecks and streamline operations",
      },
    ],
    techStack: [
      "HubSpot",
      "Salesforce",
      "Zapier",
      "n8n",
      "Make",
      "Airtable",
      "Notion",
      "Slack",
    ],
  },
  {
    id: "development",
    icon: Code2,
    title: "Custom software development",
    description:
      "If your team runs on a spreadsheet that everyone edits, we can turn it into an application with role-based access, a record of changes and the integrations you need.",
    features: [
      {
        icon: Server,
        title: "Web Applications",
        description: "React, Next.js, Vue — responsive, performant web apps",
      },
      {
        icon: Smartphone,
        title: "Mobile Development",
        description: "React Native and native iOS/Android solutions",
      },
      {
        icon: Database,
        title: "Backend & APIs",
        description: "Node.js, Python, PostgreSQL — secure, scalable backends",
      },
      {
        icon: GitBranch,
        title: "DevOps & CI/CD",
        description: "Automated deployments, monitoring, and infrastructure",
      },
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "AWS",
      "Docker",
    ],
  },
];

export function ServiceBlock() {
  return (
    <section className="py-16 sm:py-24 bg-alpha-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`scroll-mt-24 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Service Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-sm bg-alpha-charcoal border border-alpha-graphite flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-alpha-orange" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-alpha-ink">
                    {service.title}
                  </h2>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg text-alpha-muted leading-relaxed mb-10 max-w-3xl">
                {service.description}
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {service.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="p-6 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50 hover:border-alpha-orange/30 transition-colors duration-300"
                  >
                    <div className="w-10 h-10 rounded-sm bg-alpha-graphite flex items-center justify-center mb-4">
                      <feature.icon className="w-5 h-5 text-alpha-orange" />
                    </div>
                    <h3 className="text-lg font-semibold text-alpha-ink mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-alpha-muted text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-sm font-medium text-alpha-muted mb-3">
                  Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-alpha-graphite text-alpha-ink rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Divider */}
              {index < services.length - 1 && (
                <div className="mt-24 border-t border-alpha-graphite/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
