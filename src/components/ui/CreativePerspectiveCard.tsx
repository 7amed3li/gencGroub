"use client";

import React, { useRef } from "react";

interface CreativePerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  tiltIntensity?: number;
}

/** Pointer tilt with direct DOM transforms, no animation library. */
export function CreativePerspectiveCard({
  children,
  className = "",
  tiltIntensity = 6,
}: CreativePerspectiveCardProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = innerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.transform = `rotateX(${((0.5 - y) * 2 * tiltIntensity).toFixed(2)}deg) rotateY(${((x - 0.5) * 2 * tiltIntensity).toFixed(2)}deg)`;
    if (glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.09) 0%, transparent 60%)`;
    }
  };

  const handleMouseLeave = () => {
    if (innerRef.current) innerRef.current.style.transform = "";
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="relative h-full w-full"
    >
      <div
        ref={innerRef}
        style={{ transformStyle: "preserve-3d" }}
        className={`relative h-full w-full transition-[transform,box-shadow] duration-300 ease-out ${className}`}
      >
        {children}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 hover:opacity-100"
        />
      </div>
    </div>
  );
}
