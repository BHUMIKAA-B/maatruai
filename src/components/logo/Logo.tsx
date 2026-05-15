"use client";

import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
  animated?: boolean;
}

const sizeMap = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 40, text: "text-xl" },
  lg: { icon: 56, text: "text-3xl" },
  xl: { icon: 80, text: "text-5xl" },
};

export default function Logo({
  size = "md",
  showText = true,
  className = "",
  animated = true,
}: LogoProps) {
  const s = sizeMap[size];
  const Wrapper = animated ? motion.div : "div";

  return (
    <Wrapper
      className={`flex items-center gap-3 ${className}`}
      {...(animated
        ? {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5 },
          }
        : {})}
    >
      {/* Logo Icon */}
      <div className="relative" style={{ width: s.icon, height: s.icon }}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="logoGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient id="logoGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer circle shield */}
          <circle cx="50" cy="50" r="46" stroke="url(#logoGrad1)" strokeWidth="2.5" fill="none" opacity="0.6" />
          <circle cx="50" cy="50" r="42" stroke="url(#logoGrad1)" strokeWidth="1" fill="none" opacity="0.3" />

          {/* AI neural circuit dots */}
          <circle cx="15" cy="50" r="2" fill="#06B6D4" opacity="0.6" />
          <circle cx="85" cy="50" r="2" fill="#06B6D4" opacity="0.6" />
          <circle cx="50" cy="10" r="2" fill="#06B6D4" opacity="0.6" />
          <circle cx="50" cy="90" r="2" fill="#06B6D4" opacity="0.6" />
          <circle cx="25" cy="25" r="1.5" fill="#2563EB" opacity="0.4" />
          <circle cx="75" cy="25" r="1.5" fill="#2563EB" opacity="0.4" />
          <circle cx="25" cy="75" r="1.5" fill="#2563EB" opacity="0.4" />
          <circle cx="75" cy="75" r="1.5" fill="#2563EB" opacity="0.4" />

          {/* Mother and child silhouette */}
          <g filter="url(#glow)">
            {/* Mother figure */}
            <circle cx="44" cy="32" r="8" fill="url(#logoGrad1)" />
            <path
              d="M32 50 C32 42, 44 38, 44 42 L44 68 C44 72, 36 72, 36 68 L36 56 C36 52, 32 52, 32 50Z"
              fill="url(#logoGrad1)"
              opacity="0.9"
            />
            <path
              d="M44 42 C44 38, 56 42, 56 50 L56 56 C56 52, 52 52, 52 56 L52 68 C52 72, 44 72, 44 68Z"
              fill="url(#logoGrad1)"
              opacity="0.9"
            />

            {/* Baby figure */}
            <circle cx="60" cy="48" r="6" fill="url(#logoGrad2)" />
            <ellipse cx="60" cy="62" rx="7" ry="10" fill="url(#logoGrad2)" opacity="0.85" />
          </g>

          {/* Heartbeat line */}
          <path
            d="M20 78 L35 78 L38 72 L42 84 L46 70 L50 82 L53 78 L80 78"
            stroke="url(#logoGrad2)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          />

          {/* Healthcare cross - small */}
          <rect x="70" cy="28" y="26" width="10" height="3" rx="1" fill="#10B981" opacity="0.6" />
          <rect x="73.5" y="22.5" width="3" height="10" rx="1" fill="#10B981" opacity="0.6" />
        </svg>

        {/* Animated glow ring */}
        {animated && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
      </div>

      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <span
            className={`font-bold leading-tight ${s.text}`}
            style={{
              fontFamily: "'Outfit', sans-serif",
              background: "linear-gradient(135deg, #2563EB, #06B6D4, #10B981)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            MaatruAI
          </span>
          {size !== "sm" && (
            <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 font-medium">
              AI Healthcare for Every Mother
            </span>
          )}
        </div>
      )}
    </Wrapper>
  );
}
