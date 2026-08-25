"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: ScrollRevealProps) {
  const getInitial = () => {
    switch (direction) {
      case "up":
        return { y: 35, opacity: 0 };
      case "down":
        return { y: -35, opacity: 0 };
      case "left":
        return { x: 35, opacity: 0 };
      case "right":
        return { x: -35, opacity: 0 };
      case "none":
        return { opacity: 0, scale: 0.95 };
      default:
        return { y: 35, opacity: 0 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{ y: 0, x: 0, opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
