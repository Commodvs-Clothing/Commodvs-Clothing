# COMMODVS

The House of COMMODVS. Architectural, temperature-rated outerwear cut like
tailoring, without the heritage markup. No arm patch, no bulky logo. The cut
is the logo.

COMMODVS is accessible luxury from $300 to $1,500, outerwear-led, with a
layering wardrobe designed to sit under the coats. COMMODVS Imperial is the
ultra-luxury branch above it: extra creative, very expensive, and a different
experience by design.

Live preview: https://commodvs-clothing.github.io/Commodvs-Clothing/
Pre-rebuild archive: https://commodvs-clothing.github.io/Commodvs-Clothing/pre-rebuild

## Status

Preview only. Checkout, accounts and the mailing list are not connected, and
prices and specifications in the catalogue are illustrative placeholders for
the house to confirm before launch.

This repository is the working repo and the sole source of truth for the
site. It deploys to GitHub Pages on every push to `main`. The build is
standalone: Vite plugins are wired directly in `vite.config.ts` with no
vendor config wrapper.

## Development

TanStack Start, React 19, Vite, Tailwind CSS 4, Bun.

```sh
bun install
bun run dev
bun run test
```

Static Pages build, matching CI:

```sh
COMMODVS_SPA=1 COMMODVS_BASE=/Commodvs-Clothing/ bun run build
```
