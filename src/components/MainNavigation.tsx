import { Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { megaMenus, navItems, type MenuLink } from "@/data/navigation";

export function MenuDestination({
  link,
  onClick,
  className,
}: {
  link: MenuLink;
  onClick?: () => void;
  className?: string;
}) {
  return link.house ? (
    <Link to="/house/$slug" params={{ slug: link.slug }} onClick={onClick} className={className}>
      {link.label}
    </Link>
  ) : (
    <Link to="/shop/$slug" params={{ slug: link.slug }} onClick={onClick} className={className}>
      {link.label}
    </Link>
  );
}

export function MainNavigation({
  open,
  onOpenChange,
}: {
  open: string | null;
  onOpenChange: (slug: string | null) => void;
}) {
  const path = useLocation({ select: (location) => location.pathname });
  useEffect(() => {
    onOpenChange(null);
  }, [path, onOpenChange]);
  const menu = open ? megaMenus[open] : undefined;
  return (
    <nav
      aria-label="Primary"
      className="hidden lg:block"
      onMouseLeave={() => onOpenChange(null)}
      onKeyDown={(e) => {
        if (e.key === "Escape") onOpenChange(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onOpenChange(null);
      }}
    >
      <ul className="flex items-center gap-8">
        {navItems.map((item) => (
          <li
            key={item.slug}
            onMouseEnter={() => onOpenChange(megaMenus[item.slug] ? item.slug : null)}
            onFocus={() => onOpenChange(megaMenus[item.slug] ? item.slug : null)}
          >
            <Link
              to="/shop/$slug"
              params={{ slug: item.slug }}
              onClick={() => onOpenChange(null)}
              className="nav-link whitespace-nowrap py-2 underline-offset-8 hover:underline"
              aria-expanded={megaMenus[item.slug] ? open === item.slug : undefined}
              aria-controls={megaMenus[item.slug] ? `mega-${item.slug}` : undefined}
              activeProps={{ className: "underline" }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      {menu && (
        <div
          id={`mega-${open}`}
          className="mega-enter absolute inset-x-0 top-full border-t border-border bg-ivory text-ink shadow-[0_24px_40px_rgba(17,17,17,0.06)]"
        >
          <div className="mega-layout mx-auto max-w-[1600px] px-10 py-12 xl:px-16">
            <div className="mega-groups">
              {menu.groups.map((group) => (
                <div key={group.title}>
                  <h2 className="mb-5 text-[0.9375rem] font-normal text-muted-foreground">
                    {group.title}
                  </h2>
                  <ul className="space-y-3">
                    {group.links.map((link) => (
                      <li key={`${link.slug}-${link.label}`}>
                        <MenuDestination
                          link={link}
                          onClick={() => onOpenChange(null)}
                          className="block text-[0.9375rem] leading-snug underline-offset-4 hover:underline"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mega-image">
              <img
                src={menu.image}
                alt={menu.alt}
                width={768}
                height={1024}
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-4 text-[0.9375rem]">{menu.caption}</p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
