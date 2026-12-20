# COMMODVS house rules

- This repository is the working repo and deploys to GitHub Pages on push to
  `main`: the workflow builds the SPA snapshot and publishes it to the
  `gh-pages` branch WITHOUT deleting old hashed assets (Pages caches shells
  for 600s, so deleting chunks blanks anyone holding a stale shell), in two
  phases: assets first, 60s CDN propagation wait, then shells (a shell that
  reaches an edge before its chunks causes cached asset 404s and an
  unstyled or crashed page). Do not
  switch back to actions/deploy-pages artifacts or add rsync --delete. It
  This repository is the sole source of truth for the site; there is
  no external editor sync.
- Brand: accessible luxury $300 to $1,500, outerwear-leading, all season and all weather, not cold-only (user
  2026-12-13: very similar to Moncler, more accessible; thick and quality
  is the through-line across ready to wear, e.g. loose heavyweight tees
  with a subtle chest mark, sweaters, hoodies, trousers, and all kinds
  of shoes), between Moncler and
  Zara, not fast fashion. "True luxury craft without the heritage markup."
  No loud arm patches or bulky logos; architectural blazer-like silhouettes
  over suit or evening wear; hyper-technical specs stated plainly.
- COMMODVS Imperial is the ultra-luxury branch above the main line: extra
  creative, very expensive, a different experience. Keep its editorial
  presentation separate from generic product listings, using the existing
  shop destination and shared product components.
- The Cinzel COMMODVS wordmark with EST. MMXXIII is final. Do not redesign
  the logo. Serif type appears only in the wordmark; everything else is
  Poppins (user verdict 2026-12-13 after sample rounds: Quicksand led,
  then Fredoka, then Poppins won; the sample page was deleted). Display
  headlines weight 300, body copy 15px.
- No inventory or product grid on the homepage, and no prices there,
  except the slowly rolling product rail under True Luxury Craft
  (user 2026-12-14), which shows main-line pieces with prices.
- Keep category menu definitions in src/data/navigation.ts and derive scoped
  catalog destinations from them so desktop and mobile links stay consistent.
  Every navigation destination must have real products. Taxonomy (2026-12-13):
  top nav Women | Men | Outerwear | Imperial; Ready-to-Wear and Shoes are
  column headers inside Women/Men, never top-level; it is Shoes, not Footwear
  (legacy /shop/footwear alias kept).
- Treat house and imperial as catalog classifications, preserve product IDs
  for cart compatibility, and keep legacy Classic bookmarks working as the
  main collection. Imperial appears only through Imperial destinations;
  gender and category pages show the main line.
- Header: navigation left, wordmark centred. On the homepage it sits
  transparent over the looping hero video with white type, turning solid
  white with black type once scrolled past the hero or when a dropdown is
  open (user 2026-12-14). Other pages keep the solid white bar. The black
  announcement stripe stays above it.
- Keep shopping context identity in a dependency-light module separate from
  catalog-dependent provider logic so preview hot updates cannot disconnect
  existing consumers.
- No em dashes in user-facing copy. Real existing photos only, no AI images.
- Prices and specifications are illustrative until the house confirms them.
  Do not present unconfirmed shipping, returns or legal policy as final.
- RenPay logo (official 2026-12-16, colour finalised 2026-12-20):
  Option A in Satoshi Bold 700, Ren burnt orange #C2410C, Pay ink
  #171717, burnt orange smile arc under Ren only, no
  dot, no arrowhead. Short form/favicon A6 smile alone on ink tile
  (RenPayMark, public/renpay-mark.svg). Site favicon stays CMDS.
