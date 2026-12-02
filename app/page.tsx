import LoadingParent from "@/components/LoadingParent";
import About from "@/components/About";
import Work from "@/components/Work";

import type { Metadata } from "next";
import Hackathons from "@/components/Hackathons";

export const metadata: Metadata = {
  title: "Sohel Shekh - Portfolio",
  description:
    "Software Developer focused on full-stack development, backend engineering, and cloud infrastructure.",
  openGraph: {
    title: "Sohel Shekh - Portfolio",
    description:
      "Software Developer focused on full-stack development, backend engineering, and cloud infrastructure.",
    url: "https://sohel.tech",
    type: "website",
    images: [
      {
        url: "https://sohel.tech/og-bg.png",
        width: 1024,
        height: 1080,
        alt: "Sohel Shekh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sohel Shekh - Portfolio",
    description:
      "Software Developer focused on full-stack development, backend engineering, and cloud infrastructure.",
    images: ["https://sohel.tech/og-bg.png"],
  },
};

export default function Index() {
  return (
    <div className="">
      <LoadingParent />
      <Hackathons />
      <About />
      <Work />
    </div>
  );
}
