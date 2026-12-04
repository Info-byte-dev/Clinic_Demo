#!/usr/bin/env node
/**
 * Fetches calm, realistic dental-clinic photography from Pexels (primary)
 * or Unsplash (fallback), downloads images into `public/images/`,
 * avoids duplicate selections, records photographer credits, and is safe to re-run.
 *
 * Flags:
 *   --force         Re-download even if local file already exists
 *   --only "<name>" Filter targets whose key or query matches <name>
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");
const CREDITS_FILE = path.join(ROOT, "src", "data", "image-credits.json");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key] && val) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT, ".env.local"));
loadEnvFile(path.join(ROOT, ".env"));

const PEXELS_KEY = process.env.PEXELS_API_KEY;
const UNSPLASH_KEY = process.env.UNSPLASH_ACCESS_KEY;

if (!PEXELS_KEY && !UNSPLASH_KEY) {
  console.error(
    [
      "",
      "Missing stock photography API key.",
      "Please add PEXELS_API_KEY (recommended) or UNSPLASH_ACCESS_KEY to .env.local",
      "and re-run: npm run images:assign",
      "",
    ].join("\n")
  );
  process.exit(1);
}

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyIdx = args.indexOf("--only");
const onlyFilter = onlyIdx !== -1 ? (args[onlyIdx + 1] || "").toLowerCase() : null;

const targets = [
  // Locations
  { file: "locations/c-scheme.jpg", query: "modern bright dental clinic reception" },
  { file: "locations/vaishali-nagar.jpg", query: "clean dental office interior chair" },
  { file: "locations/mansarovar.jpg", query: "friendly clinic waiting room" },
  // Doctors (natural portraits, not named real people)
  { file: "doctors/dr-meera-kulkarni.jpg", query: "indian female doctor smiling portrait clinic" },
  { file: "doctors/dr-rohan-sharma.jpg", query: "indian male doctor smiling coat portrait" },
  { file: "doctors/dr-ananya-rathore.jpg", query: "female dentist smiling portrait warm" },
  // Gallery
  { file: "gallery/reception-lounge.jpg", query: "medical clinic reception lounge" },
  { file: "gallery/treatment-suite.jpg", query: "dental chair treatment room" },
  { file: "gallery/sterilisation-room.jpg", query: "dental instruments sterilisation tray" },
  { file: "gallery/digital-xray.jpg", query: "dentist reviewing digital xray monitor" },
  { file: "gallery/paediatric-room.jpg", query: "child smiling dentist checkup" },
  { file: "gallery/aligner-studio.jpg", query: "clear dental aligners orthodontic" },
  // Treatments
  { file: "treatments/general-checkup.jpg", query: "dentist talking with smiling patient" },
  { file: "treatments/fillings.jpg", query: "modern dental examination room" },
  { file: "treatments/root-canal.jpg", query: "dentist looking at dental xray" },
  { file: "treatments/dental-implants.jpg", query: "dentist consultation model" },
  { file: "treatments/crowns-bridges.jpg", query: "woman natural smile dental clinic" },
  { file: "treatments/braces-aligners.jpg", query: "young adult smiling clear aligners" },
  { file: "treatments/teeth-whitening.jpg", query: "bright natural smile portrait" },
  { file: "treatments/smile-makeover.jpg", query: "dentist patient consultation tablet" },
  { file: "treatments/paediatric-dentistry.jpg", query: "happy child at dentist" },
  { file: "treatments/gum-treatment.jpg", query: "clean dental hygiene tools" },
  { file: "treatments/wisdom-tooth.jpg", query: "calm dental consultation" },
  { file: "treatments/dentures.jpg", query: "senior adult smiling dental care" },
];

const usedIds = new Set();
const credits = fs.existsSync(CREDITS_FILE)
  ? JSON.parse(fs.readFileSync(CREDITS_FILE, "utf8"))
  : {};

async function searchPexels(query) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
    query
  )}&per_page=8&orientation=landscape`;
  const res = await fetch(url, {
    headers: { Authorization: PEXELS_KEY },
  });
  if (!res.ok) throw new Error(`Pexels HTTP ${res.status}`);
  const data = await res.json();
  for (const photo of data.photos || []) {
    const id = `pexels-${photo.id}`;
    if (!usedIds.has(id)) {
      usedIds.add(id);
      return {
        imageUrl: photo.src.large2x || photo.src.large,
        credit: `${photo.photographer} (Pexels)`,
        sourceUrl: photo.url,
      };
    }
  }
  return null;
}

async function searchUnsplash(query) {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
    query
  )}&per_page=8&orientation=landscape`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
  });
  if (!res.ok) throw new Error(`Unsplash HTTP ${res.status}`);
  const data = await res.json();
  for (const photo of data.results || []) {
    const id = `unsplash-${photo.id}`;
    if (!usedIds.has(id)) {
      usedIds.add(id);
      return {
        imageUrl: `${photo.urls.raw}&w=1200&fit=max&q=80`,
        credit: `${photo.user?.name || "Photographer"} (Unsplash)`,
        sourceUrl: photo.links?.html,
      };
    }
  }
  return null;
}

async function downloadFile(url, destPath) {
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buffer);
}

async function main() {
  const filtered = onlyFilter
    ? targets.filter(
        (t) =>
          t.file.toLowerCase().includes(onlyFilter) ||
          t.query.toLowerCase().includes(onlyFilter)
      )
    : targets;

  for (const item of filtered) {
    const destPath = path.join(PUBLIC_IMAGES, item.file);
    if (fs.existsSync(destPath) && !force) {
      console.log(`Skipping existing: ${item.file}`);
      continue;
    }

    let match = null;
    if (PEXELS_KEY) {
      match = await searchPexels(item.query);
    }
    if (!match && UNSPLASH_KEY) {
      match = await searchUnsplash(item.query);
    }

    if (!match) {
      console.warn(`No unique photo found for ${item.file} (${item.query})`);
      continue;
    }

    await downloadFile(match.imageUrl, destPath);
    credits[`/images/${item.file}`] = {
      credit: match.credit,
      sourceUrl: match.sourceUrl,
    };
    console.log(`Saved ${item.file} <- ${match.credit}`);
  }

  fs.mkdirSync(path.dirname(CREDITS_FILE), { recursive: true });
  fs.writeFileSync(CREDITS_FILE, JSON.stringify(credits, null, 2));
  console.log(`Updated image credits in ${CREDITS_FILE}`);
}

main().catch((err) => {
  console.error("images:assign failed:", err);
  process.exit(1);
});
