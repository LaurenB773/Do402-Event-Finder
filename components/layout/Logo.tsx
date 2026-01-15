import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark"; // "light" for white backgrounds, "dark" for navy backgrounds
}

export default function Logo({ className = "", size = "md", variant = "dark" }: LogoProps) {
  const sizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  const svgSize = size === "sm" ? 32 : size === "md" ? 40 : 56;

  // Determine colors based on variant
  const mountainColor = variant === "light" ? "#1a1f3a" : "#ffffff"; // Navy for light bg, white for dark bg
  const textColor = variant === "light" ? "text-secondary" : "text-primary"; // Navy text for light bg, white text for dark bg

  return (
    <div className={`flex gap-2 ${className}`} style={{ alignItems: "center" }}>
      {/* Mountain silhouette with sunset accent */}
      <div className="relative flex-shrink-0" style={{ display: "flex", alignItems: "center" }}>
        <svg
          width={svgSize}
          height={svgSize}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block" }}
        >
          {/* Mountain silhouette - color changes based on variant */}
          <path
            d="M0 40 L8 25 L15 30 L22 20 L30 28 L40 15 L40 40 Z"
            fill={mountainColor}
          />
          {/* Sunset accent circle - always orange */}
          <circle
            cx="30"
            cy="15"
            r="6"
            fill="#ff6b35"
          />
        </svg>
      </div>
      <span
        className={`font-bold ${sizeClasses[size]} ${textColor}`}
        style={{ 
          lineHeight: "1",
          display: "flex",
          alignItems: "center",
          transform: size === "sm" ? "translateY(6px)" : size === "md" ? "translateY(8px)" : "translateY(10px)"
        }}
      >
        Do<span className="text-accent">402</span>
      </span>
    </div>
  );
}
