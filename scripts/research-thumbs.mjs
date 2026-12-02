/** Generate research list thumbnails from each project's declared cover. */
import { createRequire } from "node:module";
import { mkdir, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const sharp = createRequire(import.meta.url)("sharp");
const sourceRoot = "src/content/projects";
const outputRoot = "public/research/derived/sm";
const scriptTime = (await stat(new URL(import.meta.url))).mtimeMs;
let written = 0;
let skipped = 0;

for (const entry of await readdir(sourceRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const folder = path.join(sourceRoot, entry.name);
  const metadataPath = path.join(folder, "meta.json");
  let metadata;
  try {
    metadata = JSON.parse(await readFile(metadataPath, "utf8"));
  } catch (error) {
    // Archived Markdown-only projects have no list entry or cover.
    if (error.code === "ENOENT") continue;
    throw error;
  }
  const source = path.join(folder, metadata.coverImage);
  const output = path.join(outputRoot, metadata.slug, "cover.webp");
  const newestInput = Math.max(
    (await stat(source)).mtimeMs,
    (await stat(metadataPath)).mtimeMs,
    scriptTime,
  );
  const outputTime = await stat(output).then((file) => file.mtimeMs).catch((error) => {
    if (error.code === "ENOENT") return -1;
    throw error;
  });
  if (outputTime >= newestInput) {
    skipped += 1;
    continue;
  }
  await mkdir(path.dirname(output), { recursive: true });
  await sharp(source)
    .rotate()
    .resize({ width: 640, height: 400, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
  written += 1;
}

console.log(`research thumbs: ${written} written, ${skipped} up to date`);
