import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { collections } from "@/data/catalog";
import { BrandingPage } from "@/components/Branding";

interface HousePage {
  title: string;
  eyebrow: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  interim?: boolean;
}

const pages: Record<string, HousePage> = {
  philosophy: {
    title: "Our Philosophy",
    eyebrow: "The House of COMMODVS",
    intro:
      "True luxury craft, without the heritage markup. Accessible luxury, made special. Outerwear leads, and every piece is built with weight, in every season.",
    sections: [
      {
        heading: "The cut is the logo",
        body: [
          "We strip away loud arm patches and bulky logos in favour of architectural, blazer-like silhouettes. A COMMODVS coat is recognised by its line: the shoulder, the collar, the fall of the cloth. Nothing on the outside announces the price, and nothing needs to.",
          "That restraint is the luxury. It works over a suit, over evening wear, and over the knit you live in, without asking the room to read a badge first.",
        ],
      },
      {
        heading: "Technical, stated plainly",
        body: [
          "Hyper-technical standards belong in elevated fashion cuts. Windproof membranes, sub-zero temperature ratings and breathable vents for heated subway commutes are designed into tailored outerwear, then stated plainly so the choice is informed.",
          "Canadian winter is two climates in one journey. Our outerwear is built for both: sealed against the street, ventilated for the carriage. The coats carry the temperature story; the rest of the house carries the same weight.",
        ],
      },
      {
        heading: "Accessible, not fast",
        body: [
          "Between the heritage houses and fast fashion there is a quieter standard. Serious materials, architectural cuts, and prices set by the craft itself, not by a century of mythology. The main line sits from $300 to $1,500, a deliberate position.",
          "We do not pursue fast fashion. Ranges stay small, silhouettes stay architectural, and pieces are made to be kept rather than replaced each season.",
        ],
      },
      {
        heading: "Built with weight",
        body: [
          "Essentials, elevated. Heavy cotton, dense knits, relaxed cuts: a t-shirt with presence, loose and heavyweight with a quiet COMMODVS shade at the chest, a hoodie with structure, a trouser that holds its line. Basics, built to be felt in the hand.",
          "Shoes are finished to the same standard. Boots, sneakers, loafers and runners, made with the same weight and restraint as the coats above them, in every season.",
        ],
      },
      {
        heading: "Imperial, without restraint",
        body: [
          "COMMODVS Imperial is the ultra-luxury branch of the house, almost a different experience. It is where we are extra creative: sculptural forms, exceptional materials and small numbers, at prices that reflect exactly what they are.",
        ],
      },
    ],
  },
  "our-story": {
    title: "Our Story",
    eyebrow: "The House of COMMODVS",
    intro:
      "COMMODVS was created to occupy the ground nobody owned: outerwear with the silhouette of tailoring, essentials built with weight, at prices without the heritage markup.",
    sections: [
      {
        heading: "Why the house exists",
        body: [
          "On one side, heritage luxury charges for a century of mythology and marks the garment with a patch so the room knows. On the other, fast fashion copies the shape and abandons the standard. Between them, there was no house making a serious, temperature-rated coat cut like a blazer, priced for the craft itself.",
          "COMMODVS, the House of COMMODVS, was founded to be that house. Outerwear leads because that is where the idea is sharpest. Ready-to-wear and shoes follow, held to the same standard in every season.",
        ],
      },
      {
        heading: "From Canada, for every season",
        body: [
          "The house designs from Canada, where winter is not a mood but a condition: sub-zero streets, heated transit, evening plans that still require arriving composed. The signature coats answer that journey, and the rest of the wardrobe is built with the same weight for the seasons around it.",
        ],
      },
      {
        heading: "Two worlds, one house",
        body: [
          "The main line is disciplined and architectural. Imperial is the release valve: ultra-luxury, extra creative, very expensive, and separate by design. Together they let the house be both precise and unrestrained.",
        ],
      },
    ],
  },
  contact: {
    title: "Client Service",
    eyebrow: "The House of COMMODVS",
    intro:
      "Questions on fit, sizing, temperature ratings or Imperial pieces. While the preview is open, the house replies personally.",
    sections: [
      {
        heading: "Before you write",
        body: [
          "This site is a preview. No payment, account or mailing list is connected yet, and prices and specifications shown are illustrative placeholders for the house to confirm.",
          "For sizing, think in layers: signature coats are cut with room for tailoring or a knit beneath. If you are between sizes and plan to wear a suit under the coat, the house standard is to take the larger size.",
        ],
      },
      {
        heading: "What to include",
        body: [
          "The piece you are considering, your usual size, and what you plan to wear underneath it. For Imperial enquiries, include the piece and your city so the house can advise on availability when the collection opens.",
        ],
      },
    ],
    interim: true,
  },
  shipping: {
    title: "Shipping and Delivery",
    eyebrow: "Client Care",
    intro:
      "Interim information while the house prepares to open. Final shipping terms will be published here before any order can be placed.",
    sections: [
      {
        heading: "Current status",
        body: [
          "No orders can be placed on this preview site, so nothing is shipped and no delivery promise is made. Any shipping rates, regions and timelines will be confirmed by COMMODVS before launch and stated here in full.",
        ],
      },
      {
        heading: "What to expect at launch",
        body: [
          "The house intends to state delivery regions, costs and timelines plainly at checkout, in Canadian dollars, before payment. Until that page is final, treat every figure on this preview as illustrative.",
        ],
      },
    ],
    interim: true,
  },
  returns: {
    title: "Returns",
    eyebrow: "Client Care",
    intro:
      "Interim information while the house prepares to open. The final returns policy will be published here before any order can be placed.",
    sections: [
      {
        heading: "Current status",
        body: [
          "Because no orders can be placed on this preview, there is nothing to return and no returns window is in effect. COMMODVS will confirm the returns period, condition requirements and refund method before launch.",
        ],
      },
      {
        heading: "The house standard",
        body: [
          "Pieces are made to be kept, and the house would rather help with fit before a purchase than process a return after one. Client service guidance on sizing and layering will sit alongside the final policy.",
        ],
      },
    ],
    interim: true,
  },
  faqs: {
    title: "FAQs",
    eyebrow: "Client Care",
    intro: "Straight answers on the house, the standard and this preview.",
    sections: [
      {
        heading: "What is COMMODVS?",
        body: [
          "The House of COMMODVS is an accessible luxury house, outerwear led, with every piece built with weight in every season. The main line sits from $300 to $1,500, between the heritage houses and fast fashion, without the heritage markup. True luxury craft, without the heritage markup.",
        ],
      },
      {
        heading: "Why is there no logo on the coats?",
        body: [
          "By design. We strip away loud arm patches and bulky logos. The cut is the logo: the shoulder, collar and line of the garment carry the identity.",
        ],
      },
      {
        heading: "What do the temperature ratings mean?",
        body: [
          "Signature coats state an illustrative sub-zero rating in the open, alongside the windproof and ventilation standard. Final ratings will be confirmed with testing before launch and published per piece.",
        ],
      },
      {
        heading: "What is COMMODVS Imperial?",
        body: [
          "Imperial is the ultra-luxury branch of the house, almost a different experience. Extra creative pieces in exceptional materials, in small numbers, priced above the main line to reflect what they are.",
        ],
      },
      {
        heading: "Can I buy anything here yet?",
        body: [
          "Not yet. This is a preview: checkout, accounts and the mailing list are not connected, and prices and specifications are illustrative. Nothing you enter here is saved or charged.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    eyebrow: "Legal",
    intro:
      "Interim privacy information for this preview site. A final policy will be published before any account, checkout or mailing list opens.",
    sections: [
      {
        heading: "What this preview collects",
        body: [
          "This preview does not connect payment, accounts or a mailing list. The newsletter form validates your email in the browser and does not store it. Your shopping bag is kept in your own browser storage so the preview remembers it between visits, and it never leaves your device.",
        ],
      },
      {
        heading: "Before launch",
        body: [
          "When COMMODVS opens for orders, a complete privacy policy will describe what is collected, why, how long it is kept and how to exercise your rights. Nothing in this interim page should be read as that final policy.",
        ],
      },
    ],
    interim: true,
  },
  terms: {
    title: "Terms of Service",
    eyebrow: "Legal",
    intro:
      "Interim terms for this preview site. Final terms of sale will be published before any order can be placed.",
    sections: [
      {
        heading: "Preview status",
        body: [
          "This website is a design and catalogue preview. Products, prices, specifications and availability shown here are illustrative placeholders, not offers for sale. No contract is formed by using the preview, adding pieces to the bag, or reaching the demonstration checkout.",
        ],
      },
      {
        heading: "Before launch",
        body: [
          "Complete terms covering orders, payment, delivery, returns and liability will be confirmed by the house and published here before commerce opens.",
        ],
      },
    ],
    interim: true,
  },
  accessibility: {
    title: "Accessibility",
    eyebrow: "The House of COMMODVS",
    intro:
      "The house standard is that the site should be usable by everyone who wants to wear the clothes.",
    sections: [
      {
        heading: "What we aim for",
        body: [
          "Readable type at legible sizes, keyboard navigation with visible focus, meaningful image descriptions, and overlays that trap focus, close with Escape and return focus where it started. Motion is reduced for visitors who prefer it.",
        ],
      },
      {
        heading: "If something blocks you",
        body: [
          "Tell client service what you were trying to do and what got in the way. Accessibility feedback during the preview directly shapes the launch site.",
        ],
      },
    ],
    interim: true,
  },
};

export const Route = createFileRoute("/house/$slug")({
  loader: ({ params }) => {
    const page = pages[params.slug];
    if (!page && params.slug !== "journal" && params.slug !== "branding") throw notFound();
    return {
      title:
        params.slug === "journal"
          ? "Editorial and Campaigns"
          : params.slug === "branding"
            ? "Branding"
            : page!.title,
      slug: params.slug,
    };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "The House"} | COMMODVS` },
      {
        name: "description",
        content: `${loaderData?.title ?? "The House"} at the House of COMMODVS. True luxury craft without the heritage markup.`,
      },
      { property: "og:title", content: `${loaderData?.title ?? "The House"} | COMMODVS` },
      {
        property: "og:description",
        content: "Outerwear led, every piece built with weight. True luxury craft, without the heritage markup.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { title, slug } = Route.useLoaderData();
  if (slug === "branding") return <BrandingPage />;
  if (slug === "journal") {
    return (
      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
        <p className="eyebrow text-muted-foreground">The House of COMMODVS</p>
        <h1 className="display mt-5 text-5xl md:text-6xl">Editorial and Campaigns</h1>
        <p className="body-copy mt-6 max-w-xl text-muted-foreground">
          Two worlds, photographed as they are worn: the disciplined main line, and Imperial without
          restraint.
        </p>
        <div className="mt-14 grid gap-12 md:grid-cols-2">
          {[collections.house, collections.imperial].map((c) => (
            <Link key={c.id} to="/shop/$slug" params={{ slug: c.id }} className="group block">
              <span className="block overflow-hidden bg-stone">
                <img
                  src={c.heroImage}
                  alt={c.heroAlt}
                  width={1920}
                  height={1088}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[70%_center] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
              </span>
              <p className="eyebrow mt-6 text-muted-foreground">{c.title}</p>
              <h2 className="display mt-3 text-4xl">{c.headline}</h2>
              <span className="cta mt-6">
                Explore the Campaign <span aria-hidden>&gt;</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    );
  }
  const page = pages[slug];
  if (!page) return null;
  return (
    <article className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow text-muted-foreground">{page.eyebrow}</p>
        <h1 className="display mt-5 text-5xl md:text-6xl">{title}</h1>
        <p className="body-copy mt-7 text-muted-foreground">{page.intro}</p>
        {page.interim && (
          <p className="mt-6 border-l border-ink pl-4 text-sm leading-relaxed">
            Interim page. Final wording will be confirmed by the house before launch.
          </p>
        )}
      </div>
      <div className="mt-16 grid max-w-5xl gap-12 md:grid-cols-2 md:gap-x-20">
        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="display text-3xl">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="body-copy mt-4 text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <div className="mt-20 flex flex-wrap gap-x-10 gap-y-4">
        <Link to="/shop/$slug" params={{ slug: "outerwear" }} className="cta">
          Discover Outerwear <span aria-hidden>&gt;</span>
        </Link>
        <Link to="/" className="cta">
          Return Home <span aria-hidden>&gt;</span>
        </Link>
      </div>
    </article>
  );
}
