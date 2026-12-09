import { Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { megaMenus, navItems, type MenuLink } from "@/data/navigation";
export { navItems } from "@/data/navigation";

export function MenuDestination({ link, onClick, className }: { link: MenuLink; onClick?: () => void; className?: string }) {
  return link.house
    ? <Link to="/house/$slug" params={{ slug: link.slug }} onClick={onClick} className={className}>{link.label}</Link>
    : <Link to="/shop/$slug" params={{ slug: link.slug }} onClick={onClick} className={className}>{link.label}</Link>;
}

export function MainNavigation({ open, onOpenChange }: { open: string | null; onOpenChange: (slug: string | null) => void }) {
  const path = useLocation({ select: location => location.pathname });
  useEffect(() => { onOpenChange(null); }, [path]);
  const menu = open ? megaMenus[open] : undefined;
  return (
    <nav aria-label="Primary" className="relative hidden md:block" onMouseLeave={() => onOpenChange(null)} onKeyDown={e => { if (e.key === "Escape") onOpenChange(null); }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) onOpenChange(null); }}>
      <ul className="flex justify-center gap-10 pb-4">
        {navItems.map(item => <li key={item.slug} onMouseEnter={() => onOpenChange(megaMenus[item.slug] ? item.slug : null)} onFocus={() => onOpenChange(megaMenus[item.slug] ? item.slug : null)}>
          <Link to="/shop/$slug" params={{ slug: item.slug }} onClick={() => onOpenChange(null)} className={`nav-link py-2 transition-opacity hover:opacity-70 ${item.slug === "imperial" ? "font-semibold" : ""}`} aria-expanded={megaMenus[item.slug] ? open === item.slug : undefined} aria-controls={megaMenus[item.slug] ? `mega-${item.slug}` : undefined} activeProps={{ className: "underline underline-offset-8" }}>{item.label}</Link>
        </li>)}
      </ul>
      {menu && <div id={`mega-${open}`} className="mega-enter absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-border bg-ivory text-ink">
        <div className="mega-layout mx-auto max-w-[1600px] px-6 py-10 md:px-10 xl:px-12">
          <div className="mega-groups">
            {menu.groups.map(group => <div key={group.title} className={group.title === "THE HOUSE" ? "mega-group-house" : ""}>
              <h2 className="mb-4 text-[0.8rem] font-medium uppercase tracking-[0.2em]">{group.title}</h2>
              <ul className="space-y-3">{group.links.map(link => <li key={link.slug}><MenuDestination link={link} onClick={() => onOpenChange(null)} className="block text-[1rem] leading-snug underline-offset-4 hover:underline" /></li>)}</ul>
            </div>)}
          </div>
          <div className="mega-image"><img src={menu.image} alt={menu.caption} width={768} height={1024} className="aspect-[3/4] w-full object-cover" /><p className="eyebrow mt-4">{menu.caption}</p></div>
        </div>
      </div>}
    </nav>
  );
}
