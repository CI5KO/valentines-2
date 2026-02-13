import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "San Valentín",
    short_name: "San Valentín",
    description: "¿Serías mi San Valentín otra vez?",
    start_url: "/",
    display: "standalone",
    background_color: "#000",
    theme_color: "#000",
    icons: [
      {
        src: "/valentine-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
