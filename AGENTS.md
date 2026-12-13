# COMMODVS house rules

- This repository is the working repo and deploys to GitHub Pages on push to
  `main`: the workflow builds the SPA snapshot and publishes it to the
  `gh-pages` branch WITHOUT deleting old hashed assets (Pages caches shells
  for 600s, so deleting chunks blanks anyone holding a stale shell), in two
  phases: assets first, 60s CDN propagation wait, then shells (a shell that
  reaches an edge before its chunks causes cached asset 404s and an
  unstyled or crashed page). Do not
  switch back to actions/deploy-pages artifacts or add rsync --delete. It
  was imported from a Lovable project on 2026-12-09; Lovable syncs
  to a separate private repository, so pushes here do not sync back to
  Lovable and Lovable edits do not land here automatically.
- Brand: accessible luxury $300 to $1,500, outerwear-led, between Moncler and
  Zara, not fast fashion. "True luxury craft without the heritage markup."
  No loud arm patches or bulky logos; architectural blazer-like silhouettes
  over suit or evening wear; hyper-technical specs stated plainly.
- COMMODVS Imperial is the ultra-luxury branch above the main line: extra
  creative, very expensive, a different experience. Keep its editorial
  presentation separate from generic product listings, using the existing
  shop destination and shared product components.
- The Cinzel COMMODVS wordmark with EST. MMXXIII is final. Do not redesign
  the logo. Serif type appears only in the wordmark; everything else is
  Lexend Deca (Bang & Olufsen's BeoSupreme is licensed, Lexend Deca is
  their declared fallback), headlines and body at weight 400. Exception:
  /sample-quicksand (path kept from the first sample) is a font-sample
  homepage (same HomepageContent, scoped body class, footer link) for
  comparison only. Quicksand led the first round, Fredoka was second; the
  sample now shows Poppins. Do not roll any candidate out sitewide without the user's
  verdict, and reuse this same sample page for further candidates.
- No inventory or product grid on the homepage, and no prices there.
- Keep category menu definitions in src/data/navigation.ts and derive scoped
  catalog destinations from them so desktop and mobile links stay consistent.
  Every navigation destination must have real products.
- Treat house and imperial as catalog classifications, preserve product IDs
  for cart compatibility, and keep legacy Classic bookmarks working as the
  main collection. Imperial appears only through Imperial destinations;
  gender and category pages show the main line.
- Header is solid white with navigation left and the wordmark centred. It is
  not transparent over the hero.
- Keep shopping context identity in a dependency-light module separate from
  catalog-dependent provider logic so preview hot updates cannot disconnect
  existing consumers.
- No em dashes in user-facing copy. Real existing photos only, no AI images.
- Prices and specifications are illustrative until the house confirms them.
  Do not present unconfirmed shipping, returns or legal policy as final.
