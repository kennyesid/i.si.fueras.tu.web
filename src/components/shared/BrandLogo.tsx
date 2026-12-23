import React from "react";

export function BrandLogo({ className = "h-4 w-auto" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-bold tracking-[0.18em] uppercase text-xs sm:text-sm ${className}`}
    >
      <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#3e6ae1]" />
      <span>Y SI FUERAS TÚ</span>
    </span>
  );
}
