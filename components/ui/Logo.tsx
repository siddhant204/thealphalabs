"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  animated?: boolean;
}

const sizes = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 56, text: "text-2xl" },
};

export function Logo({ size = "md", showText = true, animated = false }: LogoProps) {
  const { icon, text } = sizes[size];

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut" as const },
    },
  };

  return (
    <Link href="/" className="flex items-center gap-3 group">
      <motion.svg
        width={icon}
        height={icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={animated ? "hidden" : "visible"}
        animate="visible"
      >
        <defs>
          <linearGradient id="alphaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.85 0.15 55)" />
            <stop offset="50%" stopColor="oklch(0.75 0.18 45)" />
            <stop offset="100%" stopColor="oklch(0.65 0.20 35)" />
          </linearGradient>
        </defs>
        
        {/* Alpha symbol - sharp geometric version */}
        <motion.path
          d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z M45 52 L50 35 L55 52 L45 52 Z"
          fill="url(#alphaGradient)"
          variants={animated ? pathVariants : undefined}
          className="transition-all duration-300 group-hover:drop-shadow-[0_0_8px_oklch(0.75_0.18_45)]"
        />
        
        {/* Crossbar accent */}
        <motion.path
          d="M25 72 L75 72"
          stroke="url(#alphaGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          variants={animated ? pathVariants : undefined}
        />
      </motion.svg>

      {showText && (
        <div className={`font-semibold ${text} tracking-tight`}>
          <span className="text-alpha-ink">The Alpha</span>
          <span className="text-alpha-orange"> Labs</span>
        </div>
      )}
    </Link>
  );
}

export function LogoIcon({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="alphaGradientIcon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.85 0.15 55)" />
          <stop offset="50%" stopColor="oklch(0.75 0.18 45)" />
          <stop offset="100%" stopColor="oklch(0.65 0.20 35)" />
        </linearGradient>
      </defs>
      <path
        d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z M45 52 L50 35 L55 52 L45 52 Z"
        fill="url(#alphaGradientIcon)"
      />
      <path
        d="M25 72 L75 72"
        stroke="url(#alphaGradientIcon)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
