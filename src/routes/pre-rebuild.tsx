import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { allProducts } from "@/data/catalog";
import editorial from "@/assets/editorial-house.jpg";
import heroClassic from "@/assets/hero-classic.jpg";
import season from "@/assets/season.jpg";
import tKnit from "@/assets/t-knit.jpg";
import tOuterwear from "@/assets/t-outerwear.jpg";
import tPolo from "@/assets/t-polo.jpg";
import tTailoring from "@/assets/t-tailoring.jpg";

/**
 * Archive of the homepage as Lovable first created it, preserved for
 * comparison after the 2026-12-13 design reset. Old sections, copy and
 * order are kept; it inherits the new header, footer and type system.
 * The rollback tag is pre-rebuild-2026-12-13.
 */
export const Route = createFileRoute("/pre-rebuild")({
  head: () => ({
    meta: [
      { title: "Pre-Rebuild Archive | COMMODVS" },
      {
        name: "description",
        content:
          "The COMMODVS homepage before the December 2026 design reset, preserved for comparison.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PreRebuild,
});

function PreRebuild() {
  return (
    <>
      <div className="border-b border-border bg-stone px-6 py-5 text-center">
        <p className="text-sm">
          Pre-rebuild archive. This is the homepage as it was before the design reset.{" "}
          <Link to="/" className="underline underline-offset-4">
            Return to the new homepage
          </Link>
        </p>
      </div>

      <section
        className="relative min-h-[560px] w-full overflow-hidden bg-stone"
        aria-label="Campaign"
      >
        <img
          src={heroClassic}
          alt="COMMODVS house campaign"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="relative mx-auto flex min-h-[560px] max-w-[1600px] flex-col items-center justify-center px-6 text-center text-paper">
          <p className="eyebrow mb-7">The House of COMMODVS</p>
          <h1 className="display max-w-3xl text-5xl md:text-7xl">A Legacy in the Making.</h1>
          <p className="mt-7 max-w-sm text-sm leading-relaxed md:text-base">
            Timeless design. A higher standard of everyday.
          </p>
          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:gap-10">
            <Link to="/shop/$slug" params={{ slug: "house" }} className="link-underline">
              Explore the Collection
            </Link>
            <Link to="/shop/$slug" params={{ slug: "imperial" }} className="link-underline">
              Explore Imperial
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-16 md:grid-cols-[1.3fr_1fr] md:gap-20 md:px-16 md:py-24">
          <img
            src={tPolo}
            alt="COMMODVS campaign"
            className="aspect-[4/5] w-full object-cover md:aspect-[5/4]"
            width={768}
            height={1024}
            loading="lazy"
          />
          <div>
            <p className="eyebrow text-muted-foreground">COMMODVS</p>
            <h2 className="display mt-5 text-5xl md:text-6xl">The Art of Everyday.</h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-80">
              Considered essentials. Enduring style. Designed to be worn beyond the season.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-xs opacity-80">
              {[
                "Polo shirts",
                "Oxford shirts",
                "T-shirts",
                "Knitwear",
                "Tailored trousers",
                "Everyday accessories",
              ].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link to="/shop/$slug" params={{ slug: "house" }} className="btn btn-solid">
                Explore the Collection
              </Link>
              <a href="#selected-pieces" className="link-underline">
                Selected Pieces
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-16 md:py-28">
        <h2 className="eyebrow mb-12 text-center">The Collections</h2>
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {[
            { title: "The Polo", slug: "shirts", image: tPolo },
            { title: "Essential Knitwear", slug: "knitwear", image: tKnit },
            { title: "Everyday Tailoring", slug: "tailoring", image: tTailoring },
          ].map((t) => (
            <Link key={t.title} to="/shop/$slug" params={{ slug: t.slug }} className="group block">
              <div className="overflow-hidden bg-stone">
                <img
                  src={t.image}
                  alt={t.title}
                  width={768}
                  height={1024}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <h3 className="mt-5 text-2xl font-normal">{t.title}</h3>
              <span className="link-underline mt-2 inline-block">Discover</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="selected-pieces"
        className="mx-auto max-w-[1600px] scroll-mt-40 px-6 pb-24 md:px-16"
      >
        <div className="mb-12 flex items-end justify-between">
          <h2 className="eyebrow">Selected Pieces</h2>
          <Link to="/shop/$slug" params={{ slug: "house" }} className="link-underline">
            View All Pieces
          </Link>
        </div>
        <ProductGrid products={allProducts} />
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-24 md:px-16 md:py-28">
          <img
            src={editorial}
            alt="COMMODVS editorial"
            width={1024}
            height={1280}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="max-w-md">
            <p className="eyebrow text-muted-foreground">The House of COMMODVS</p>
            <h2 className="display mt-6 text-5xl md:text-6xl">Made for the Long View.</h2>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              We believe great style is never confined to a season. COMMODVS brings together
              considered design, enduring silhouettes and a modern perspective on luxury.
            </p>
            <Link
              to="/house/$slug"
              params={{ slug: "philosophy" }}
              className="link-underline mt-10 inline-block"
            >
              Discover Our Philosophy
            </Link>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-2">
        <div className="bg-stone/60 px-6 py-16 md:px-16 md:py-24">
          <img
            src={tKnit}
            alt="COMMODVS knitwear"
            width={768}
            height={1024}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <p className="eyebrow mt-10 text-muted-foreground">COMMODVS</p>
          <h3 className="display mt-4 text-4xl">Everyday, considered.</h3>
          <p className="mt-4 text-sm text-muted-foreground">
            Timeless essentials for the wardrobe you live in.
          </p>
          <Link to="/shop/$slug" params={{ slug: "house" }} className="btn btn-outline mt-8">
            Explore the Collection
          </Link>
        </div>
        <div className="bg-espresso px-6 py-16 text-paper md:px-16 md:py-24">
          <img
            src={tOuterwear}
            alt="COMMODVS Imperial coat"
            width={768}
            height={1024}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <p className="eyebrow mt-10">COMMODVS Imperial</p>
          <h3 className="display mt-4 text-4xl">Exceptional, by design.</h3>
          <p className="mt-4 text-sm opacity-80">
            Elevated pieces defined by material, silhouette and detail.
          </p>
          <Link
            to="/shop/$slug"
            params={{ slug: "imperial" }}
            className="btn btn-outline-light mt-8"
          >
            Discover Imperial
          </Link>
        </div>
      </section>

      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <img
          src={season}
          alt="The season, considered"
          width={1920}
          height={912}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/30" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-paper">
          <p className="eyebrow">The Season, Considered</p>
          <h2 className="display mt-6 max-w-2xl text-5xl md:text-6xl">
            New perspectives on enduring forms.
          </h2>
          <Link to="/shop/$slug" params={{ slug: "new-in" }} className="btn btn-light mt-10">
            Explore New Arrivals
          </Link>
        </div>
      </section>

      <section className="bg-stone/50 px-6 py-20 text-center md:py-28">
        <h2 className="eyebrow">Letters from the House</h2>
        <p className="mx-auto mt-5 max-w-md text-2xl font-normal md:text-3xl">
          Discover new collections, considered pieces and stories from COMMODVS.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          The newsletter now lives in the footer of the new site.
        </p>
      </section>
    </>
  );
}
