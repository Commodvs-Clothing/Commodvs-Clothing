import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account | COMMODVS" },
      { name: "description", content: "Your COMMODVS account, opening with the house." },
      { property: "og:title", content: "Account | COMMODVS" },
      { property: "og:description", content: "Your COMMODVS account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 md:py-32">
      <p className="eyebrow text-muted-foreground">My Account</p>
      <h1 className="display mt-4 text-5xl">Opening with the house.</h1>
      <p className="body-copy mt-7 max-w-md text-muted-foreground">
        Customer accounts will open when sign-in is connected at launch. Nothing you enter on this
        preview is saved, and your bag is kept only in your own browser.
      </p>
      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
        <Link to="/shop/$slug" params={{ slug: "outerwear" }} className="cta">
          Discover Outerwear <span aria-hidden>&gt;</span>
        </Link>
        <Link to="/" className="cta">
          Return Home <span aria-hidden>&gt;</span>
        </Link>
      </div>
    </div>
  ),
});
