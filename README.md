# watchlog

Web app for tracking what you watch, play, and read, with shareable URL filters and Postgres persistence.

Live at [watchlist.naxe.dev](https://watchlist.naxe.dev). Previously named `Cosmic-Watchlist`.

## Features

* Server first CRUD via Next.js Server Actions with Zod validation.
* Every filter and sort lives in the URL so you can share an exact view with a link.
* Completion stats, runtime totals, and activity breakdowns.
* Google authentication through Auth.js with PostgreSQL sessions.
* Optional TMDB and OMDb metadata lookups for recommendations.

## Stack

* Next.js 16, React 19, TypeScript, Tailwind CSS
* PostgreSQL and Drizzle ORM
* Auth.js (Google OAuth)

## Running locally

```bash
npm install
npm run dev
```

## License

MIT
