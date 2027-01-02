/**
 * Generates width-specific WebP copies of the site photography so browsers can
 * download an image sized for the device. `/_next/image` returns the original
 * file unless a (billable) Cloudflare Images binding is configured, so the
 * resizing has to happen at build time.
 *
 * Originals in public/ are never modified: they stay the `src` fallback and the
 * URL that OG tags, JSON-LD and image search use. Output names carry a content
 * hash, which keeps the immutable cache header in public/_headers safe.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const outputDir = path.join(publicDir, "_img");
const manifestPath = path.join(root, "src/generated/image-variants.json");

const PHOTO_WIDTHS = [360, 540, 720, 1080];
const LOGO = "brand/logo-horizontal.png";
// Images that also need a centre square crop for tall, narrow viewports.
const SQUARE_CROPS = new Set([
  "images/hero.jpg",
  "images/catalog/hooded-grid-puffer-6color.jpg",
]);

const PHOTO_WEBP = { quality: 86, smartSubsample: true, effort: 5 };
const LOGO_WEBP = { nearLossless: true, quality: 60 };
// Bump when encoding changes in a way the option objects above do not capture.
const ENCODER_VERSION = 1;

async function listSources() {
  const entries = await readdir(path.join(publicDir, "images"), {
    recursive: true,
    withFileTypes: true,
  });
  const photos = entries
    .filter((entry) => entry.isFile() && /\.(jpe?g|png)$/i.test(entry.name))
    .map((entry) =>
      path
        .relative(publicDir, path.join(entry.parentPath, entry.name))
        .split(path.sep)
        .join("/"),
    )
    .sort();
  return [...photos, LOGO];
}

async function processSource(source, existing) {
  const input = await readFile(path.join(publicDir, source));
  const encoding = source === LOGO ? LOGO_WEBP : PHOTO_WEBP;
  const hash = createHash("sha256")
    .update(input)
    .update(JSON.stringify([ENCODER_VERSION, encoding]))
    .digest("hex")
    .slice(0, 10);
  const { width, height } = await sharp(input).metadata();
  const base = `${source.replace(/\.[^.]+$/, "").replaceAll("/", "-")}.${hash}`;
  const files = [];

  async function emit(suffix, transform) {
    const name = `${base}-${suffix}.webp`;
    files.push(name);
    if (existing.has(name)) return;
    await transform(sharp(input))
      .webp(encoding)
      .toFile(path.join(outputDir, name));
  }

  const widths =
    source === LOGO
      ? [width]
      : [...PHOTO_WIDTHS.filter((candidate) => candidate < width * 0.9), width];
  for (const target of widths) {
    await emit(target, (image) => image.resize({ width: target }));
  }

  const entry = { base: `/_img/${base}`, width, height, widths };
  if (SQUARE_CROPS.has(source)) {
    entry.square = Math.min(width, height);
    await emit("square", (image) =>
      image.resize(entry.square, entry.square, { fit: "cover" }),
    );
  }
  return { source: `/${source}`, entry, files };
}

export async function generateImageVariants() {
  await mkdir(outputDir, { recursive: true });
  const existing = new Set(await readdir(outputDir));
  const sources = await listSources();
  const results = [];
  const queue = sources.entries();
  await Promise.all(
    Array.from({ length: os.availableParallelism() }, async () => {
      for (const [index, source] of queue) {
        results[index] = await processSource(source, existing);
      }
    }),
  );

  const current = new Set(results.flatMap((result) => result.files));
  await Promise.all(
    [...existing]
      .filter((name) => !current.has(name))
      .map((name) => rm(path.join(outputDir, name))),
  );

  const manifest = Object.fromEntries(
    results.map(({ source, entry }) => [source, entry]),
  );
  await mkdir(path.dirname(manifestPath), { recursive: true });
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  return { sources: sources.length, files: current.size };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { sources, files } = await generateImageVariants();
  console.log(`Image variants: ${files} files from ${sources} sources`);
}
