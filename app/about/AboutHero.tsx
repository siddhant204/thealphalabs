"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
}

function InteractiveAlphaLogo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdRef = useRef(0);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  
  const springConfig = { stiffness: 150, damping: 20 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [0, 1], [15, -15]);
  const rotateY = useTransform(smoothMouseX, [0, 1], [-15, 15]);
  
  const glowX = useTransform(smoothMouseX, [0, 1], [-50, 50]);
  const glowY = useTransform(smoothMouseY, [0, 1], [-50, 50]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    mouseX.set(x);
    mouseY.set(y);

    if (isHovered && Math.random() > 0.7) {
      const newParticle: Particle = {
        id: particleIdRef.current++,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        size: Math.random() * 6 + 2,
        opacity: Math.random() * 0.5 + 0.5,
        delay: 0,
      };
      setParticles(prev => [...prev.slice(-15), newParticle]);
    }
  }, [isHovered, mouseX, mouseY]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  useEffect(() => {
    if (particles.length > 0) {
      const timer = setTimeout(() => {
        setParticles(prev => prev.slice(1));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [particles]);

  const orbitElements = [
    { size: 8, radius: 140, duration: 12, delay: 0, color: "oklch(0.75 0.18 45)" },
    { size: 6, radius: 160, duration: 15, delay: 2, color: "oklch(0.85 0.15 55)" },
    { size: 10, radius: 180, duration: 18, delay: 4, color: "oklch(0.65 0.20 35)" },
    { size: 5, radius: 120, duration: 10, delay: 1, color: "oklch(0.75 0.18 45 / 0.7)" },
    { size: 7, radius: 200, duration: 20, delay: 3, color: "oklch(0.85 0.15 55 / 0.6)" },
  ];

  return (
    <div 
      ref={containerRef}
      className="aspect-square relative"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Deep background */}
      <div className="absolute inset-0 bg-alpha-charcoal/50 rounded-2xl border border-alpha-graphite/30 overflow-hidden backdrop-blur-sm">
        {/* Animated grid background */}
        <motion.div 
          className="absolute inset-0 bg-grid opacity-30"
          animate={isHovered ? { opacity: 0.5 } : { opacity: 0.3 }}
          transition={{ duration: 0.4 }}
        />
        
        {/* Radial glow following cursor */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
          style={{
            x: glowX,
            y: glowY,
            left: "50%",
            top: "50%",
            marginLeft: -150,
            marginTop: -150,
            background: "radial-gradient(circle, oklch(0.75 0.18 45 / 0.25) 0%, transparent 70%)",
          }}
          animate={isHovered ? { scale: 1.2, opacity: 1 } : { scale: 0.8, opacity: 0.3 }}
          transition={{ duration: 0.3 }}
        />

        {/* Cursor trail particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              background: `radial-gradient(circle, oklch(0.75 0.18 45) 0%, transparent 70%)`,
            }}
            initial={{ opacity: particle.opacity, scale: 1 }}
            animate={{ opacity: 0, scale: 2, y: -30 }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        ))}

        {/* Orbiting elements */}
        {orbitElements.map((orbit, i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 pointer-events-none"
            style={{ width: orbit.radius * 2, height: orbit.radius * 2, marginLeft: -orbit.radius, marginTop: -orbit.radius }}
            animate={{ rotate: 360 }}
            transition={{ duration: orbit.duration, repeat: Infinity, ease: "linear", delay: orbit.delay }}
          >
            <motion.div
              className="absolute rounded-full"
              style={{
                width: orbit.size,
                height: orbit.size,
                background: orbit.color,
                boxShadow: `0 0 ${orbit.size * 2}px ${orbit.color}`,
                left: 0,
                top: "50%",
                marginTop: -orbit.size / 2,
              }}
              animate={isHovered ? { scale: [1, 1.5, 1] } : { scale: 1 }}
              transition={{ duration: 1, repeat: isHovered ? Infinity : 0, ease: "easeInOut" }}
            />
          </motion.div>
        ))}

        {/* Pulsing rings */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full border pointer-events-none"
            style={{
              borderColor: `oklch(0.75 0.18 45 / ${0.15 - i * 0.04})`,
              width: 200 + i * 60,
              height: 200 + i * 60,
              marginLeft: -(100 + i * 30),
              marginTop: -(100 + i * 30),
            }}
            animate={isHovered ? {
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.6, 0.3],
            } : {
              scale: 1,
              opacity: 0.2,
            }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Main Alpha Logo - 3D Transform Container */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            perspective: 1000,
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            <motion.svg
              width="280"
              height="280"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: easeOutExpo }}
            >
              <defs>
                <linearGradient id="aboutAlphaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="oklch(0.90 0.12 55)" />
                  <stop offset="30%" stopColor="oklch(0.80 0.16 50)" />
                  <stop offset="60%" stopColor="oklch(0.75 0.18 45)" />
                  <stop offset="100%" stopColor="oklch(0.60 0.22 35)" />
                </linearGradient>
                <linearGradient id="aboutAlphaGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="oklch(0.85 0.15 55 / 0.8)" />
                  <stop offset="100%" stopColor="oklch(0.65 0.20 35 / 0.3)" />
                </linearGradient>
                <filter id="alphaGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="strongGlow" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              
              {/* Glow layer behind */}
              <motion.path
                d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z"
                fill="url(#aboutAlphaGlowGrad)"
                filter="url(#strongGlow)"
                initial={{ opacity: 0 }}
                animate={isHovered ? { opacity: 0.8 } : { opacity: 0.3 }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Main Alpha - Drawing animation */}
              <motion.path
                d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z"
                fill="none"
                stroke="url(#aboutAlphaGrad)"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: easeOutExpo, delay: 0.3 }}
              />
              
              {/* Main Alpha fill */}
              <motion.path
                d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z M45 52 L50 35 L55 52 L45 52 Z"
                fill="url(#aboutAlphaGrad)"
                filter="url(#alphaGlow)"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: easeOutExpo, delay: 1.5 }}
              />
              
              {/* Inner triangle (cutout) */}
              <motion.path
                d="M45 52 L50 35 L55 52 L45 52 Z"
                fill="oklch(0.12 0.02 60)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 2 }}
              />
              
              {/* Crossbar - animated draw */}
              <motion.path
                d="M25 72 L75 72"
                stroke="url(#aboutAlphaGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#alphaGlow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: easeOutExpo, delay: 2.2 }}
              />

              {/* Shimmer effect on hover */}
              <motion.path
                d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z"
                fill="none"
                stroke="oklch(1 0 0 / 0.3)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isHovered ? {
                  pathLength: [0, 1],
                  opacity: [0, 0.6, 0],
                } : { pathLength: 0, opacity: 0 }}
                transition={{
                  duration: 1.5,
                  repeat: isHovered ? Infinity : 0,
                  repeatDelay: 0.5,
                  ease: "easeInOut",
                }}
              />
            </motion.svg>
          </motion.div>
        </motion.div>

        {/* Corner accents */}
        {[
          { x: "10%", y: "10%", rotate: 0 },
          { x: "90%", y: "10%", rotate: 90 },
          { x: "90%", y: "90%", rotate: 180 },
          { x: "10%", y: "90%", rotate: 270 },
        ].map((corner, i) => (
          <motion.div
            key={i}
            className="absolute w-8 h-8 pointer-events-none"
            style={{ left: corner.x, top: corner.y, rotate: corner.rotate, marginLeft: -16, marginTop: -16 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.4, scale: 1 }}
            transition={{ duration: 0.5, delay: 2.5 + i * 0.1, ease: easeOutExpo }}
          >
            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
              <motion.path
                d="M0 12 L0 0 L12 0"
                stroke="oklch(0.75 0.18 45 / 0.5)"
                strokeWidth="1"
                fill="none"
                animate={isHovered ? { stroke: "oklch(0.75 0.18 45)" } : {}}
                transition={{ duration: 0.3 }}
              />
            </svg>
          </motion.div>
        ))}

        {/* Floating code snippets */}
        <motion.div
          className="absolute top-[15%] left-[10%] text-xs font-mono text-alpha-muted/30 pointer-events-none"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 3 }}
        >
          <motion.span
            animate={isHovered ? { color: "oklch(0.75 0.18 45 / 0.6)" } : {}}
            transition={{ duration: 0.3 }}
          >
            {"<Alpha />"}
          </motion.span>
        </motion.div>
        <motion.div
          className="absolute bottom-[15%] right-[10%] text-xs font-mono text-alpha-muted/30 pointer-events-none"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 3.2 }}
        >
          <motion.span
            animate={isHovered ? { color: "oklch(0.75 0.18 45 / 0.6)" } : {}}
            transition={{ duration: 0.3 }}
          >
            {"{ quality: 'exceptional' }"}
          </motion.span>
        </motion.div>

      </div>
    </div>
  );
}

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-alpha-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-fade opacity-30" />
      <motion.div
        className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-alpha-ember/10 rounded-full blur-[128px]"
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
      <motion.div
        className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-alpha-orange/5 rounded-full blur-[100px]"
        animate={{
          scale: [1.1, 0.9, 1.1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-alpha-charcoal/50 border border-alpha-graphite/50 text-xs font-medium text-alpha-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-alpha-orange animate-pulse" />
                About Us
              </span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-alpha-ink mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: easeOutExpo }}
            >
              We Build Tech That{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-alpha-flame via-alpha-orange to-alpha-ember bg-clip-text text-transparent">
                  Matters
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-alpha-flame via-alpha-orange to-alpha-ember"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: easeOutExpo }}
                />
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl text-alpha-muted leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: easeOutExpo }}
            >
              The Alpha Labs was founded on a simple belief: technology should
              empower businesses, not complicate them. We combine deep technical
              expertise with genuine care for our clients&apos; success.
            </motion.p>
            
            <motion.p 
              className="text-alpha-muted leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: easeOutExpo }}
            >
              Every line of code we write, every system we design, every
              automation we deploy — it all serves one purpose: helping ambitious
              companies achieve more with less friction.
            </motion.p>
          </motion.div>

          {/* Interactive Logo Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
            className="relative"
          >
            <InteractiveAlphaLogo />
            
            {/* Hint text */}
            <motion.p
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-alpha-muted/50 whitespace-nowrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5 }}
            >
              Hover to interact
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
