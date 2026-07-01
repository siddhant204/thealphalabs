"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-alpha-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-fade opacity-30" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-alpha-orange/10 rounded-full blur-[128px]"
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

      <div className="relative text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-8xl sm:text-9xl font-bold text-alpha-orange mb-4">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-alpha-ink mb-4">
            Page Not Found
          </h2>
          <p className="text-alpha-muted mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Button href="/" variant="primary" size="lg">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
