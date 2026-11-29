// Lists catalog rows that exist on the live database but not in any migration (ADR 0059), so
// they can be codified before they're lost in a rebuild. Read-only: it uses the public key and
// reads what guests can read (visible landmarks and places, campus locations, venues).
//
//   node scripts/catalog-drift.mjs            (reads NEXT_PUBLIC_SUPABASE_* from .env.local or .env)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const envFile = [".env.local", ".env"].find((f) => existsSync(f));
const env = Object.fromEntries((envFile ? readFileSync(envFile, "utf8") : "").split(/\r?\n/)
  .filter((l) => /^[A-Z_]+=/.test(l)).map((l) => { const i = l.indexOf("="); return [l.slice(0, i), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")]; }));
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) { console.error("Set NEXT_PUBLIC_SUPABASE_URL and the publishable key (in .env.local or .env)."); process.exit(1); }

const sql = readdirSync("supabase/migrations").filter((f) => f.endsWith(".sql")).sort()
  .map((f) => readFileSync(`supabase/migrations/${f}`, "utf8")).join("\n");
const inMigrations = (value) => sql.includes(`'${String(value).replace(/'/g, "''")}'`);

const supabase = createClient(url, key, { auth: { persistSession: false } });
let missing = 0;
for (const [table, column] of [["landmarks", "id"], ["places", "id"], ["campus_locations", "name"], ["public_meetup_venues", "id"]]) {
  const { data, error } = await supabase.from(table).select("*");
  if (error) {
    // Venues are readable by signed-in students only; compare them from the Supabase dashboard.
    console.log(`${table}: not readable with the public key (${error.code === "42501" ? "students only" : error.message})`);
    continue;
  }
  const extra = data.filter((row) => !inMigrations(row[column]));
  missing += extra.length;
  console.log(`${table}: ${data.length} live, ${extra.length} not in migrations`);
  for (const row of extra) console.log(`  ${row[column]}  ${row.name ?? ""}`);
}
console.log(missing ? "\nCodify these in a new migration (see 042_codify_live_places.sql)." : "\nEverything on the live database is in the migrations.");
