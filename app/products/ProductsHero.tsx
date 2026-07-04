"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FloatingParticle({ delay, x, y, size }: { delay: number; x: number; y: number; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: `radial-gradient(circle, oklch(0.75 0.18 45 / 0.6) 0%, transparent 70%)`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0.5, 1, 0],
        scale: [0, 1, 0.8, 1.2, 0],
        y: [0, -30, -20, -40, -60],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        repeatDelay: 2,
        ease: "easeOut",
      }}
    />
  );
}

function ProductGridLines() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="productGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.75 0.18 45 / 0)" />
          <stop offset="50%" stopColor="oklch(0.75 0.18 45 / 0.6)" />
          <stop offset="100%" stopColor="oklch(0.75 0.18 45 / 0)" />
        </linearGradient>
      </defs>
      
      {/* Product-themed geometric lines */}
      <motion.path
        d="M0 150 H500 L530 180 H800"
        stroke="url(#productGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.3, ease: easeOutExpo }}
      />
      <motion.path
        d="M1200 250 H700 L670 280 H400"
        stroke="url(#productGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: easeOutExpo }}
      />
      <motion.path
        d="M0 400 H350 L380 370 H600"
        stroke="url(#productGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.7, ease: easeOutExpo }}
      />
      
      {/* Product icon nodes */}
      {[
        { cx: 500, cy: 150, delay: 1.3 },
        { cx: 700, cy: 250, delay: 1.5 },
        { cx: 350, cy: 400, delay: 1.7 },
      ].map((node, i) => (
        <motion.g key={i}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="8"
            fill="none"
            stroke="oklch(0.75 0.18 45 / 0.4)"
            strokeWidth="1"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: node.delay, ease: easeOutExpo }}
          />
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r="3"
            fill="oklch(0.75 0.18 45)"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ duration: 0.4, delay: node.delay + 0.2, ease: easeOutExpo }}
          />
        </motion.g>
      ))}
    </svg>
  );
}

export function ProductsHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  const particles = [
    { x: 10, y: 25, size: 5, delay: 1.5 },
    { x: 90, y: 30, size: 4, delay: 2 },
    { x: 20, y: 60, size: 6, delay: 2.5 },
    { x: 80, y: 55, size: 5, delay: 3 },
    { x: 50, y: 20, size: 4, delay: 3.5 },
  ];

  const textReveal = {
    hidden: { 
      opacity: 0, 
      y: 30,
      filter: "blur(8px)",
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-alpha-black" />
      
      {/* Animated grid */}
      <motion.div 
        className="absolute inset-0 bg-grid-fade"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.5, ease: easeOutExpo }}
      />
      
      {/* Geometric lines */}
      <ProductGridLines />
      
      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}
      
      {/* Ambient glow orbs */}
      <motion.div
        className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.18 45 / 0.12) 0%, transparent 70%)",
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{
          scale: [0.8, 1, 0.9],
          opacity: [0, 0.3, 0.25],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-[350px] h-[350px] rounded-full"
        style={{
          background: "radial-gradient(circle, oklch(0.65 0.20 35 / 0.1) 0%, transparent 70%)",
        }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{
          scale: [1.1, 0.9, 1],
          opacity: [0, 0.25, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-16"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-alpha-charcoal/50 border border-alpha-graphite/50 backdrop-blur-sm">
            <motion.span
              className="w-2 h-2 rounded-full bg-alpha-orange"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{ boxShadow: "0 0 8px oklch(0.75 0.18 45 / 0.6)" }}
            />
            <span className="text-sm font-medium text-alpha-muted">Built by The Alpha Labs</span>
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
            style={{ lineHeight: 1.1 }}
          >
            <motion.span
              className="inline-block text-alpha-ink"
              variants={textReveal}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.4 }}
            >
              Products We&apos;ve{" "}
            </motion.span>
            <motion.span
              className="inline-block relative"
              variants={textReveal}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.55 }}
            >
              <span className="relative z-10">
                <span className="bg-gradient-to-r from-alpha-flame via-alpha-orange to-alpha-ember bg-clip-text text-transparent">
                  Built
                </span>
              </span>
              {/* Animated underline */}
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-1 rounded-full"
                style={{
                  background: "linear-gradient(90deg, oklch(0.65 0.20 35), oklch(0.75 0.18 45), oklch(0.85 0.15 55))",
                  boxShadow: "0 0 12px oklch(0.75 0.18 45 / 0.5)",
                }}
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: easeOutExpo, delay: 1 }}
              />
            </motion.span>
          </motion.h1>
        </div>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl text-alpha-muted max-w-2xl mx-auto leading-relaxed"
          variants={textReveal}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.7 }}
        >
          Tools that solve real problems for real businesses. Each product is crafted
          with precision, built for scale, and designed to deliver measurable results.
        </motion.p>
      </motion.div>

      {/* Bottom fade gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-alpha-black to-transparent pointer-events-none" />
    </section>
  );
}
