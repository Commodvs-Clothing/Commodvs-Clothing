import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { collections } from "@/data/catalog";

// Placeholder pages — content to be supplied by COMMODVS. Nothing here is invented policy.
const pages: Record<string, string> = {
  "our-story": "Our Story", philosophy: "Our Philosophy", journal: "Journal",
  contact: "Contact", shipping: "Shipping & Delivery", returns: "Returns", faqs: "FAQs",
  privacy: "Privacy Policy", terms: "Terms of Service", accessibility: "Accessibility",
};

export const Route = createFileRoute("/house/$slug")({
  loader: ({ params }) => {
    const title = pages[params.slug];
    if (!title) throw notFound();
    return { title, slug: params.slug };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "The House"} — COMMODVS` },
      { name: "description", content: `${loaderData?.title ?? "The House"} at COMMODVS.` },
      { property: "og:title", content: `${loaderData?.title ?? "The House"} — COMMODVS` },
      { property: "og:description", content: `${loaderData?.title ?? "The House"} — discover COMMODVS, a Canadian fashion house.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { title, slug } = Route.useLoaderData();
  if (slug === "journal") return (
    <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
      <p className="eyebrow text-center text-muted-foreground">The House of COMMODVS</p>
      <h1 className="display mt-5 text-center text-5xl md:text-6xl">Editorial & Campaigns</h1>
      <div className="mt-14 grid gap-12 md:grid-cols-2">
        {[collections.house, collections.imperial].map(c => <Link key={c.id} to="/shop/$slug" params={{ slug: c.id }} className="group"><img src={c.heroImage} alt={`${c.title} campaign`} width={1920} height={1088} className="aspect-[4/5] w-full object-cover object-[70%_center]" /><p className="eyebrow mt-6">{c.title}</p><h2 className="display mt-4 text-4xl">{c.id === "house" ? "A Legacy in the Making." : "An Exceptional Expression."}</h2><span className="link-underline mt-6 inline-block">Explore the Campaign</span></Link>)}
      </div>
    </section>
  );
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="eyebrow text-muted-foreground">The House of COMMODVS</p>
      <h1 className="display mt-4 text-5xl">{title}</h1>
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">This page is being prepared. Content will be published here soon.</p>
      <Link to="/" className="btn btn-outline mt-10">Return Home</Link>
    </div>
  );
}
