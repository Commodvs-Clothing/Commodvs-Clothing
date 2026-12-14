import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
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

/**
 * Desktop mega menu. Hover fix: the nav, list, items and links all stretch
 * the full 72px header height, so there is no dead strip between a nav
 * label and the panel below it (the panel sits flush at top-full of the
 * header bar). A short close delay adds hover intent, so a slightly
 * diagonal mouse path toward the panel does not dismiss it. Keyboard:
 * focus opens, Escape closes, focus leaving the nav closes. Clicking a
 * label navigates to that collection as before.
 */
export function MainNavigation({
  open,
  onOpenChange,
}: {
  open: string | null;
  onOpenChange: (slug: string | null) => void;
}) {
  const path = useLocation({ select: (location) => location.pathname });
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => onOpenChange(null), 300);
  };
  const openMenu = (slug: string) => {
    cancelClose();
    onOpenChange(megaMenus[slug] ? slug : null);
  };

  useEffect(() => {
    onOpenChange(null);
  }, [path, onOpenChange]);
  useEffect(() => cancelClose, []);

  const menu = open ? megaMenus[open] : undefined;
  return (
    <nav
      aria-label="Primary"
      className="hidden h-full xl:block"
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onOpenChange(null);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) onOpenChange(null);
      }}
    >
      <ul className="flex h-full items-stretch gap-6 2xl:gap-8">
        {navItems.map((item) => (
          <li
            key={item.slug}
            className="flex"
            onMouseEnter={() => openMenu(item.slug)}
            onFocus={() => openMenu(item.slug)}
          >
            <Link
              to="/shop/$slug"
              params={{ slug: item.slug }}
              onClick={() => onOpenChange(null)}
              className="nav-link flex items-center whitespace-nowrap px-0.5 underline-offset-8 hover:underline"
              aria-haspopup={megaMenus[item.slug] ? true : undefined}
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
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="mega-layout mx-auto max-w-[1600px] px-10 py-10 xl:px-16">
            <div className="mega-groups">
              {menu.groups.map((group) => (
                <div key={group.title}>
                  <h2 className="mb-4 text-sm font-semibold tracking-[0.01em] text-ink">
                    {group.title}
                  </h2>
                  <ul className="space-y-2.5">
                    {group.links.map((link) => (
                      <li key={`${link.slug}-${link.label}`}>
                        <MenuDestination
                          link={link}
                          onClick={() => onOpenChange(null)}
                          className="block text-sm leading-snug text-ink/80 underline-offset-4 hover:text-ink hover:underline"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              to="/shop/$slug"
              params={{ slug: menu.featuredSlug }}
              onClick={() => onOpenChange(null)}
              className="mega-image group block"
            >
              <img
                src={menu.image}
                alt={menu.alt}
                width={768}
                height={1024}
                className="aspect-[3/4] w-full object-cover"
              />
              <p className="mt-3.5 text-sm font-medium underline-offset-4 group-hover:underline">
                {menu.caption} <span aria-hidden>&gt;</span>
              </p>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
