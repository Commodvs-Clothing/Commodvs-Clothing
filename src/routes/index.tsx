import { createFileRoute, Link } from "@tanstack/react-router";
import { collections } from "@/data/catalog";
import editorial from "@/assets/editorial-house.jpg";
import heroImperial from "@/assets/hero-imperial.jpg";
import season from "@/assets/season.jpg";
import tCashmere from "@/assets/t-cashmere.jpg";
import tKnit from "@/assets/t-knit.jpg";
import tOuterwear from "@/assets/t-outerwear.jpg";
import tTailoring from "@/assets/t-tailoring.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "COMMODVS | Tailored for Sub-Zero" },
      {
        name: "description",
        content:
          "The House of COMMODVS. Architectural, temperature-rated outerwear cut like tailoring, without the heritage markup. No arm patch, no bulky logo. The cut is the logo.",
      },
      { property: "og:title", content: "COMMODVS | Tailored for Sub-Zero" },
      {
        property: "og:description",
        content:
          "True luxury craft without the heritage markup. Accessible luxury outerwear, and COMMODVS Imperial above it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Cta({
  slug,
  children,
  className = "",
}: {
  slug: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link to="/shop/$slug" params={{ slug }} className={`cta ${className}`}>
      {children} <span aria-hidden>&gt;</span>
    </Link>
  );
}

function Home() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative h-[88svh] min-h-[560px] w-full overflow-hidden bg-stone"
        aria-label="COMMODVS signature outerwear campaign"
      >
        <img
          src={season}
          alt="Woman and man wearing long COMMODVS coats by the winter sea"
          width={1920}
          height={912}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
        />
        <div className="hero-scrim-bottom absolute inset-0" />
        <div className="relative flex h-full flex-col justify-end px-6 pb-14 text-paper md:px-[9vw] md:pb-20">
          <p className="eyebrow">The House of COMMODVS</p>
          <h1 className="display mt-4 max-w-3xl text-5xl md:text-6xl xl:text-7xl">
            Tailored for sub-zero.
          </h1>
          <p className="body-copy mt-5 max-w-md text-paper/90">
            Architectural outerwear with hyper-technical standards, cut to work over a suit or
            evening wear.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <Cta slug="women-outerwear">Shop Women</Cta>
            <Cta slug="men-outerwear">Shop Men</Cta>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="bg-ivory px-6 py-24 text-center md:py-36">
        <p className="eyebrow text-muted-foreground">True Luxury Craft</p>
        <h2 className="display mx-auto mt-6 max-w-3xl text-4xl md:text-6xl">
          Without the heritage markup.
        </h2>
        <p className="body-copy mx-auto mt-8 max-w-xl text-muted-foreground">
          COMMODVS is accessible luxury between the heritage houses and the high street. We strip
          away loud arm patches and bulky logos in favour of blazer-like silhouettes and technical
          cloth. Something special, made to be kept, priced for the craft rather than the name.
        </p>
        <p className="display mx-auto mt-10 max-w-xl text-2xl md:text-3xl">
          No patch. No bulky logo. The cut is the logo.
        </p>
      </section>

      {/* Split tiles */}
      <section
        className="grid gap-2 px-2 md:grid-cols-2 md:gap-3 md:px-3"
        aria-label="Shop outerwear"
      >
        {[
          {
            slug: "women-outerwear",
            label: "Women",
            line: "Long lines, high collars, room for evening wear.",
            image: tOuterwear,
            alt: "Woman wearing a long dark COMMODVS coat with a high collar",
          },
          {
            slug: "men-outerwear",
            label: "Men",
            line: "Overcoats cut like blazers, built like equipment.",
            image: heroImperial,
            alt: "Man wearing a long camel COMMODVS overcoat over a suit",
          },
        ].map((tile) => (
          <Link
            key={tile.slug}
            to="/shop/$slug"
            params={{ slug: tile.slug }}
            className="group relative block overflow-hidden bg-stone"
          >
            <img
              src={tile.image}
              alt={tile.alt}
              width={768}
              height={1024}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
            <span className="absolute bottom-0 left-0 p-7 text-paper md:p-10">
              <span className="eyebrow block">{tile.label}</span>
              <span className="display mt-2 block max-w-xs text-3xl">{tile.line}</span>
              <span className="cta mt-5">
                Discover Outerwear <span aria-hidden>&gt;</span>
              </span>
            </span>
          </Link>
        ))}
      </section>

      {/* Technical standard, dark panel */}
      <section className="mt-2 bg-ink text-paper md:mt-3">
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-20 md:px-[9vw] md:py-32">
            <p className="eyebrow text-paper/60">The Technical Standard</p>
            <h2 className="display mt-5 text-4xl md:text-6xl">
              Built for the street. Ventilated for the subway.
            </h2>
            <p className="body-copy mt-7 max-w-md text-paper/80">
              Canadian winter is two climates in one journey: sub-zero on the platform, heated air
              in the carriage. COMMODVS coats are designed for both.
            </p>
            <dl className="mt-12 space-y-7">
              {[
                [
                  "Windproof membrane",
                  "A technical barrier inside a tailored shell, so the silhouette stays architectural and the cold stays out.",
                ],
                [
                  "Sub-zero ratings, stated plainly",
                  "Every signature coat carries its temperature rating in the open. No vague promises of warmth.",
                ],
                [
                  "Breathable vents",
                  "Concealed ventilation for heated interiors and subway commutes, closed again in one motion at the door.",
                ],
                [
                  "Cut over tailoring",
                  "Room through the shoulder and body for a suit, a knit, or evening wear beneath.",
                ],
              ].map(([term, def]) => (
                <div key={term} className="border-t border-paper/15 pt-5">
                  <dt className="text-base font-normal">{term}</dt>
                  <dd className="body-copy mt-1 max-w-md text-paper/70">{def}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-12">
              <Cta slug="outerwear">Discover Signature Outerwear</Cta>
            </div>
          </div>
          <img
            src={heroImperial}
            alt="Man wearing a long camel COMMODVS overcoat over a suit in a marble hall"
            width={1920}
            height={1088}
            loading="lazy"
            className="h-full min-h-[480px] w-full object-cover object-[72%_center]"
          />
        </div>
      </section>

      {/* Signature silhouettes, labels below, no prices */}
      <section className="bg-ivory px-6 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <p className="eyebrow text-muted-foreground">Signature Silhouettes</p>
          <h2 className="display mt-4 max-w-2xl text-4xl md:text-5xl">
            Three coats. One standard.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {collections.house.tiles.map((tile) => (
              <Link
                key={tile.slug}
                to="/shop/$slug"
                params={{ slug: tile.slug }}
                className="group block"
              >
                <span className="block overflow-hidden bg-stone">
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

      {/* Layering wardrobe */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-24 md:px-16 md:py-32">
          <img
            src={editorial}
            alt="Woman wearing a cream COMMODVS cable knit and tailored trousers"
            width={1024}
            height={1280}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="max-w-md">
            <p className="eyebrow text-muted-foreground">The Layering Wardrobe</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">What the coat is worn over.</h2>
            <p className="body-copy mt-7 text-muted-foreground">
              Knitwear, tailoring and shirting designed as a system under the outerwear. Smaller in
              range, same discipline, nothing made for a single season.
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
              <Cta slug="layering">Discover the Wardrobe</Cta>
              <Cta slug="knitwear">Knitwear</Cta>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1600px] gap-2 px-2 pb-2 md:grid-cols-2 md:gap-3 md:px-3 md:pb-3">
          {[
            {
              slug: "tailoring",
              label: "Tailoring",
              image: tTailoring,
              alt: "Man wearing COMMODVS tailoring",
            },
            {
              slug: "knitwear",
              label: "Knitwear",
              image: tKnit,
              alt: "Woman wearing cream COMMODVS knitwear",
            },
          ].map((tile) => (
            <Link
              key={tile.slug}
              to="/shop/$slug"
              params={{ slug: tile.slug }}
              className="group relative block overflow-hidden bg-stone"
            >
              <img
                src={tile.image}
                alt={tile.alt}
                width={768}
                height={1024}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/20" />
              <span className="absolute bottom-0 left-0 p-7 text-paper md:p-10">
                <span className="display block text-3xl">{tile.label}</span>
                <span className="cta mt-4">
                  Discover <span aria-hidden>&gt;</span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Imperial world */}
      <section
        className="relative overflow-hidden bg-espresso text-paper"
        aria-label="COMMODVS Imperial"
      >
        <img
          src={heroImperial}
          alt=""
          aria-hidden
          width={1920}
          height={1088}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[75%_center] opacity-70"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative px-6 py-28 md:px-[9vw] md:py-40">
          <p className="eyebrow text-paper/70">The Ultra-Luxury Branch</p>
          <p className="mt-6 font-logo text-2xl font-semibold tracking-[0.2em] md:text-3xl">
            COMMODVS IMPERIAL
          </p>
          <h2 className="display mt-6 max-w-xl text-4xl md:text-6xl">
            The house, without restraint.
          </h2>
          <p className="body-copy mt-7 max-w-md text-paper/85">
            Imperial is a different experience. It is where COMMODVS is extra creative: sculptural
            coats, dense cashmere and Italian leather, in small numbers, at prices that reflect
            exactly what they are.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <Cta slug="imperial">Enter Imperial</Cta>
            <Cta slug="cashmere">Fine Cashmere</Cta>
          </div>
          <img
            src={tCashmere}
            alt="Man wearing a brown Imperial cashmere roll neck"
            width={768}
            height={1024}
            loading="lazy"
            className="mt-16 aspect-[4/5] w-full max-w-sm object-cover md:hidden"
          />
        </div>
      </section>

      {/* House philosophy */}
      <section className="bg-ivory px-6 py-24 text-center md:py-36">
        <p className="eyebrow text-muted-foreground">The House of COMMODVS</p>
        <h2 className="display mx-auto mt-6 max-w-3xl text-4xl md:text-6xl">
          Accessible luxury, made special.
        </h2>
        <p className="body-copy mx-auto mt-8 max-w-xl text-muted-foreground">
          Between the heritage houses and fast fashion there is a quieter standard: true craft,
          technical intelligence, and prices that pay for the garment rather than the mythology.
          That is the house we are building, from Canada, for winters that mean it.
        </p>
        <Link to="/house/$slug" params={{ slug: "philosophy" }} className="cta mt-10">
          Our Philosophy <span aria-hidden>&gt;</span>
        </Link>
      </section>

      {/* Services strip */}
      <section className="border-t border-border bg-paper">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-16 md:grid-cols-3 md:px-16 md:py-20">
          {[
            {
              title: "Temperature Guidance",
              copy: "Ratings stated plainly on every signature coat, so the choice is informed rather than guessed.",
              slug: "faqs",
              cta: "Read the FAQs",
            },
            {
              title: "Made to Be Kept",
              copy: "The house standard is longevity over seasons. Care and repair guidance will be published with the first collection.",
              slug: "philosophy",
              cta: "The House Standard",
            },
            {
              title: "Client Service",
              copy: "Questions on fit, layering or Imperial pieces. The house replies personally while the preview is open.",
              slug: "contact",
              cta: "Contact the House",
            },
          ].map((service) => (
            <div key={service.title}>
              <h3 className="text-base font-normal">{service.title}</h3>
              <p className="body-copy mt-3 max-w-sm text-muted-foreground">{service.copy}</p>
              <Link to="/house/$slug" params={{ slug: service.slug }} className="cta mt-5">
                {service.cta} <span aria-hidden>&gt;</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
