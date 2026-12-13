import { Link } from "@tanstack/react-router";
import { collections, catalog } from "@/data/catalog";
import { ProductGrid } from "./ProductGrid";

/**
 * Imperial is a separate world: dark, editorial, ceremonial. It keeps its
 * own presentation while sharing the shop destination and product components.
 */
export function ImperialCollection() {
  const c = collections.imperial;
  return (
    <div className="bg-espresso text-paper">
      <section
        className="relative min-h-[640px] overflow-hidden md:h-[86svh]"
        aria-label="Imperial campaign"
      >
        <img
          src={c.heroImage}
          alt={c.heroAlt}
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative flex h-full min-h-[640px] flex-col justify-end px-6 pb-16 md:px-[9vw] md:pb-24">
          <p className="eyebrow text-paper/70">The Ultra-Luxury Branch</p>
          <h1 className="mt-6 font-logo text-3xl font-semibold tracking-[0.2em] md:text-5xl">
            COMMODVS IMPERIAL
          </h1>
          <p className="display mt-6 max-w-xl text-4xl md:text-6xl">{c.headline}</p>
          <p className="body-copy mt-7 max-w-md text-paper/85">{c.copy}</p>
          <div className="mt-10">
            <a href="#imperial-pieces" className="cta">
              Discover the Collection <span aria-hidden>&gt;</span>
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 text-center md:py-32">
        <p className="eyebrow text-paper/60">A Different Experience</p>
        <h2 className="display mx-auto mt-6 max-w-3xl text-4xl md:text-5xl">
          Extra creative. Very expensive. Priced for what it is.
        </h2>
        <p className="body-copy mx-auto mt-8 max-w-xl text-paper/75">
          The main line is disciplined and architectural. Imperial is where the house allows itself
          ceremony: sculptural silhouettes, exceptional materials and small numbers. Nothing here is
          made to be accessible, and nothing apologises for it.
        </p>
      </section>

      <section className="px-6 pb-24 md:px-16 md:pb-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-10 md:grid-cols-3 md:gap-6">
            {c.tiles.map((tile) => (
              <Link
                key={tile.slug}
                to="/shop/$slug"
                params={{ slug: tile.slug }}
                className="group block"
              >
                <span className="block overflow-hidden bg-ink">
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    width={768}
                    height={1024}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-5 block text-base font-normal">{tile.title}</span>
                <span className="cta mt-3">
                  Discover <span aria-hidden>&gt;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="imperial-pieces"
        className="scroll-mt-24 border-t border-paper/10 px-6 py-24 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-paper/60">Selected Imperial Pieces</p>
          <h2 className="display mt-4 text-4xl md:text-5xl">The Imperial Edit</h2>
          <div className="mt-14">
            <ProductGrid products={catalog.imperial} />
          </div>
          <p className="mt-12 text-sm text-paper/60">
            Preview prices are illustrative and will be set by the house before launch.
          </p>
        </div>
      </section>
    </div>
  );
}
