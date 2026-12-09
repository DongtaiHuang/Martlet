// RÉSO Guess photo rows (ADR 0073): checks used by the dev-only import script and its tests.
import { BUILDINGS, CORE_BBOX } from "./reso-data.ts";

export type ResoPhotoRow = {
  image: string; lng: number; lat: number; title: string; building_id: string | null; note: string | null;
  author: string; licence: string; source_url: string | null;
};

const IMAGE = /^\/images\/reso\/[a-z0-9]{12}\.webp$/;

/** Problems with one row; empty when it can ship. */
export function checkPhotoRow(row: ResoPhotoRow): string[] {
  const errors: string[] = [];
  const [w, s, e, n] = CORE_BBOX;
  if (!(row.lng >= w && row.lng <= e && row.lat >= s && row.lat <= n)) errors.push(`${row.title}: outside the core`);
  if (row.building_id !== null && !BUILDINGS.some((b) => b.id === row.building_id)) errors.push(`${row.title}: unknown building ${row.building_id}`);
  if (!IMAGE.test(row.image)) errors.push(`${row.title}: image name must be random (${row.image})`);
  for (const key of ["title", "author", "licence"] as const) if (!row[key]?.trim()) errors.push(`${row.title || "row"}: missing ${key}`);
  return errors;
}

const lit = (v: string | number | null) => (v === null ? "null" : typeof v === "number" ? String(v) : `'${v.replaceAll("'", "''")}'`);

/** One insert statement for migration 052. */
export function photoInsertSql(rows: ResoPhotoRow[]): string {
  const values = rows.map((r) => `  (${[r.image, r.lng, r.lat, r.title, r.building_id, r.note, r.author, r.licence, r.source_url].map(lit).join(", ")})`);
  return `insert into public.reso_photos (image, lng, lat, title, building_id, note, author, licence, source_url) values\n${values.join(",\n")};\n`;
}
