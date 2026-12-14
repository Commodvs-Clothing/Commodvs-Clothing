import { createFileRoute } from "@tanstack/react-router";
import { HomepageContent } from "@/components/Homepage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COMMODVS | Tailored for Sub-Zero" },
      {
        name: "description",
        content:
          "The House of COMMODVS. Outerwear led, every piece built with weight. True luxury craft, without the heritage markup. No patch, no bulky logo. The cut is the logo.",
      },
      { property: "og:title", content: "COMMODVS | Tailored for Sub-Zero" },
      {
        property: "og:description",
        content:
          "True luxury craft, without the heritage markup. Accessible luxury, made special, in every season.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomepageContent,
});
