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
- Reference uploaded media through Lovable Asset pointers, because the portfolio must serve the original portrait without committing binary media.
- Prebundle the portfolio's React-consuming dependencies together at startup, because late dependency discovery can mix React optimizer versions and crash hooks.
- Isolate portfolio motion in reusable client-effect components with media-query cleanup and geometry-only CSS variables, because SSR must stay stable and touch/reduced-motion preferences must be respected.
