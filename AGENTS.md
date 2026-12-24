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

## Portfolio architecture
- Keep the portfolio as one page with section anchors, because the reference is a single-page portfolio.
- Keep supplied project data separate from its presentation, because structured milestones and STAR content must remain reusable.
- Import images from `src/assets` as normal files, because Lovable Asset pointers do not work outside Lovable.
- Prebundle the portfolio's React-consuming dependencies together at startup, because late dependency discovery can mix React optimizer versions and crash hooks.
- Use motion only as short hover and press feedback in CSS, and never hide content until an animation or scroll, because the page must read without JavaScript and respect reduced motion.
