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

The original site was created with Lovable and imported into this repository
on 2026-12-09. This repository is the working repo and deploys to GitHub
Pages on every push to `main`. Lovable itself syncs to a separate private
repository, so Lovable edits do not appear here until they are copied across.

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
