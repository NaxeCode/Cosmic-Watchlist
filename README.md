# watchlog

Web app for tracking what you watch, play, and read, with optional public collections and Postgres persistence.

Live at [watchlist.naxe.dev](https://watchlist.naxe.dev). Previously named `Cosmic-Watchlist`.

## Features

* Server first CRUD via Next.js Server Actions with Zod validation.
* Dashboard URLs preserve your filters. Public links show your entire collection, including ratings and genres, but hide your notes and tags.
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
