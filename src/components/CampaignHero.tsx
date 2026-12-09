import { Link } from "@tanstack/react-router";
import { collections } from "@/data/catalog";
import { Button } from "@/components/ui/button";

export function CampaignHero() {
  return (
    <section data-header-campaign className="home-campaign relative min-h-[560px] w-full overflow-hidden bg-stone" aria-label="Campaign">
      <img src={collections.house.heroImage} alt="COMMODVS house campaign" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
      <div className="campaign-shade absolute inset-0" />
      <div className="campaign-center relative mx-auto flex h-full max-w-[1600px] flex-col items-center justify-center px-6 text-center text-paper">
        <p className="eyebrow mb-7">The House of COMMODVS</p>
        <h1 className="display max-w-3xl text-5xl md:text-6xl lg:text-7xl">A Legacy in the Making.</h1>
        <p className="mt-7 max-w-sm text-sm leading-relaxed md:text-base">Timeless design. A higher standard of everyday.</p>
        <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:gap-10">
          <Button asChild variant="house" className="link-underline h-auto p-0 font-normal"><Link to="/shop/$slug" params={{ slug: "house" }}>Explore the Collection</Link></Button>
          <Button asChild variant="house" className="link-underline h-auto p-0 font-normal"><Link to="/shop/$slug" params={{ slug: "imperial" }}>Explore Imperial</Link></Button>
        </div>
      </div>
    </section>
  );
}

export function CollectionCampaign() {
  const c = collections.house;
  return (
    <section className="bg-paper text-ink">
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-16 md:grid-cols-[1.3fr_1fr] md:gap-20 md:px-16 md:py-24">
        <img src={c.tiles[0]?.image} alt="COMMODVS campaign" className="aspect-[4/5] w-full object-cover md:aspect-[5/4]" width={768} height={1024} loading="lazy" />
        <div>
          <p className="eyebrow text-muted-foreground">{c.title}</p>
          <h2 className="display mt-5 text-5xl md:text-6xl">{c.headline}</h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-80">{c.copy}</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-xs opacity-80">{c.categoryList.map(x => <li key={x}>{x}</li>)}</ul>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Button asChild variant="house" className="btn btn-solid"><Link to="/shop/$slug" params={{ slug: "house" }}>{c.primaryCta.label}</Link></Button>
            <a href="#selected-pieces" className="link-underline">Selected Pieces</a>
          </div>
        </div>
      </div>
    </section>
  );
}
