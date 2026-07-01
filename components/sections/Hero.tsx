"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useAnimation } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

function AnimatedAlpha() {
  return (
    <motion.svg
      width="120"
      height="120"
      viewBox="0 0 100 100"
      fill="none"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.03 }}
      transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.2 }}
    >
      <defs>
        <linearGradient id="heroAlphaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.85 0.15 55)" />
          <stop offset="100%" stopColor="oklch(0.65 0.20 35)" />
        </linearGradient>
      </defs>
      <motion.path
        d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z"
        stroke="url(#heroAlphaGrad)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: easeOutExpo, delay: 0.5 }}
      />
      <motion.path
        d="M45 52 L50 35 L55 52 L45 52 Z"
        stroke="url(#heroAlphaGrad)"
        strokeWidth="1.5"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: easeOutExpo, delay: 1.5 }}
      />
      <motion.path
        d="M25 72 L75 72"
        stroke="url(#heroAlphaGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: easeOutExpo, delay: 2 }}
      />
    </motion.svg>
  );
}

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

function CircuitLines() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.75 0.18 45 / 0)" />
          <stop offset="50%" stopColor="oklch(0.75 0.18 45 / 0.5)" />
          <stop offset="100%" stopColor="oklch(0.75 0.18 45 / 0)" />
        </linearGradient>
      </defs>
      
      {/* Horizontal lines */}
      <motion.path
        d="M0 200 H400 L420 220 H600"
        stroke="url(#circuitGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: easeOutExpo }}
      />
      <motion.path
        d="M1200 300 H800 L780 320 H500"
        stroke="url(#circuitGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.7, ease: easeOutExpo }}
      />
      <motion.path
        d="M0 500 H300 L340 460 H550"
        stroke="url(#circuitGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.9, ease: easeOutExpo }}
      />
      <motion.path
        d="M1200 600 H900 L860 560 H700"
        stroke="url(#circuitGrad)"
        strokeWidth="1"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 1.1, ease: easeOutExpo }}
      />
      
      {/* Connection nodes */}
      {[
        { cx: 400, cy: 200, delay: 1.5 },
        { cx: 800, cy: 300, delay: 1.7 },
        { cx: 300, cy: 500, delay: 1.9 },
        { cx: 900, cy: 600, delay: 2.1 },
        { cx: 600, cy: 400, delay: 2.3 },
      ].map((node, i) => (
        <motion.circle
          key={i}
          cx={node.cx}
          cy={node.cy}
          r="4"
          fill="oklch(0.75 0.18 45)"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 0.4, delay: node.delay, ease: easeOutExpo }}
        />
      ))}
    </svg>
  );
}

function KatanaSlash() {
  return (
    <motion.div
      className="absolute top-1/2 left-0 right-0 h-[2px] pointer-events-none"
      style={{
        background: "linear-gradient(90deg, transparent 0%, oklch(0.75 0.18 45 / 0.8) 30%, oklch(0.85 0.15 55) 50%, oklch(0.75 0.18 45 / 0.8) 70%, transparent 100%)",
        boxShadow: "0 0 20px oklch(0.75 0.18 45 / 0.5), 0 0 40px oklch(0.75 0.18 45 / 0.3)",
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 1.2,
        delay: 0.3,
        times: [0, 0.3, 0.7, 1],
        ease: easeOutExpo,
      }}
    />
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const controls = useAnimation();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);
  const blur = useTransform(scrollYProgress, [0, 0.6], [0, 10]);

  useEffect(() => {
    setHasLoaded(true);
    controls.start("visible");
  }, [controls]);

  const particles = [
    { x: 15, y: 30, size: 6, delay: 2 },
    { x: 85, y: 25, size: 4, delay: 2.5 },
    { x: 25, y: 70, size: 5, delay: 3 },
    { x: 75, y: 65, size: 7, delay: 3.5 },
    { x: 50, y: 20, size: 4, delay: 4 },
    { x: 10, y: 50, size: 5, delay: 4.5 },
    { x: 90, y: 45, size: 6, delay: 5 },
  ];

  const textReveal = {
    hidden: { 
      opacity: 0, 
      y: 40,
      filter: "blur(10px)",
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Deep background layer */}
      <div className="absolute inset-0 bg-alpha-black" />
      
      {/* Animated grid with glow */}
      <motion.div 
        className="absolute inset-0 bg-grid-fade"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 2, ease: easeOutExpo }}
      />
      
      {/* Circuit lines */}
      <CircuitLines />
      
      {/* Large alpha watermark */}
      <AnimatedAlpha />
      
      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}
      
      {/* Ambient gradient orbs */}
      <motion.div
        className="absolute top-1/4 -left-48 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, oklch(0.75 0.18 45 / 0.15) 0%, transparent 70%)",
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{
          scale: [0.8, 1.1, 0.9, 1],
          opacity: [0, 0.4, 0.3, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, oklch(0.65 0.20 35 / 0.12) 0%, transparent 70%)",
        }}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{
          scale: [1.2, 1, 1.1, 0.9],
          opacity: [0, 0.3, 0.4, 0.35],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Katana slash effect on load */}
      <KatanaSlash />

      {/* Content */}
      <motion.div
        style={{ 
          y, 
          opacity,
          scale,
          filter: blur.get() > 0 ? `blur(${blur.get()}px)` : undefined,
        }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24"
      >
        {/* Animated logo mark */}
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.1 }}
          className="mb-8"
        >
          <motion.svg
            width="80"
            height="80"
            viewBox="0 0 100 100"
            fill="none"
            className="mx-auto"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <defs>
              <linearGradient id="heroLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="oklch(0.85 0.15 55)" />
                <stop offset="50%" stopColor="oklch(0.75 0.18 45)" />
                <stop offset="100%" stopColor="oklch(0.65 0.20 35)" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <motion.path
              d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z M45 52 L50 35 L55 52 L45 52 Z"
              fill="url(#heroLogoGrad)"
              filter="url(#glow)"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 1 }}
              transition={{ duration: 1.5, ease: easeOutExpo, delay: 0.3 }}
            />
            <motion.path
              d="M25 72 L75 72"
              stroke="url(#heroLogoGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.2 }}
            />
          </motion.svg>
        </motion.div>

        {/* Main headline with staggered blur reveal */}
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
              We Build{" "}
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
                  Exceptional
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
                transition={{ duration: 0.8, ease: easeOutExpo, delay: 1.2 }}
              />
            </motion.span>
            <br />
            <motion.span
              className="inline-block text-alpha-ink"
              variants={textReveal}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.7 }}
            >
              Software
            </motion.span>
          </motion.h1>
        </div>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl text-alpha-muted max-w-2xl mx-auto mb-10 leading-relaxed"
          variants={textReveal}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.9 }}
        >
          Full-stack development, CRM automation, and AI solutions for ambitious
          businesses. We turn complex challenges into elegant, scalable systems.
        </motion.p>

        {/* CTAs with stagger */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.1 }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button href="/contact" variant="primary" size="lg" className="group">
              <span>Start a Project</span>
              <motion.span
                className="inline-block"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button href="/work" variant="outline" size="lg">
              See Our Work
            </Button>
          </motion.div>
        </motion.div>

      </motion.div>

      {/* Scroll indicator - positioned relative to section, not content */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOutExpo, delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-alpha-graphite/60 flex justify-center pt-2 backdrop-blur-sm"
          animate={{ borderColor: ["oklch(0.22 0.02 60 / 0.6)", "oklch(0.75 0.18 45 / 0.4)", "oklch(0.22 0.02 60 / 0.6)"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-alpha-orange"
            animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ boxShadow: "0 0 8px oklch(0.75 0.18 45 / 0.6)" }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom fade gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-alpha-black to-transparent pointer-events-none" />
    </section>
  );
}
