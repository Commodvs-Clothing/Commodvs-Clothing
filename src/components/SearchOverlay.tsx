import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatCAD, searchCatalog } from "@/data/catalog";
import { useStore } from "@/lib/store";
import { useOverlay } from "@/lib/use-overlay";

const suggestions = ["Coat", "Outerwear", "Women", "Men", "Cashmere", "Imperial"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setSearchOpen(false);
    setQ("");
  }, [setSearchOpen]);

  // Clear the query consistently, however the overlay was closed.
  useEffect(() => {
    if (!searchOpen) setQ("");
  }, [searchOpen]);

  useOverlay(searchOpen, close, panelRef, inputRef);
  if (!searchOpen) return null;
  const results = searchCatalog(q);
  return (
    <div
      ref={panelRef}
      className="animate-fade-soft fixed inset-0 z-50 overflow-y-auto bg-ivory"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div className="mx-auto max-w-5xl px-6 py-8 md:py-14">
        <div className="flex justify-end">
          <button aria-label="Close search" onClick={close}>
            <X className="h-6 w-6" strokeWidth={1} />
          </button>
        </div>
        <label htmlFor="site-search" className="eyebrow text-muted-foreground">
          Search COMMODVS
        </label>
        <input
          id="site-search"
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="What are you looking for?"
          className="display mt-4 w-full border-b border-ink bg-transparent pb-4 text-3xl outline-none placeholder:text-muted-foreground md:text-5xl"
        />
        {!q && (
          <div className="mt-8 flex flex-wrap gap-3">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setQ(s)}
                className="border border-input px-4 py-2 text-sm hover:border-ink"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {q && (
          <div className="mt-10">
            <p className="eyebrow mb-6">
              {results.length} {results.length === 1 ? "Result" : "Results"}
            </p>
            {results.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No pieces match &ldquo;{q}&rdquo;. Try &ldquo;coat&rdquo; or
                &ldquo;outerwear&rdquo;.
              </p>
            ) : (
              <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link to="/product/$id" params={{ id: p.id }} onClick={close} className="block">
                      <img
                        src={p.images[0]}
                        alt={p.imageAlt}
                        width={768}
                        height={960}
                        className="aspect-[4/5] w-full object-cover"
                      />
                      <p className="mt-3 text-sm">{p.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatCAD(p.price)} CAD ·{" "}
                        {p.collection === "house" ? "COMMODVS" : "COMMODVS Imperial"}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
