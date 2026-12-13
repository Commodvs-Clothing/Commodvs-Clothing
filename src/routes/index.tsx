import { createFileRoute } from "@tanstack/react-router";
import { HomepageContent } from "@/components/Homepage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COMMODVS | Tailored for Sub-Zero" },
      {
        name: "description",
        content:
          "The House of COMMODVS. Architectural, temperature-rated outerwear cut like tailoring, without the heritage markup. No arm patch, no bulky logo. The cut is the logo.",
      },
      { property: "og:title", content: "COMMODVS | Tailored for Sub-Zero" },
      {
        property: "og:description",
        content:
          "True luxury craft without the heritage markup. Accessible luxury outerwear, and COMMODVS Imperial above it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomepageContent,
});
