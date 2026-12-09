#!/usr/bin/env node
// Dev-only (ADR 0073): downloads the RÉSO Guess photos listed in scripts/reso-photos.json from
// Wikimedia Commons, re-encodes them as metadata-free 1280 px WebP under public/images/reso/ with
// random names, and prints the SQL insert for the migration to stdout.
// Usage: node scripts/import-reso-photos.mjs > seed.sql
import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
import { checkPhotoRow, photoInsertSql } from "../lib/reso-photos.ts";

const API = "https://commons.wikimedia.org/w/api.php";
const HEADERS = { "User-Agent": "martlet-reso-import/1.0" };
const OUT = new URL("../public/images/reso/", import.meta.url);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** Text of a Commons metadata field: drops every tag (anything between < and >), then tidies spaces. */
function plain(html) {
  let out = "";
  let inTag = false;
  for (const ch of html ?? "") {
    if (ch === "<") inTag = true;
    else if (ch === ">") inTag = false;
    else if (!inTag) out += ch;
  }
  return out.replace(/\s+/g, " ").trim();
}

async function get(url, as = "json") {
  for (let wait = 5000, tries = 0; ; wait *= 2, tries++) {
    const res = await fetch(url, { headers: HEADERS });
    if (res.ok) return as === "json" ? res.json() : Buffer.from(await res.arrayBuffer());
    if (tries >= 4 || (res.status !== 429 && res.status < 500)) throw new Error(`${res.status} for ${url}`);
    console.error(`${res.status}; retrying in ${wait / 1000} s`);
    await sleep(wait);
  }
}

async function commonsInfo(file) {
  const q = new URLSearchParams({ action: "query", format: "json", titles: `File:${file}`, prop: "imageinfo", iiprop: "url|extmetadata|user", iiurlwidth: "1280" });
  const page = Object.values((await get(`${API}?${q}`)).query.pages)[0];
  const info = page?.imageinfo?.[0];
  if (!info) throw new Error(`No Commons file: ${file}`);
  const meta = info.extmetadata ?? {};
  return {
    url: info.thumburl ?? info.url,
    author: plain(meta.Artist?.value) || info.user,
    licence: plain(meta.LicenseShortName?.value),
    source: info.descriptionurl,
  };
}

const picks = JSON.parse(readFileSync(new URL("./reso-photos.json", import.meta.url), "utf8"));
mkdirSync(OUT, { recursive: true });
const rows = [];
for (const p of picks) {
  const info = await commonsInfo(p.commons);
  await sleep(2000);
  const buf = await get(info.url, "bytes");
  await sleep(2000);
  const name = Array.from(randomBytes(12), (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
  // sharp drops EXIF/XMP/ICC unless asked to keep them; rotate() applies the EXIF orientation first.
  const webp = await sharp(buf).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
  writeFileSync(new URL(`${name}.webp`, OUT), webp);
  const row = { image: `/images/reso/${name}.webp`, lng: p.lng, lat: p.lat, title: p.title, building_id: p.building_id, note: p.note, author: info.author, licence: info.licence, source_url: info.source };
  const errors = checkPhotoRow(row);
  if (errors.length) throw new Error(errors.join("\n"));
  rows.push(row);
  console.error(`ok ${p.title} (${Math.round(webp.length / 1024)} KB) · ${row.author} · ${row.licence}`);
}
process.stdout.write(photoInsertSql(rows));
