"use client";

import React from "react";

interface IzemBrandLockupProps {
  /**
   * Theme variant:
   * - "dark": for dark backgrounds (Hero, Footer, Dark Nav) -> white + red logo
   * - "light": for white/light backgrounds (Sticky Header, Admin) -> black + red logo
   * - "auto": defaults to dark
   */
  theme?: "dark" | "light" | "auto";
  /**
   * Size presets:
   * - "sm": header / compact navigation bar / admin sidebar
   * - "md": standard hero / footer / login lockup
   * - "lg": large display
   */
  size?: "sm" | "md" | "lg";
  /**
   * Kept for backwards-compatibility with callers
   */
  showEmblem?: boolean;
  className?: string;
}

export function IzemBrandLockup({
  theme = "dark",
  size = "sm",
  className = "",
}: IzemBrandLockupProps) {
  const heightPx = {
    sm: 32,
    md: 42,
    lg: 54,
  }[size];

  const isLight = theme === "light";
  const src = isLight ? "/images/rdl-logo.png" : "/images/rdl-logo-dark.png";

  return (
    <div
      className={`inline-flex items-center select-none group ${className}`}
      style={{ textDecoration: "none" }}
    >
      <img
        src={src}
        alt="Location voiture RDL"
        height={heightPx}
        width={Math.round(heightPx * 5.59)}
        style={{
          height: `${heightPx}px`,
          width: "auto",
          maxWidth: size === "sm" ? "185px" : size === "md" ? "245px" : "300px",
          objectFit: "contain",
          filter: isLight
            ? "drop-shadow(0 1px 2px rgba(0,0,0,0.06))"
            : "drop-shadow(0 2px 8px rgba(0,0,0,0.45))",
        }}
        className="block transition-transform duration-300 group-hover:scale-[1.03]"
        loading="eager"
      />
    </div>
  );
}

export const BrandLockup = IzemBrandLockup;
