"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-alpha-charcoal via-alpha-black to-alpha-charcoal" />
      
      {/* Orange Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-alpha-orange/10 rounded-full blur-[128px]"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-alpha-ink mb-6">
            Ready to Build Something{" "}
            <span className="text-alpha-orange">Extraordinary</span>?
          </h2>
          <p className="text-lg text-alpha-muted mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss your project. Whether you&apos;re starting from scratch or
            scaling an existing product, we&apos;re here to help.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Start a Conversation
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button href="/work" variant="ghost" size="lg">
              View Case Studies
            </Button>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 pt-8 border-t border-alpha-graphite/50"
        >
          <p className="text-alpha-muted text-sm mb-4">
            Trusted by innovative companies
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50">
            {["TechCorp", "StartupXYZ", "Enterprise Co", "ScaleUp Inc"].map(
              (company) => (
                <span
                  key={company}
                  className="text-alpha-ink text-lg font-semibold tracking-wide"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
