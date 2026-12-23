import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tech & AI Tools Hub",
    short_name: "TechAITools",
    description:
      "Practical AI tools, tech guides, honest reviews and simple explanations of the technology shaping everyday work.",
    id: "/",
    start_url: "/",
    scope: "/",
    lang: "en-GB",
    display: "standalone",
    theme_color: "#111827",
    background_color: "#FAFBFD",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
