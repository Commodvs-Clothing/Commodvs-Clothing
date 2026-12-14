import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { MainNavigation, MenuDestination } from "./MainNavigation";
import { megaMenus, navItems } from "@/data/navigation";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

/**
 * Navigation left, wordmark centred, client service and thin icons right.
 * On the homepage the header sits transparent over the hero video with
 * white type; once the visitor scrolls past the hero (or opens a
 * dropdown) it becomes the solid white bar with black type. Every other
 * page keeps the white bar. Hides on scroll down past the hero, returns
 * on scroll up.
 */
export function Header() {
  const { count, setCartOpen, setSearchOpen } = useStore();
  const path = useLocation({ select: (location) => location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const lastY = useRef(0);
  // Derive home from the real URL, not only the router: deep links hydrate
  // from the prerendered home shell, where router pathname can lag.
  const [urlPath, setUrlPath] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : path,
  );
  useEffect(() => {
    const sync = () =>
      setUrlPath((prev) => (prev === window.location.pathname ? prev : window.location.pathname));
    sync();
    window.addEventListener("popstate", sync);
    document.addEventListener("click", sync, true);
    // Shell hydration can rewrite the URL after mount without a router
    // pathname change, so keep checking cheaply.
    const timer = window.setInterval(sync, 400);
    return () => {
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", sync, true);
      window.clearInterval(timer);
    };
  }, [path]);
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const routePath = base && urlPath.startsWith(base) ? urlPath.slice(base.length) || "/" : urlPath;
  const isHome = routePath === "/";
  const overlay = isHome && !pastHero && !menuOpen && !mobileOpen;

  const onMenuChange = useCallback((slug: string | null) => setMenuOpen(slug), []);
  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    setMobileOpen(false);
    setExpanded(null);
    setHidden(false);
    setPastHero(false);
  }, [path]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroEnd = isHome ? window.innerHeight * 0.72 : 160;
      setPastHero(y > heroEnd);
      setHidden(y > heroEnd + 80 && y > lastY.current + 4 && !menuOpen && !mobileOpen);
      if (y < lastY.current - 4 || y <= heroEnd + 80) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen, mobileOpen, isHome]);

  return (
    <header
      data-header-overlay={overlay || undefined}
      className={`house-header sticky top-0 z-40 transition-colors duration-500 ${
        isHome ? "-mb-[72px]" : ""
      } ${
        overlay
          ? "bg-transparent text-paper shadow-none"
          : "bg-paper text-ink shadow-[0_1px_0_var(--border)]"
      } ${hidden ? "house-header-hidden" : ""}`}
    >
      <div className="relative mx-auto grid h-[72px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-10">
        <div className="flex h-full items-center gap-2">
          <Button
            variant="house"
            size="icon"
            className="xl:hidden"
            aria-label="Open menu"
            title="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu strokeWidth={1.25} />
          </Button>
          <MainNavigation open={menuOpen} onOpenChange={onMenuChange} />
        </div>
        <Link to="/" className="justify-self-center" aria-label="COMMODVS home">
          <Logo inverted={overlay} />
        </Link>
        <div className="flex items-center justify-end gap-1 md:gap-3">
          <Link
            to="/house/$slug"
            params={{ slug: "contact" }}
            className="nav-link mr-2 hidden whitespace-nowrap underline-offset-8 hover:underline xl:inline"
          >
            Client Service
          </Link>
          <Button
            variant="house"
            size="icon"
            aria-label="Search"
            title="Search"
            onClick={() => setSearchOpen(true)}
          >
            <Search strokeWidth={1.25} />
          </Button>
          <Button asChild variant="house" size="icon" className="hidden sm:inline-flex">
            <Link to="/account" aria-label="Account" title="Account">
              <User strokeWidth={1.25} />
            </Link>
          </Button>
          <Button
            variant="house"
            size="icon"
            aria-label={`Shopping bag, ${count} items`}
            title="Shopping bag"
            onClick={() => setCartOpen(true)}
            className="relative"
          >
            <ShoppingBag strokeWidth={1.25} />
            {count > 0 && (
              <span
                className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[0.625rem] ${
                  overlay ? "bg-paper text-ink" : "bg-ink text-paper"
                }`}
              >
                {count}
              </span>
            )}
          </Button>
        </div>
      </div>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="mobile-house-menu fixed inset-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 bg-paper p-0 text-ink sm:max-w-none [&>button]:hidden">
          <DialogTitle className="sr-only">COMMODVS navigation</DialogTitle>
          <div className="sticky top-0 z-10 flex items-center justify-between bg-paper px-5 py-4">
            <Link to="/" onClick={close} aria-label="COMMODVS home">
              <Logo size="sm" />
            </Link>
            <Button variant="house" size="icon" aria-label="Close menu" onClick={close}>
              <X strokeWidth={1.25} />
            </Button>
          </div>
          <nav aria-label="Mobile" className="px-6 pb-12">
            {navItems.map((item) => {
              const menu = megaMenus[item.slug];
              return (
                <div key={item.slug} className="border-b border-border">
                  {menu ? (
                    <>
                      <Button
                        variant="house"
                        className="flex h-auto w-full justify-between px-0 py-5 text-left text-2xl font-normal"
                        aria-expanded={expanded === item.slug}
                        aria-controls={`mobile-${item.slug}`}
                        onClick={() => setExpanded(expanded === item.slug ? null : item.slug)}
                      >
                        {item.label}
                        <ChevronDown
                          className={expanded === item.slug ? "rotate-180" : ""}
                          strokeWidth={1.25}
                        />
                      </Button>
                      {expanded === item.slug && (
                        <div id={`mobile-${item.slug}`} className="pb-7">
                          <Link
                            to="/shop/$slug"
                            params={{ slug: item.slug }}
                            onClick={close}
                            className="cta mb-7"
                          >
                            Shop All {item.label} <span aria-hidden>&gt;</span>
                          </Link>
                          {menu.groups.map((group) => (
                            <div key={group.title} className="mb-8">
                              <h2 className="mb-3 text-sm font-semibold tracking-[0.01em] text-ink">
                                {group.title}
                              </h2>
                              <ul>
                                {group.links.map((link) => (
                                  <li key={`${link.slug}-${link.label}`}>
                                    <MenuDestination
                                      link={link}
                                      onClick={close}
                                      className="block py-2 text-[0.9375rem] text-ink/80"
                                    />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          <img
                            src={menu.image}
                            alt={menu.alt}
                            width={768}
                            height={1024}
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to="/shop/$slug"
                      params={{ slug: item.slug }}
                      onClick={close}
                      className="block py-5 text-2xl font-normal"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
            <div className="mt-8 flex flex-col gap-4">
              <Link
                to="/shop/$slug"
                params={{ slug: "new-in" }}
                onClick={close}
                className="text-base"
              >
                New In
              </Link>
              <Link
                to="/house/$slug"
                params={{ slug: "philosophy" }}
                onClick={close}
                className="text-base"
              >
                The House
              </Link>
              <Link
                to="/house/$slug"
                params={{ slug: "contact" }}
                onClick={close}
                className="text-base"
              >
                Client Service
              </Link>
              <Link
                to="/account"
                onClick={close}
                className="inline-flex items-center gap-3 text-base"
              >
                <User size={16} strokeWidth={1.25} />
                Account
              </Link>
            </div>
          </nav>
        </DialogContent>
      </Dialog>
    </header>
  );
}
