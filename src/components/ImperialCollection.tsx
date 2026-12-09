import { Link } from "@tanstack/react-router";
import { collections, catalog } from "@/data/catalog";
import { ProductGrid } from "./ProductGrid";
import { Button } from "./ui/button";

export function ImperialCollection() {
  const c = collections.imperial;
  return (
    <>
      <section className="relative min-h-[620px] overflow-hidden bg-espresso text-paper md:h-[76vh]" aria-label="Imperial campaign">
        <img src={c.heroImage} alt="COMMODVS Imperial editorial campaign" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover object-[70%_center]" fetchPriority="high" />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto flex min-h-[620px] h-full max-w-[1600px] flex-col justify-center px-6 py-16 md:px-16">
          <p className="eyebrow">The House of COMMODVS</p>
          <h1 className="mt-6 font-logo text-2xl font-normal sm:text-3xl md:text-4xl">COMMODVS IMPERIAL</h1>
          <h2 className="display mt-6 max-w-lg text-5xl md:text-6xl">An Exceptional Expression.</h2>
          <p className="mt-7 max-w-sm text-sm leading-relaxed opacity-90">{c.copy}</p>
          <Button asChild variant="house" className="btn btn-outline-light mt-10 w-fit"><a href="#imperial-pieces">Discover the Collection</a></Button>
        </div>
      </section>
      <section className="bg-espresso text-ivory">
        <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><h2 className="display text-4xl">The Imperial Edit</h2><p className="eyebrow">An Exclusive Collection</p></div>
          <div className="grid gap-8 md:grid-cols-3">{c.tiles.map(tile => <Link key={tile.slug} to="/shop/$slug" params={{ slug: tile.slug }} className="group"><img src={tile.image} alt={tile.title} width={768} height={1024} loading="lazy" className="aspect-[4/5] w-full object-cover" /><h3 className="mt-5 font-serif text-2xl">{tile.title}</h3><span className="link-underline mt-3 inline-block">Discover</span></Link>)}</div>
        </div>
      </section>
      <section id="imperial-pieces" className="mx-auto max-w-[1600px] scroll-mt-40 px-6 py-20 md:px-16 md:py-24"><p className="eyebrow mb-10">Selected Imperial Pieces</p><ProductGrid products={catalog.imperial} /></section>
    </>
  );
}