import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatCAD, searchCatalog } from "@/data/catalog";
import { useStore } from "@/lib/store";

const suggestions = ["Polo", "Cashmere", "Knit", "Leather", "Blazer"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!searchOpen) return;
    ref.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [searchOpen, setSearchOpen]);
  if (!searchOpen) return null;
  const results = searchCatalog(q);
  const close = () => { setSearchOpen(false); setQ(""); };
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ivory animate-fade-soft" role="dialog" aria-modal="true" aria-label="Search">
      <div className="mx-auto max-w-5xl px-6 py-8 md:py-14">
        <div className="flex justify-end"><button aria-label="Close search" onClick={close}><X className="h-6 w-6" strokeWidth={1} /></button></div>
        <label htmlFor="site-search" className="eyebrow text-muted-foreground">Search COMMODVS</label>
        <input id="site-search" ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="What are you looking for?"
          className="mt-4 w-full border-b border-ink bg-transparent pb-4 font-serif text-3xl font-light outline-none placeholder:text-muted-foreground md:text-5xl" />
        {!q && (
          <div className="mt-8 flex flex-wrap gap-3">
            {suggestions.map((s) => <button key={s} onClick={() => setQ(s)} className="border border-input px-4 py-2 text-xs tracking-widest hover:border-ink">{s}</button>)}
          </div>
        )}
        {q && (
          <div className="mt-10">
            <p className="eyebrow mb-6">{results.length} {results.length === 1 ? "Result" : "Results"}</p>
            {results.length === 0 ? <p className="text-sm text-muted-foreground">No pieces match "{q}".</p> : (
              <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link to="/product/$id" params={{ id: p.id }} onClick={close} className="block">
                      <img src={p.images[0]} alt={p.name} width={768} height={960} className="aspect-[4/5] w-full object-cover" />
                      <p className="mt-3 text-[0.8rem]">{p.name}</p>
                      <p className="text-[0.75rem] text-muted-foreground">{formatCAD(p.price)} · {p.collection === "house" ? "COMMODVS" : "COMMODVS Imperial"}</p>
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
