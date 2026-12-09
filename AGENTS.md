<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep category menu definitions in src/data/navigation.ts and derive scoped catalog destinations from them so desktop and mobile links stay consistent.
- Treat house and imperial as catalog classifications, preserve product IDs for cart compatibility, and serve legacy Classic bookmarks as the unified collection.
- Determine homepage header appearance from measured header/hero geometry and intersection observation; keep non-home pages solid and share measured height with the campaign overlap.
- Keep Imperial editorial presentation separate from generic product listings, using the existing shop destination and shared product components.
- Keep shopping context identity in a dependency-light module separate from catalog-dependent provider logic so preview hot updates cannot disconnect existing consumers.
