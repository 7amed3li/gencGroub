"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { Locale } from "@/content/siteData";

const FloatingConciergeBar = dynamic(
  () => import("@/components/ui/FloatingConciergeBar").then((m) => m.FloatingConciergeBar),
  { ssr: false }
);

export function LazyFloatingConciergeBar({ locale }: { locale: Locale }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 240) setReady(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!ready) return null;
  return <FloatingConciergeBar locale={locale} />;
}
