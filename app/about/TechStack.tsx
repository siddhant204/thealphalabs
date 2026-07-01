"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Python", "FastAPI", "Express", "GraphQL"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "Supabase", "Prisma"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Terraform"],
  },
  {
    title: "AI & ML",
    items: ["OpenAI", "LangChain", "TensorFlow", "Pinecone", "Hugging Face"],
  },
  {
    title: "Tools & Integrations",
    items: ["HubSpot", "Salesforce", "Zapier", "n8n", "Stripe"],
  },
];

export function TechStack() {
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
            Our Tech Stack
          </h2>
          <p className="text-alpha-muted max-w-2xl mx-auto">
            We work with modern, battle-tested technologies that scale with your
            business.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-sm bg-alpha-charcoal border border-alpha-graphite/50"
            >
              <h3 className="text-lg font-semibold text-alpha-orange mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-sm bg-alpha-graphite text-alpha-ink rounded-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
