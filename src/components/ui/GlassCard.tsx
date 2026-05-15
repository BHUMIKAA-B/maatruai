"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  className?: string;
  glowColor?: "blue" | "cyan" | "green" | "pink";
  hover?: boolean;
}

const glowMap = {
  blue: "hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]",
  cyan: "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]",
  green: "hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]",
  pink: "hover:shadow-[0_0_30px_rgba(244,114,182,0.2)]",
};

export default function GlassCard({
  children,
  className = "",
  glowColor = "blue",
  hover = true,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={`glass-card p-6 ${hover ? glowMap[glowColor] : ""} ${className}`}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
