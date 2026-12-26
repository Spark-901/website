// Spark901 image pipeline: raw Gemini downloads -> named, cropped, web-optimized + PNG + brand-kit variations.
// Run: node pipeline.mjs   (from this folder; sharp is resolved from the website worktree)
import { createRequire } from "node:module"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
const HERE = path.dirname(fileURLToPath(import.meta.url))
// Run from a folder that holds raw/ (the Gemini downloads). SITE is the website checkout whose node_modules has sharp.
const SITE = process.env.SPARK901_SITE_DIR ? path.resolve(process.env.SPARK901_SITE_DIR) : path.resolve(HERE, "../..")
const sharp = createRequire(path.join(SITE, "package.json"))("sharp")

// [prompt#, name, source id prefix, width, height, kind]
const ASSETS = [
  ["01", "hero-light", "7f664d82", 2400, 1200, "photo"],
  ["02", "hero-dark", "ef29a353", 2400, 1200, "photo"],
  ["03", "og-bg", "8b67f039", 1200, 630, "photo"],
  ["04", "about-memphis", "d983391c", 1600, 1600, "photo"],
  ["05", "why-before", "fe1153bb", 1600, 1200, "photo"],
  ["06", "why-after", "06211526", 1600, 1200, "photo"],
  ["07", "cover-volunteer-scheduler", "e2b9b155", 1600, 900, "photo"],
  ["08", "cover-grant-tracker", "dd58fa75", 1600, 900, "photo"],
  ["09", "cover-impact-dashboard", "6c8a8015", 1600, 900, "photo"],
  ["10", "cover-community-hub", "c3e37c10", 1600, 900, "photo"],
  ["11", "cover-civic-archive", "f9e46c25", 1600, 900, "photo"],
  ["12", "cover-general", "8c341e58", 1600, 900, "photo"],
  ["13a", "step-1", "9701e627", 800, 800, "spot"],
  ["13b", "step-2", "fbde9a03", 800, 800, "spot"],
  ["13c", "step-3", "c8fbad25", 800, 800, "spot"],
  ["14", "header-volunteer", "60f165c1", 2000, 1000, "photo"],
  ["15", "header-transparency", "a281c8ba", 2000, 1000, "photo"],
  ["16", "header-ask-archive", "cdefc25b", 2000, 1000, "photo"],
  ["17", "cta-band", "0a33f360", 2400, 800, "photo"],
  ["17b", "cta-band-alt", "1166e429", 2400, 800, "photo"],
  ["18", "empty-stories", "5e672731", 1200, 900, "photo"],
  ["19", "cover-clearway", "0fb90491", 1600, 900, "photo"],
  ["20", "cover-ai-classification", "f676ba33", 1600, 900, "photo"],
  ["21", "header-add-your-town", "f44d2b74", 2000, 1000, "photo"],
  ["22", "header-sponsors", "f33d19b4", 2000, 1000, "photo"],
]

const out = (...p) => path.join(HERE, "spark901", ...p)
for (const d of ["01_raw-originals", "02_web-optimized", "03_png", "04_brand-kit/social", "04_brand-kit/spots-transparent", "04_brand-kit/backgrounds"]) fs.mkdirSync(out(d), { recursive: true })
const rawFiles = fs.readdirSync(path.join(HERE, "raw"))
const rows = [["prompt", "name", "source_download", "source_px", "file", "px", "bytes"]]
const record = (a, src, meta, file) => {
  const st = fs.statSync(file)
  rows.push([a[0], a[1], src, `${meta.width}x${meta.height}`, path.relative(out(), file).split(path.sep).join("/"), "", st.size])
}
const cover = (input, w, h) => sharp(input).resize(w, h, { fit: "cover", position: "centre", kernel: "lanczos3" })

/** Turns a flat light background into transparency: flood from the border, soft edge. */
async function knockOutBackground(input, size) {
  const { data, info } = await sharp(input).resize(size, size, { fit: "cover" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const px = (x, y) => (y * w + x) * 4
  const bg = [0, 1, 2].map((c) => Math.round((data[px(2, 2) + c] + data[px(w - 3, 2) + c] + data[px(2, h - 3) + c] + data[px(w - 3, h - 3) + c]) / 4))
  const dist = (i) => Math.max(Math.abs(data[i] - bg[0]), Math.abs(data[i + 1] - bg[1]), Math.abs(data[i + 2] - bg[2]))
  const HARD = 14, SOFT = 40
  const seen = new Uint8Array(w * h), stack = []
  for (let x = 0; x < w; x++) stack.push(x, 0, x, h - 1)
  for (let y = 0; y < h; y++) stack.push(0, y, w - 1, y)
  while (stack.length) {
    const y = stack.pop(), x = stack.pop()
    if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x]) continue
    const i = px(x, y), d = dist(i)
    if (d > SOFT) continue
    seen[y * w + x] = 1
    data[i + 3] = d <= HARD ? 0 : Math.round(((d - HARD) / (SOFT - HARD)) * 255)
    if (d <= HARD) stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1)
  }
  const cut = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer()
  // trim empty margin, then re-pad to a square with 6% breathing room
  const trimmed = await sharp(cut).trim({ threshold: 1 }).toBuffer()
  const inner = Math.round((size * 0.88) / 2) * 2
  return sharp(trimmed).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: (size - inner) / 2, bottom: (size - inner) / 2, left: (size - inner) / 2, right: (size - inner) / 2, background: { r: 0, g: 0, b: 0, alpha: 0 } })
}

for (const a of ASSETS) {
  const [num, name, id, w, h, kind] = a
  const srcName = rawFiles.find((f) => f.includes(id))
  if (!srcName) throw new Error(`no source for ${name} (${id})`)
  const src = path.join(HERE, "raw", srcName)
  const meta = await sharp(src).metadata()
  if (meta.width < w || meta.height < h) console.warn(`UPSCALE ${name}: ${meta.width}x${meta.height} -> ${w}x${h}`)
  const base = `${num}_${name}`
  const rawOut = out("01_raw-originals", `${base}__raw${path.extname(srcName)}`)
  fs.copyFileSync(src, rawOut); record(a, srcName, meta, rawOut)
  const jobs = [
    [out("02_web-optimized", `${name}.webp`), (s) => s.webp({ quality: 80, effort: 6 })],
    [out("02_web-optimized", `${name}.avif`), (s) => s.avif({ quality: 52, effort: 6 })],
    [out("02_web-optimized", `${name}.jpg`), (s) => s.jpeg({ quality: 82, mozjpeg: true })],
    [out("03_png", `${name}.png`), (s) => s.png({ compressionLevel: 9, effort: 10 })],
  ]
  for (const [file, enc] of jobs) { await enc(cover(src, w, h)).toFile(file); record(a, srcName, meta, file) }
  if (w >= 1600) { // half-size for phones / cards
    const hw = Math.round(w / 2), hh = Math.round(h / 2)
    for (const [ext, enc] of [["webp", (s) => s.webp({ quality: 78, effort: 6 })], ["avif", (s) => s.avif({ quality: 50, effort: 6 })]]) {
      const file = out("02_web-optimized", `${name}-${hw}.${ext}`); await enc(cover(src, hw, hh)).toFile(file); record(a, srcName, meta, file)
    }
  }
  if (kind === "spot") {
    for (const size of [800, 256]) {
      const img = await knockOutBackground(src, size)
      const p = out("04_brand-kit/spots-transparent", `${name}-transparent-${size}.png`); await img.clone().png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(p); record(a, srcName, meta, p)
      const q = out("04_brand-kit/spots-transparent", `${name}-transparent-${size}.webp`); await img.clone().webp({ quality: 88, alphaQuality: 90 }).toFile(q); record(a, srcName, meta, q)
    }
  }
}

// ---- brand-kit variations (crops of the approved art; no new artwork) ----
const srcOf = (id) => path.join(HERE, "raw", rawFiles.find((f) => f.includes(id)))
const KIT = [
  // social covers
  ["social/x-header-1500x500", "7f664d82", 1500, 500], ["social/x-header-dark-1500x500", "ef29a353", 1500, 500],
  ["social/linkedin-banner-1584x396", "7f664d82", 1584, 396], ["social/linkedin-banner-dark-1584x396", "ef29a353", 1584, 396],
  ["social/facebook-cover-1640x624", "7f664d82", 1640, 624], ["social/facebook-cover-dark-1640x624", "ef29a353", 1640, 624],
  ["social/square-memphis-1080", "d983391c", 1080, 1080], ["social/square-hands-1080", "f33d19b4", 1080, 1080],
  ["social/email-header-1200x400", "0a33f360", 1200, 400], ["social/email-header-alt-1200x400", "1166e429", 1200, 400],
  // slide / video-call / doc backgrounds
  ["backgrounds/slide-light-1920x1080", "7f664d82", 1920, 1080], ["backgrounds/slide-dark-1920x1080", "ef29a353", 1920, 1080],
  ["backgrounds/slide-dark-circuit-1920x1080", "8b67f039", 1920, 1080], ["backgrounds/band-blue-2400x800", "0a33f360", 2400, 800],
]
for (const [name, id, w, h] of KIT) {
  const src = srcOf(id), meta = await sharp(src).metadata()
  for (const [ext, enc] of [["jpg", (s) => s.jpeg({ quality: 84, mozjpeg: true })], ["png", (s) => s.png({ compressionLevel: 9 })], ["webp", (s) => s.webp({ quality: 82, effort: 6 })]]) {
    const file = out("04_brand-kit", `${name}.${ext}`); await enc(cover(src, w, h)).toFile(file); record(["kit", name], path.basename(src), meta, file)
  }
}
// OG share card: approved dark background + the real logo lockup from the site
const logo = path.join(SITE, "apps/web/public/logo-dark.png")
if (fs.existsSync(logo)) {
  const bg = await cover(srcOf("8b67f039"), 1200, 630).toBuffer()
  // logo-dark.png ships on an opaque dark tile; turn that tile into alpha so no box shows on the card
  const { data: ld, info: li } = await sharp(logo).resize({ width: 560 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const tile = [ld[0], ld[1], ld[2]]
  for (let i = 0; i < ld.length; i += 4) {
    const d = Math.max(Math.abs(ld[i] - tile[0]), Math.abs(ld[i + 1] - tile[1]), Math.abs(ld[i + 2] - tile[2]))
    ld[i + 3] = Math.min(255, d * 5)
  }
  const lockup = await sharp(ld, { raw: { width: li.width, height: li.height, channels: 4 } }).png().toBuffer()
  const lm = await sharp(lockup).metadata()
  const card = sharp(bg).composite([{ input: lockup, left: Math.round((1200 - lm.width) / 2), top: Math.round((630 - lm.height) / 2) - 20 }])
  for (const [ext, enc] of [["png", (s) => s.png({ compressionLevel: 9 })], ["jpg", (s) => s.jpeg({ quality: 86, mozjpeg: true })]]) {
    const file = out("04_brand-kit/social", `og-image-with-logo-1200x630.${ext}`); await enc(card.clone()).toFile(file); record(["kit", "og-image-with-logo"], "8b67f039+logo-dark.png", { width: 1200, height: 630 }, file)
  }
}
for (const r of rows.slice(1)) { const m = await sharp(out(r[4])).metadata(); r[5] = `${m.width}x${m.height}` }
fs.writeFileSync(out("manifest.csv"), rows.map((r) => r.join(",")).join("\n") + "\n")
console.log(`done: ${rows.length - 1} files`)
