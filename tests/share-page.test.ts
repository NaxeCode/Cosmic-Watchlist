import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "@/db/schema";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import SharePage from "@/app/share/[handle]/page";

const postgres = new PGlite();
const queries: string[] = [];
const db = drizzle(postgres, { schema, logger: { logQuery: (sql) => queries.push(sql) } });

vi.mock("@/db", () => ({ get db() { return db; } }));

beforeAll(async () => {
  await postgres.exec(`
    create table users (id text, name text, public_handle text, public_enabled boolean);
    insert into users values ('a', 'Sam', 'active', true), ('b', 'Lee', 'disabled', false);
    create table items (
      id int, user_id text, title text, type text, status text, rating int, genres text,
      notes text, tags text, release_year int, runtime_minutes int, poster_url text,
      synopsis text, "cast" text, studios text, imdb_id text, tmdb_id int, metadata_source text,
      completed_at timestamp, created_at timestamp, updated_at timestamp
    );
    insert into items (id, user_id, title, type, status, rating, genres, notes) values
      (1, 'a', 'Arrival', 'movie', 'completed', 9, 'Drama', 'owner-only memo'),
      (2, 'b', 'Other collection', 'book', 'planned', null, null, 'other memo');
  `);
});

afterAll(() => postgres.close());
beforeEach(() => { queries.length = 0; });

function share(handle: string) {
  return SharePage({ params: Promise.resolve({ handle }) });
}

describe("anonymous sharing", () => {
  it("never selects private notes or sends them to the page", async () => {
    const page = await share("active");
    expect.soft(queries.join(" ")).not.toMatch(/\b(notes|tags)\b|\*/i);
    expect.soft(JSON.stringify(page)).not.toContain("owner-only memo");
    expect(renderToStaticMarkup(page)).not.toContain("owner-only memo");
  });

  it("shows only the handle owner's collection", async () => {
    const html = renderToStaticMarkup(await share("active"));
    expect(html).toContain("Arrival");
    expect(html).toContain("completed");
    expect(html).toContain("9/10");
    expect(html).toContain("Drama");
    expect(html).not.toContain("Other collection");
  });

  it.each(["disabled", "replaced"])("returns 404 for a %s handle before reading items", async (handle) => {
    await expect(share(handle)).rejects.toThrow(/404/);
    expect(queries.join(" ")).not.toMatch(/\bitems\b/i);
  });
});
