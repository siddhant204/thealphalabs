"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProductFeature {
  title: string;
  description: string;
}

interface ProductMetric {
  label: string;
  value: string;
}

interface ProductCardProps {
  id: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  features: ProductFeature[];
  metrics: ProductMetric[];
  index: number;
}

function BrowserMockup({ name }: { name: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      className="relative w-full aspect-[16/10] rounded-lg overflow-hidden"
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative w-full h-full rounded-lg overflow-hidden"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Browser chrome */}
        <div className="relative w-full h-full bg-alpha-charcoal rounded-lg border border-alpha-graphite/50 overflow-hidden shadow-2xl">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-alpha-graphite/30 border-b border-alpha-graphite/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-alpha-graphite/60" />
              <div className="w-3 h-3 rounded-full bg-alpha-graphite/60" />
              <div className="w-3 h-3 rounded-full bg-alpha-graphite/60" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1 bg-alpha-black/50 rounded-md text-xs text-alpha-muted font-mono">
                {name.toLowerCase().replace(/\s/g, "")}.thealphalabs.io
              </div>
            </div>
          </div>

          {/* Stylized dashboard content */}
          <div className="p-6 bg-alpha-black/60">
            {/* Header mockup */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-8 h-8 rounded-md bg-gradient-to-br from-alpha-orange to-alpha-flame"
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div>
                  <div className="h-3 w-24 bg-alpha-ink/20 rounded" />
                  <div className="h-2 w-16 bg-alpha-muted/10 rounded mt-1" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-8 w-8 bg-alpha-graphite/40 rounded" />
                <div className="h-8 w-8 bg-alpha-graphite/40 rounded" />
              </div>
            </div>

            {/* Stats cards mockup */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { color: "from-alpha-orange/20 to-alpha-flame/10", glow: true },
                { color: "from-alpha-graphite/30 to-alpha-charcoal/20", glow: false },
                { color: "from-alpha-graphite/30 to-alpha-charcoal/20", glow: false },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className={`p-4 rounded-lg bg-gradient-to-br ${stat.color} border border-alpha-graphite/30`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.4, ease: easeOutExpo }}
                  style={stat.glow ? { boxShadow: "0 0 20px oklch(0.75 0.18 45 / 0.15)" } : {}}
                >
                  <div className="h-2 w-12 bg-alpha-muted/20 rounded mb-2" />
                  <div className="h-4 w-16 bg-alpha-ink/30 rounded" />
                </motion.div>
              ))}
            </div>

            {/* Table mockup */}
            <div className="space-y-2">
              {[0, 1, 2].map((row) => (
                <motion.div
                  key={row}
                  className="flex items-center gap-4 p-3 bg-alpha-graphite/20 rounded-md"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + row * 0.1, duration: 0.4, ease: easeOutExpo }}
                >
                  <div className="w-6 h-6 rounded bg-alpha-graphite/40" />
                  <div className="flex-1 h-2 bg-alpha-muted/15 rounded" />
                  <div className="w-16 h-2 bg-alpha-muted/15 rounded" />
                  <div className="w-12 h-2 bg-alpha-orange/30 rounded" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: "linear-gradient(135deg, oklch(0.75 0.18 45 / 0.1) 0%, transparent 50%, oklch(0.65 0.20 35 / 0.1) 100%)",
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

export function ProductCard({
  id,
  name,
  tagline,
  description,
  url,
  features,
  metrics,
  index,
}: ProductCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
      className="relative"
    >
      <motion.div
        className="relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-center p-8 lg:p-12 rounded-2xl bg-alpha-charcoal/20 border border-alpha-graphite/30 backdrop-blur-sm"
        whileHover={{ borderColor: "oklch(0.75 0.18 45 / 0.3)" }}
        transition={{ duration: 0.3 }}
        style={{
          boxShadow: "0 4px 60px -12px oklch(0 0 0 / 0.5)",
        }}
      >
        {/* Subtle glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            background: "radial-gradient(ellipse at center, oklch(0.75 0.18 45 / 0.03) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div className={`relative z-10 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          {/* Product badge */}
          <motion.div
            className="inline-flex items-center gap-2 mb-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.2 }}
          >
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-alpha-orange/10 text-alpha-orange rounded-full border border-alpha-orange/20">
              Product
            </span>
          </motion.div>

          {/* Name */}
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-alpha-ink mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.25 }}
          >
            {name}
          </motion.h2>

          {/* Tagline */}
          <motion.p
            className="text-lg text-alpha-orange font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.3 }}
          >
            {tagline}
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-alpha-muted leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.35 }}
          >
            {description}
          </motion.p>

          {/* Features */}
          <motion.div
            className="space-y-4 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="flex gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.45 + i * 0.1 }}
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-alpha-orange/10 flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-alpha-orange" />
                </div>
                <div>
                  <h3 className="font-semibold text-alpha-ink text-sm">{feature.title}</h3>
                  <p className="text-alpha-muted text-sm">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Metrics */}
          <motion.div
            className="flex gap-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.6 }}
          >
            {metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-2xl font-bold text-alpha-ink">{metric.value}</div>
                <div className="text-xs text-alpha-muted uppercase tracking-wider">{metric.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.7 }}
          >
            <Link
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-alpha-orange text-alpha-black font-semibold rounded-lg transition-all duration-300 hover:bg-alpha-flame hover:shadow-lg hover:shadow-alpha-orange/20"
            >
              <span>View Product</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        {/* Mockup */}
        <motion.div
          className={`relative z-10 ${isEven ? "lg:order-2" : "lg:order-1"}`}
          initial={{ opacity: 0, scale: 0.95, x: isEven ? 40 : -40 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.3 }}
        >
          <BrowserMockup name={name} />
        </motion.div>
      </motion.div>
    </motion.article>
  );
}
