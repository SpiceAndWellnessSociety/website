# SAWS (Spice and Wellness Society) Website

Website for a UNC student org focused on heart health in the South Asian community: cookbook, articles, team.

## Landing page goal

The home page (`/`) introduces the club and points visitors to what matters most:

- **Calls to action:** follow us on Instagram, read the articles, browse the recipes, and learn about the club.
- **About us:** content drawn from the About Us article (`content/about-us.mdx`): heart health in the South Asian community, education, cooking demos, screenings, and preserving cultural traditions.
- **Indian flair:** intricate, traditional detailing (mandala, paisley, and henna-style line work in backgrounds, borders, and dividers) on top of the existing ivory and spice palette.
- The existing site is only light inspiration; the landing page sets its own look.

## Stack

- Next.js (App Router, TypeScript), Tailwind (with `@tailwindcss/typography` for articles), `@next/mdx` + `remark-gfm`
- Icons: Heroicons (`@heroicons/react`)
- Planned: Supabase (Postgres, Google OAuth for admins, Storage) for recipes and admin auth
- Hosted on Vercel Hobby

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

Before opening a PR: `npm run lint`, `npm run typecheck`, `npm run build`.

## Layout

- `app/`: routes. Non-route code lives in `_`-prefixed folders (`_components`, `_lib`, `_db`).
- `content/`: articles as `.mdx` files. The file name is the slug (`/articles/<slug>`).
- `public/`: static assets (`articles/` images, `partners/` logos).

## Writing an article

Add `content/<slug>.mdx` and export its metadata at the top:

```mdx
export const metadata = {
  title: "Article title",
  author: "Author name",
  blurb: "One-sentence summary.",
  date: "2026-11-03",
};
```

- Citations: GFM footnotes. Write `text[^1]` and `[^1]: Source.` at the bottom; numbering and back-links are automatic.
- Images: `<Figure src="/articles/x.png" width={1200} height={600} alt="..." caption="..." />`. Put the file in `public/articles/`.
- Read time is computed from the word count.

## Cookbook pages

The flipbook on `/cookbook` shows pre-rendered page images, not the PDF. To add or update an edition, download its PDF and run:

```bash
npm run cookbook:pages -- path/to/cookbook.pdf 2025
```

This replaces `public/cookbook/<year>/` with one 1200px-wide webp per page (`01.webp`, `02.webp`, ...), cropped to the PDF's trim box so printer marks are cut off. Then update the `dir` and `pages` props on `Flipbook` in `app/cookbook/page.tsx`.

## Known issues

- Lint and typecheck currently fail: `app/cookbook/` pages are empty stubs, `MobileMenu.tsx` calls `setState` in an effect, and ESLint also scans `.claude/worktrees/`.

## Contributing

Work happens on branches with PRs to `main`; see [AGENTS.md](AGENTS.md) for the rules agents (and people) follow.
