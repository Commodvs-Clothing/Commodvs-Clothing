import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account — COMMODVS" },
      { name: "description", content: "Your COMMODVS account." },
      { property: "og:title", content: "Account — COMMODVS" },
      { property: "og:description", content: "Your COMMODVS account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <p className="eyebrow text-muted-foreground">My Account</p>
      <h1 className="display mt-4 text-5xl">Coming Soon</h1>
      <p className="mt-6 text-sm text-muted-foreground">Customer accounts will be available once sign-in is connected.</p>
      <Link to="/" className="btn btn-outline mt-10">Return Home</Link>
    </div>
  ),
});
