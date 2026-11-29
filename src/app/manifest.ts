import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ajanta Realty, Vadodara",
    short_name: "Ajanta Realty",
    description: "Homes, offices and shops across Vadodara.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4efe6",
    theme_color: "#6b1b24",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
