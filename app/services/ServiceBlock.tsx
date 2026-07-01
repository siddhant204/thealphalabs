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
    id: "development",
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "We build robust, scalable applications using modern frameworks and best practices. From initial concept to deployment, we handle every layer of your stack.",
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
  {
    id: "automation",
    icon: Workflow,
    title: "CRM & Automation",
    description:
      "Eliminate manual work and connect your tools. We design and implement automation workflows that save time, reduce errors, and let your team focus on what matters.",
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
    id: "ai",
    icon: Brain,
    title: "AI/ML Solutions",
    description:
      "Harness the power of artificial intelligence. We build custom models, integrate AI capabilities, and create intelligent systems that learn and improve.",
    features: [
      {
        icon: Bot,
        title: "Custom AI Models",
        description: "Tailored ML solutions for your specific use case",
      },
      {
        icon: LineChart,
        title: "Data Analytics",
        description: "Turn raw data into actionable business insights",
      },
      {
        icon: Zap,
        title: "AI Integration",
        description: "OpenAI, Claude, custom LLMs in your applications",
      },
      {
        icon: Workflow,
        title: "Intelligent Automation",
        description: "AI-powered workflows that adapt and optimize",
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
    id: "consulting",
    icon: Lightbulb,
    title: "Tech Consulting",
    description:
      "Need expert guidance? We help you make the right technology decisions — from architecture reviews to scaling strategies and team augmentation.",
    features: [
      {
        icon: Shield,
        title: "Architecture Review",
        description: "Audit your stack and identify improvements",
      },
      {
        icon: GitBranch,
        title: "Tech Strategy",
        description: "Roadmap planning and technology selection",
      },
      {
        icon: Users,
        title: "Team Augmentation",
        description: "Skilled developers to extend your team",
      },
      {
        icon: LineChart,
        title: "Scaling Guidance",
        description: "Prepare your infrastructure for growth",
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
