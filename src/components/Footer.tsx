import { Link } from "@tanstack/react-router";
import { Newsletter } from "./Newsletter";

const shop: [string, string][] = [
  ["New In", "new-in"],
  ["Women", "women"],
  ["Men", "men"],
  ["Signature Outerwear", "outerwear"],
  ["The Layering Wardrobe", "layering"],
  ["COMMODVS Imperial", "imperial"],
];
const house: [string, string][] = [
  ["Our Story", "our-story"],
  ["Our Philosophy", "philosophy"],
  ["Editorial and Campaigns", "journal"],
];
const care: [string, string][] = [
  ["Client Service", "contact"],
  ["Shipping and Delivery", "shipping"],
  ["Returns", "returns"],
  ["FAQs", "faqs"],
];
const legal: [string, string][] = [
  ["Privacy Policy", "privacy"],
  ["Terms of Service", "terms"],
  ["Accessibility", "accessibility"],
];

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 text-base font-normal">{title}</h3>
      <ul className="space-y-3 text-sm text-paper/70">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-6 pt-20 md:px-16 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_2fr]">
          <Newsletter />
          <div className="grid grid-cols-2 gap-10 md:grid-cols-3">
            <Col title="Shop">
              {shop.map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    to="/shop/$slug"
                    params={{ slug }}
                    className="underline-offset-4 hover:text-paper hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </Col>
            <Col title="The House">
              {house.map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    to="/house/$slug"
                    params={{ slug }}
                    className="underline-offset-4 hover:text-paper hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </Col>
            <Col title="Client Care">
              {care.map(([label, slug]) => (
                <li key={slug}>
                  <Link
                    to="/house/$slug"
                    params={{ slug }}
                    className="underline-offset-4 hover:text-paper hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </Col>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-paper/15 pt-8 text-sm text-paper/70 md:flex-row md:items-center md:justify-between">
          <p>Canada | English | CAD</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {legal.map(([label, slug]) => (
              <li key={slug}>
                <Link
                  to="/house/$slug"
                  params={{ slug }}
                  className="underline-offset-4 hover:text-paper hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/pre-rebuild"
                className="underline-offset-4 hover:text-paper hover:underline"
              >
                Pre-rebuild archive
              </Link>
            </li>
            <li>
              <Link
                to="/sample-quicksand"
                className="underline-offset-4 hover:text-paper hover:underline"
              >
                Sample homepage (Quicksand)
              </Link>
            </li>
          </ul>
        </div>

        <div className="pt-14 [container-type:inline-size]" aria-hidden>
          <p className="whitespace-nowrap font-logo text-[clamp(2.5rem,14cqw,13rem)] font-semibold leading-[0.95] tracking-[0.04em] text-paper">
            COMMODVS
          </p>
        </div>
        <p className="pb-8 pt-6 text-xs text-paper/50">
          © {new Date().getFullYear()} The House of COMMODVS. Preview site, prices and
          specifications are illustrative.
        </p>
      </div>
    </footer>
  );
}
