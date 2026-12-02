import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sohel Shekh - Personal Portfolio",
    short_name: "Sohel Shekh",
    description:
      "Software Developer focused on full-stack development, backend engineering, and cloud infrastructure.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff",
    theme_color: "#fff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
