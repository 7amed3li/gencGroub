import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Genç Group",
    short_name: "Genç Group",
    description:
      "Genç Group İnşaat ve AutoClub Merter: kentsel dönüşüm, kaporta, oto boya ve PPF.",
    start_url: "/tr",
    display: "standalone",
    background_color: "#F3F0E8",
    theme_color: "#45483F",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
