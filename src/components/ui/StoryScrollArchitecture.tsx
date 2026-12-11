import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/** Precision 4-Corner Architectural Hairline Ticks (server-safe). */
export function ArchitecturalCornerTicks({
  light = true,
}: {
  light?: boolean;
}) {
  const borderColor = light
    ? "border-[#F3F0E8]/65 group-hover:border-[#F3F0E8]"
    : "border-[#45483F]/45 group-hover:border-[#45483F]";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-2.5 z-20 transition-all duration-500 group-hover:inset-3.5"
    >
      <span className={cn("absolute top-0 left-0 h-2.5 w-2.5 border-t border-l transition-colors duration-500", borderColor)} />
      <span className={cn("absolute top-0 right-0 h-2.5 w-2.5 border-t border-r transition-colors duration-500", borderColor)} />
      <span className={cn("absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l transition-colors duration-500", borderColor)} />
      <span className={cn("absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r transition-colors duration-500", borderColor)} />
    </div>
  );
}

interface ParallaxImageWindowProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  parallaxStrength?: number;
}

/** Framed photography window; hover zoom is pure CSS. */
export function ParallaxImageWindow({
  src,
  alt,
  aspectClassName = "aspect-[16/10]",
  className,
  sizes = "(max-width: 1024px) 100vw, 60vw",
  priority = false,
}: ParallaxImageWindowProps) {
  return (
    <div
      className={cn(
        "group luxury-image-frame is-revealed relative w-full overflow-hidden bg-[#D8D3C7]",
        aspectClassName,
        className
      )}
    >
      <ArchitecturalCornerTicks light />
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </div>
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** Scroll-linked reveal via CSS view timeline, no JS. */
export function EditorialReveal({ children, className }: EditorialRevealProps) {
  return (
    <div className={cn("editorial-reveal", className)}>{children}</div>
  );
}
