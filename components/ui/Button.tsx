"use client";

import { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "size"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-alpha-ember via-alpha-orange to-alpha-flame text-alpha-black font-semibold shadow-lg hover:shadow-alpha-orange/25 hover:shadow-xl",
  secondary:
    "bg-alpha-charcoal text-alpha-ink border border-alpha-graphite hover:bg-alpha-graphite hover:border-alpha-muted",
  ghost:
    "bg-transparent text-alpha-ink hover:bg-alpha-charcoal hover:text-alpha-orange",
  outline:
    "bg-transparent border-2 border-alpha-orange text-alpha-orange hover:bg-alpha-orange hover:text-alpha-black",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", href, external, className, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-alpha-orange focus-visible:ring-offset-2 focus-visible:ring-offset-alpha-black disabled:opacity-50 disabled:pointer-events-none";

    const combinedClassName = cn(baseStyles, variants[variant], sizeStyles[size], className);

    if (href) {
      if (external) {
        return (
          <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedClassName}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {children}
          </motion.a>
        );
      }

      return (
        <Link href={href} className={combinedClassName}>
          <motion.span
            className="inline-flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {children}
          </motion.span>
        </Link>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={combinedClassName}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
