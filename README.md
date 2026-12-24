# Amr Hytham's website

A one-page site for founders and small-business owners who want to try an AI idea as a small working app before paying for a full product. It shows what I offer, the projects behind it, and how to contact me.

Live site: https://amrhytham-portfolio.lovable.app

## Run it

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

The terminal prints the local address to open.

| Command         | What it does               |
| --------------- | -------------------------- |
| `bun run build` | Builds the production site |
| `bun run test`  | Runs the tests             |
| `bun run lint`  | Checks the code style      |

## Where things are

- `src/routes/index.tsx`: the page
- `src/components/`: the parts of the page
- `src/lib/`: the text and project data
- `src/styles.css`: colors, type and spacing
- `docs/POSITIONING.md`: who the site is for and what it may claim
- `AGENTS.md`: rules for changing the code

The repository is connected to [Lovable](https://lovable.dev). Changes pushed to `main` sync there, so do not rewrite pushed history.
