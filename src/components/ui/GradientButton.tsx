"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface GradientButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  icon?: ReactNode;
  pulse?: boolean;
}

const variants = {
  primary: "bg-gradient-to-r from-medical-blue to-cyan-glow text-white shadow-lg shadow-medical-blue/25",
  secondary: "bg-gradient-to-r from-soft-green to-cyan-glow text-white shadow-lg shadow-soft-green/25",
  danger: "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/25",
  outline: "bg-white/80 backdrop-blur border-2 border-medical-blue/30 text-medical-blue hover:bg-medical-blue/5",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-base rounded-2xl",
  lg: "px-8 py-4 text-lg rounded-2xl font-semibold",
};

export default function GradientButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  icon,
  pulse = false,
}: GradientButtonProps) {
  return (
    <motion.button
      className={`inline-flex items-center justify-center gap-2 font-medium transition-all cursor-pointer
        ${variants[variant]} ${sizes[size]} ${pulse ? "animate-pulse-glow" : ""} ${className}`}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
