import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { MainNavigation, MenuDestination } from "./MainNavigation";
import { megaMenus, navItems } from "@/data/navigation";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { campaignOverlapsHeader } from "@/lib/campaign-header";

export function Header() {
  const { count, setCartOpen, setSearchOpen } = useStore();
  const path = useLocation({ select: location => location.pathname });
  const home = path === "/";
  const [overHero, setOverHero] = useState(home);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => { setMobileOpen(false); setExpanded(null); }, [path]);
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    const measure = () => {
      const hero = document.querySelector<HTMLElement>("[data-header-campaign]");
      document.documentElement.style.setProperty("--header-height", `${header.getBoundingClientRect().height}px`);
      const rect = hero?.getBoundingClientRect();
      setOverHero(home && Boolean(rect && campaignOverlapsHeader(rect.top, rect.bottom, header.getBoundingClientRect().bottom)));
    };
    const start = () => {
      measure();
      const hero = document.querySelector("[data-header-campaign]");
      if (hero) { observer = new IntersectionObserver(measure, { threshold: [0, 1] }); observer.observe(hero); }
    };
    frame = requestAnimationFrame(start);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    const resize = new ResizeObserver(measure); resize.observe(header);
    return () => { cancelAnimationFrame(frame); observer?.disconnect(); resize.disconnect(); window.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [home, path]);
  const transparent = home && overHero && !menuOpen;
  const close = () => setMobileOpen(false);
  return (
    <header ref={ref} data-appearance={transparent ? "campaign" : "solid"} className={`house-header sticky top-0 z-40 ${transparent ? "bg-transparent text-paper" : "house-header-solid bg-ivory text-ink"}`}>
      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-3 pt-4 pb-3 md:px-10 md:pt-6">
        <div className="flex items-center gap-1 md:gap-3">
          <Button variant="house" size="icon" className="md:hidden" aria-label="Open menu" title="Open menu" onClick={() => setMobileOpen(true)}><Menu strokeWidth={1.25} /></Button>
          <Button variant="house" size="icon" aria-label="Search" title="Search" onClick={() => setSearchOpen(true)}><Search strokeWidth={1.25} /></Button>
          <span className="nav-link hidden lg:inline" aria-hidden>Search</span>
        </div>
        <Link to="/" className="justify-self-center" aria-label="COMMODVS home"><Logo inverted={transparent} /></Link>
        <div className="flex items-center justify-end gap-1 md:gap-4">
          <Button asChild variant="house" size="icon" className="hidden sm:inline-flex"><Link to="/account" aria-label="Account" title="Account"><User strokeWidth={1.25} /></Link></Button>
          <Button variant="house" size="icon" aria-label={`Shopping bag, ${count} items`} title="Shopping bag" onClick={() => setCartOpen(true)} className="relative"><ShoppingBag strokeWidth={1.25} />{count > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[0.55rem] text-paper">{count}</span>}</Button>
        </div>
      </div>
      <MainNavigation open={menuOpen} onOpenChange={setMenuOpen} />
      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="mobile-house-menu fixed inset-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 bg-ivory p-0 text-ink sm:max-w-none [&>button]:hidden">
          <DialogTitle className="sr-only">COMMODVS navigation</DialogTitle>
          <div className="sticky top-0 z-10 flex items-center justify-between bg-ivory px-5 py-5"><Link to="/" onClick={close} aria-label="COMMODVS home"><Logo size="sm" /></Link><Button variant="house" size="icon" aria-label="Close menu" onClick={close}><X strokeWidth={1.25} /></Button></div>
          <nav aria-label="Mobile" className="px-6 pb-10">
            {navItems.map(item => {
              const menu = megaMenus[item.slug];
              return <div key={item.slug} className="border-b border-border">
                {menu ? <>
                  <Button variant="house" className="flex h-auto w-full justify-between px-0 py-5 font-serif text-3xl font-light" aria-expanded={expanded === item.slug} aria-controls={`mobile-${item.slug}`} onClick={() => setExpanded(expanded === item.slug ? null : item.slug)}>{item.label.charAt(0) + item.label.slice(1).toLowerCase()}<ChevronDown className={expanded === item.slug ? "rotate-180" : ""} strokeWidth={1.25} /></Button>
                  {expanded === item.slug && <div id={`mobile-${item.slug}`} className="pb-7"><Link to="/shop/$slug" params={{ slug: item.slug }} onClick={close} className="link-underline mb-7 inline-block">Shop All {item.label}</Link>{menu.groups.map(group => <div key={group.title} className="mb-8"><h2 className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">{group.title}</h2><ul>{group.links.map(link => <li key={link.slug}><MenuDestination link={link} onClick={close} className="block py-3 text-[1.05rem]" /></li>)}</ul></div>)}<img src={menu.image} alt={menu.caption} width={768} height={1024} className="aspect-[4/3] w-full object-cover" /></div>}
                </> : <Link to="/shop/$slug" params={{ slug: item.slug }} onClick={close} className="block py-5 font-serif text-3xl font-light">{item.label.charAt(0) + item.label.slice(1).toLowerCase()}</Link>}
              </div>;
            })}
            <Link to="/account" onClick={close} className="nav-link mt-8 inline-flex items-center gap-3"><User size={16} strokeWidth={1.25} />Account</Link>
          </nav>
        </DialogContent>
      </Dialog>
    </header>
  );
}
