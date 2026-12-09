import { Link } from "@tanstack/react-router";
import { collections } from "@/data/catalog";

export function CategoryTiles() {
  const tiles = collections.house.tiles;
  return (
    <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-16 md:py-28">
      <h2 className="eyebrow mb-12 text-center">The Collections</h2>
      <div className="grid gap-6 md:grid-cols-3 md:gap-8 animate-fade-soft">
        {tiles.map((t) => (
          <Link key={t.slug} to="/shop/$slug" params={{ slug: t.slug }} className="group block">
            <div className="overflow-hidden bg-stone">
              <img src={t.image} alt={t.title} width={768} height={1024} loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-light">{t.title}</h3>
            <span className="link-underline mt-2 inline-block">Discover</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
