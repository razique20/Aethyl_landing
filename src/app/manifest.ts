// app/manifest.ts  — fixes the 404 on /manifest.webmanifest
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aethyl Global",
    short_name: "Aethyl",
    description:
      "Global digital studio: web and app development, custom software, design, branding, digital marketing, accounting and tax.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/logo-mark.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
