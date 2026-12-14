import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { catalog, collections, formatCAD } from "@/data/catalog";
import editorial from "@/assets/editorial-house.jpg";
import heroImperial from "@/assets/hero-imperial.jpg";
import heroVideo from "@/assets/hero.mp4";
import heroPoster from "@/assets/hero-poster.jpg";
import tCashmere from "@/assets/t-cashmere.jpg";
import tKnit from "@/assets/t-knit.jpg";
import tOuterwear from "@/assets/t-outerwear.jpg";
import tTailoring from "@/assets/t-tailoring.jpg";
import tLeather from "@/assets/t-leather.jpg";

/**
 * The COMMODVS homepage sections. Editorial tiles and philosophy, plus
 * the rolling product rail under True Luxury Craft (the one place prices
 * show on the homepage).
 */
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

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      video.removeAttribute("autoplay");
    } else {
      video.play().catch(() => undefined);
    }
  }, []);
  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={heroVideo}
      poster={heroPoster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      tabIndex={-1}
    />
  );
}

const rollingIds = [
  "cl-column-coat",
  "cl-atelier-overcoat",
  "cl-heavyweight-tee",
  "cl-chunky-crew-sweater",
  "cl-belted-storm-coat",
  "cl-heavyweight-hoodie",
  "cl-tailored-shell",
  "cl-winter-boot",
  "cl-court-sneaker",
  "cl-knit-dress",
];

/**
 * Slowly rolling product rail under the manifesto. Infinite loop, pauses
 * on hover or keyboard focus, static scrollable row under reduced motion.
 * Prices show here by design; the rest of the homepage stays price-free.
 */
function RollingProducts() {
  const items = rollingIds
    .map((id) => catalog.house.find((p) => p.id === id))
    .filter((p) => p !== undefined);
  return (
    <div className="product-marquee mt-16 overflow-hidden" aria-label="Selected pieces">
      <div className="product-marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
            {items.map((product) => (
              <li key={`${copy}-${product.id}`} className="w-[240px] shrink-0 px-3 md:w-[300px]">
                <Link
                  to="/product/$id"
                  params={{ id: product.id }}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="group block text-left"
                >
                  <span className="block overflow-hidden bg-stone">
                    <img
                      src={product.images[0]}
                      alt={copy === 1 ? "" : product.imageAlt}
                      width={768}
                      height={1024}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 block text-[0.9375rem] font-normal">{product.name}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {formatCAD(product.price)} CAD
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function HomepageContent() {
  return (
    <>
      {/* Hero */}
      <section
        className="hero-fullscreen relative w-full overflow-hidden bg-ink"
        aria-label="COMMODVS signature outerwear campaign"
      >
        <HeroVideo />
        <div className="absolute inset-0 bg-ink/25" />
        <div className="hero-scrim-bottom absolute inset-0" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 pt-[calc(72px+12dvh)] text-center text-paper">
          <p className="eyebrow">The House of COMMODVS</p>
          <h1 className="display mt-4 max-w-3xl text-5xl md:text-6xl xl:text-7xl">
            Tailored for sub-zero.
          </h1>
          <p className="body-copy mx-auto mt-5 max-w-md text-paper/90">
            Architectural silhouettes, technical warmth, no patch and no bulky logo. The cut is
            the logo.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-x-10">
            <Cta slug="women-outerwear">Shop Women</Cta>
            <Cta slug="men-outerwear">Shop Men</Cta>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="bg-ivory py-24 text-center md:py-32">
        <div className="px-6">
          <p className="eyebrow text-muted-foreground">True Luxury Craft</p>
          <h2 className="display mx-auto mt-6 max-w-3xl text-4xl md:text-6xl">
            Without the heritage markup.
          </h2>
        </div>
        <RollingProducts />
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

      {/* Ready to wear */}
      <section className="border-t border-border bg-paper">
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
            <p className="eyebrow text-muted-foreground">Ready-to-Wear, All Season</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">Essentials, elevated.</h2>
            <p className="body-copy mt-7 text-muted-foreground">
              Heavy cotton, dense knits, relaxed cuts. A t-shirt with presence, a hoodie with
              structure, a trouser that holds its line. Basics, built to be felt in the hand. The
              heavyweight tee is loose and thick, with a quiet COMMODVS shade at the chest.
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
              <Cta slug="women-ready-to-wear">Women's Ready-to-Wear</Cta>
              <Cta slug="men-ready-to-wear">Men's Ready-to-Wear</Cta>
              <Cta slug="tshirts">The Heavyweight Tee</Cta>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-[1600px] gap-2 px-2 pb-2 md:grid-cols-2 md:gap-3 md:px-3 md:pb-3">
          {[
            {
              slug: "tshirts",
              label: "T-Shirts",
              image: tTailoring,
              alt: "Man wearing COMMODVS tailoring",
            },
            {
              slug: "sweaters",
              label: "Sweaters",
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

      {/* Shoes */}
      <section className="border-t border-border bg-ivory">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-24 md:px-16 md:py-32">
          <div className="max-w-md">
            <p className="eyebrow text-muted-foreground">Shoes</p>
            <h2 className="display mt-5 text-4xl md:text-5xl">Finished to the same standard.</h2>
            <p className="body-copy mt-7 text-muted-foreground">
              Boots, sneakers, loafers and runners, made with the same weight and restraint as the
              coats above them.
            </p>
            <div className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
              <Cta slug="women-shoes">Women's Shoes</Cta>
              <Cta slug="men-shoes">Men's Shoes</Cta>
              
            </div>
          </div>
          <img
            src={tLeather}
            alt="COMMODVS leather goods in espresso tones"
            width={1024}
            height={1280}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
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
          One-of-a-kind pieces from $300 to $1,500. Outerwear leads, and everything under it,
          beside it and beneath it is held to the same standard, in every season. True luxury
          craft, without the heritage markup.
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
              copy: "Questions on fit, sizing or Imperial pieces. The house replies personally while the preview is open.",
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
