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

function FleetManagerMockup() {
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
      className="relative w-full aspect-[16/10] rounded-xl overflow-hidden"
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative w-full h-full rounded-xl overflow-hidden"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Fleet Manager Hero - Dark Navy Theme */}
        <div 
          className="relative w-full h-full rounded-xl overflow-hidden"
          style={{ 
            background: "linear-gradient(135deg, #0a1628 0%, #0d1f3c 50%, #0a1628 100%)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.05)"
          }}
        >
          {/* Subtle grid overlay */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: "40px 40px"
            }}
          />

          {/* Header bar */}
          <div className="flex items-center justify-between px-4 py-3">
            <motion.span 
              className="text-[10px] font-bold tracking-[0.2em] text-white/80"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5, ease: easeOutExpo }}
            >
              FLEET MANAGER
            </motion.span>
            <div className="flex items-center gap-2">
              <span className="text-[8px] text-white/50">Sign in</span>
              <motion.span 
                className="px-2 py-1 text-[8px] rounded text-white font-medium"
                style={{ background: "#3b82f6" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                Sign up
              </motion.span>
            </div>
          </div>

          {/* Main content area */}
          <div className="flex px-4 pt-2 pb-4 gap-4">
            {/* Left side - Hero text */}
            <div className="flex-1 flex flex-col justify-center">
              <motion.span 
                className="text-[7px] font-semibold tracking-[0.15em] mb-2"
                style={{ color: "#60a5fa" }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5, ease: easeOutExpo }}
              >
                TRANSPORT OPERATIONS
              </motion.span>
              
              <motion.div 
                className="space-y-0.5 mb-3"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6, ease: easeOutExpo }}
              >
                <div className="text-[15px] sm:text-[18px] font-black text-white leading-tight tracking-tight">
                  EVERY RUPEE.
                </div>
                <div className="text-[15px] sm:text-[18px] font-black text-white leading-tight tracking-tight">
                  EVERY ROUTE.
                </div>
                <div 
                  className="text-[15px] sm:text-[18px] font-black leading-tight tracking-tight"
                  style={{ color: "#3b82f6" }}
                >
                  EVERY DAY.
                </div>
              </motion.div>

              <motion.p 
                className="text-[7px] text-white/50 mb-3 max-w-[180px] leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                Fleet management software for Indian transport agencies.
              </motion.p>

              <motion.div 
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5, ease: easeOutExpo }}
              >
                <span 
                  className="px-3 py-1.5 text-[8px] font-semibold rounded-md text-white flex items-center gap-1"
                  style={{ background: "#3b82f6" }}
                >
                  Start for free
                  <svg className="w-2 h-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <span className="px-3 py-1.5 text-[8px] text-white/70 border border-white/20 rounded-md">
                  Sign in
                </span>
              </motion.div>
            </div>

            {/* Right side - Dashboard Card */}
            <motion.div 
              className="w-[45%] flex-shrink-0"
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.7, ease: easeOutExpo }}
            >
              <div 
                className="rounded-lg p-3 h-full"
                style={{ 
                  background: "linear-gradient(145deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.4)"
                }}
              >
                {/* Card header */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[6px] text-white/50 tracking-wide">TOTAL NET PROFIT · JUN 2026</span>
                  <motion.svg 
                    className="w-3 h-3" 
                    style={{ color: "#22c55e" }}
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </motion.svg>
                </div>

                {/* Main profit number */}
                <motion.div 
                  className="text-[20px] font-bold mb-2"
                  style={{ color: "#22c55e" }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: easeOutExpo }}
                >
                  ₹2,47,850
                </motion.div>

                {/* Owned Fleet & Vendor Margin */}
                <div className="flex gap-3 mb-2">
                  <div>
                    <div className="text-[5px] text-white/40 mb-0.5">Owned Fleet</div>
                    <div className="text-[10px] font-semibold" style={{ color: "#22c55e" }}>₹1,85,000</div>
                  </div>
                  <div>
                    <div className="text-[5px] text-white/40 mb-0.5">Vendor Margin</div>
                    <div className="text-[10px] font-semibold" style={{ color: "#22c55e" }}>₹62,850</div>
                  </div>
                </div>

                {/* Dues cards */}
                <div className="flex gap-2 mb-2">
                  <motion.div 
                    className="flex-1 p-1.5 rounded"
                    style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)" }}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                  >
                    <div className="text-[5px] text-white/40 mb-0.5">DRIVER DUES</div>
                    <div className="text-[9px] font-bold" style={{ color: "#ef4444" }}>₹38,000</div>
                    <div className="text-[5px] text-white/30">3 drivers</div>
                  </motion.div>
                  <motion.div 
                    className="flex-1 p-1.5 rounded"
                    style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)" }}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.4 }}
                  >
                    <div className="text-[5px] text-white/40 mb-0.5">VENDOR DUES</div>
                    <div className="text-[9px] font-bold" style={{ color: "#ef4444" }}>₹12,400</div>
                    <div className="text-[5px] text-white/30">2 vendors</div>
                  </motion.div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-1.5">
                  <motion.button 
                    className="flex-1 py-1 text-[6px] font-medium rounded text-white"
                    style={{ background: "#14b8a6" }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    Log Trip
                  </motion.button>
                  <motion.button 
                    className="flex-1 py-1 text-[6px] font-medium rounded text-white/80"
                    style={{ background: "rgba(255,255,255,0.1)" }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    Advance
                  </motion.button>
                  <motion.button 
                    className="flex-1 py-1 text-[6px] font-medium rounded text-white"
                    style={{ background: "#f97316" }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    Service
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Ambient glow effects */}
          <div 
            className="absolute top-1/4 -left-20 w-40 h-40 rounded-full blur-[60px] pointer-events-none"
            style={{ background: "rgba(59, 130, 246, 0.15)" }}
          />
          <div 
            className="absolute bottom-0 right-1/4 w-32 h-32 rounded-full blur-[50px] pointer-events-none"
            style={{ background: "rgba(59, 130, 246, 0.1)" }}
          />
        </div>

        {/* Outer glow on hover */}
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, transparent 50%, rgba(59, 130, 246, 0.1) 100%)",
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

function BrowserMockup({ name }: { name: string }) {
  if (name === "Fleet Manager") {
    return <FleetManagerMockup />;
  }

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
        {/* Generic browser chrome for other products */}
        <div className="relative w-full h-full bg-alpha-charcoal rounded-lg border border-alpha-graphite/50 overflow-hidden shadow-2xl">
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

          <div className="p-6 bg-alpha-black/60">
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
