import React from "react";

export default function LoadingSkeleton({
  variant = "light",
  className = "",
}) {
  const toneClass =
    variant === "dark" ? "bg-white/12" : "bg-brand-sand/90";

  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-lg ${toneClass} ${className}`}
    />
  );
}
