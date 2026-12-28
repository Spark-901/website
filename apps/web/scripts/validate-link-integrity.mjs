#!/usr/bin/env node
// Gate: every link the site ships points at something that exists.
//
// WHY (2026-12-25): on production, all 12 civic-archive "Download PDF" buttons
// returned 404 in all 4 locales, and 5 GitHub links 404'd on the home, about,
// transparency and four fund pages. Nothing caught either:
//   - The PDFs were in public/, but proxy.ts kept a hand-written list of file
//     extensions the locale middleware skips, and ".pdf" was not on it. The
//     middleware rewrote /civic-archive/<town>/<id>.pdf to a locale page route.
//   - The GitHub links pointed at github.com/spark901. The org is Spark-901.
//     Four project repos linked from lib/projects.ts never existed.
//
// This gate reads source only: no install, no build, no network. It runs in
// about a second, so it can never be "skipped because CI could not install".
// The served check (scripts/check-served-links.mjs) is the second layer: it
// requests every link from a real built server.
//
// Five checks, one finding per offending line:
//   1. middleware-capture   a file in public/ is matched by proxy.ts's matcher
//   2. missing-asset        a "/x/y.ext" literal in source has no file behind it
//   3. civic-pdf            a civic-archive meeting has no real PDF (or a PDF
//                           has no meeting)
//   4. github-link          a github.com URL names an owner we do not own, or
//                           is hardcoded outside the one place links live
//   5. site-image           an illustration declared in lib/site-images.ts has
//                           no file in public/images/ (or a file there is not
//                           declared). components/site-image.tsx builds its
//                           paths from that map, so check 2 cannot see them.
//
// Escape hatch, on the line directly above, reason required:
//   // validate-links-allow: <reason>
//
// Each check is a pure function over text so the test proves it red with
// in-memory inputs (scripts/validate-link-integrity.test.mjs).

import { readdirSync, readFileSync, statSync, existsSync, openSync, readSync, closeSync } from "node:fs"
import { join, relative, extname } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const GATE = "validate-link-integrity"

/** GitHub owners this site may link to. Case matters: `spark901` is not ours. */
export const ALLOWED_GITHUB_OWNERS = ["Spark-901"]

/** The only files allowed to hold a literal github.com URL. Everything else imports from them. */
export const GITHUB_URL_HOMES = ["lib/brand.ts", "lib/projects.ts"]

/** Extensions that mean "this literal is a static file", not a page route. */
const ASSET_EXTENSIONS = [
  "pdf", "png", "jpg", "jpeg", "gif", "svg", "webp", "avif", "ico",
  "json", "txt", "xml", "webmanifest", "csv", "zip", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
  "mp3", "mp4", "webm", "woff", "woff2",
]

const SOURCE_DIRS = ["app", "components", "lib", "hooks", "i18n"]
const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"])
const SKIP_DIRS = new Set(["node_modules", ".next", ".git", ".turbo"])

// ---------------------------------------------------------------------------
// Check 1: middleware-capture
// ---------------------------------------------------------------------------

/**
 * Pulls the `matcher: [...]` string literals out of proxy.ts and turns each
 * into the RegExp Next.js builds from it. Only the "one big negative
 * lookahead" shape this repo uses is supported; anything else throws, so an
 * unreadable matcher is a red gate rather than a silently skipped check.
 */
export function matcherRegexes(proxySource) {
  const block = proxySource.match(/matcher\s*:\s*\[([\s\S]*?)\]\s*,?\s*\}/)
  if (!block) throw new Error('could not find "matcher: [...]" in proxy.ts')
  const withoutComments = block[1].replace(/^\s*\/\/.*$/gm, "")
  const literals = [...withoutComments.matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1] ?? m[2])
  if (literals.length === 0) throw new Error("proxy.ts matcher has no string entries")
  return literals.map((literal) => {
    // Undo the JS string escaping ("\\." in source is the regex `\.`).
    const pattern = literal.replace(/\\\\/g, "\\")
    if (/[:*]\w/.test(pattern.replace(/\(\?[!=:][\s\S]*\)/, "")) || !pattern.startsWith("/")) {
      throw new Error(`unsupported matcher shape (named params are not handled by this gate): ${literal}`)
    }
    return new RegExp(`^${pattern}$`)
  })
}

/** Returns the public URL paths the middleware would intercept. Any hit is a 404 in production. */
export function findMiddlewareCapturedAssets(publicPaths, regexes) {
  return publicPaths.filter((p) => regexes.some((re) => re.test(p)))
}

// ---------------------------------------------------------------------------
// Check 2: missing-asset
// ---------------------------------------------------------------------------

const ASSET_LITERAL = new RegExp(
  `(["'\`])(\\/(?!\\/)[^"'\`\\s$?#]*\\.(?:${ASSET_EXTENSIONS.join("|")}))(?:[?#][^"'\`]*)?\\1`,
  "gi"
)

function isAllowed(lines, idx) {
  const m = (lines[idx - 1] ?? "").match(/validate-links-allow:(.*)/)
  if (!m) return { allowed: false, emptyReason: false }
  return { allowed: m[1].trim().length > 0, emptyReason: m[1].trim().length === 0 }
}

/**
 * Finds "/path/file.ext" string literals whose file is not in public/ and is
 * not served by an app route (robots.txt, sitemap.xml, ...).
 * `servedPaths` is the set of URL paths that really resolve.
 */
export function findMissingAssetRefs(file, source, servedPaths) {
  const findings = []
  const lines = source.split(/\r?\n/)
  lines.forEach((line, idx) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
    for (const m of line.matchAll(ASSET_LITERAL)) {
      const ref = m[2]
      if (ref.startsWith("/api/") || ref.startsWith("/_next/")) continue
      if (servedPaths.has(ref)) continue
      const allow = isAllowed(lines, idx)
      if (allow.allowed) continue
      findings.push({
        check: "missing-asset",
        file,
        line: idx + 1,
        message: allow.emptyReason
          ? `"${ref}" is not in public/, and its validate-links-allow comment gives no reason`
          : `"${ref}" is linked here but apps/web/public${ref} does not exist`,
        hint: "Add the file to apps/web/public, fix the path (it is case-sensitive on Vercel), or remove the link.",
      })
    }
  })
  return findings
}

// ---------------------------------------------------------------------------
// Check 3: civic-pdf
// ---------------------------------------------------------------------------

/**
 * Every meeting JSON needs its PDF and every PDF needs its meeting.
 * `meetings` and `pdfs` are lists of ids (file name without extension);
 * `pdfProblems` maps a pdf id to a reason it is not a real PDF.
 */
export function findCivicPdfMismatches(town, meetings, pdfs, pdfProblems = new Map()) {
  const findings = []
  const pdfSet = new Set(pdfs)
  const meetingSet = new Set(meetings)
  for (const id of meetings) {
    if (!pdfSet.has(id)) {
      findings.push({
        check: "civic-pdf",
        file: `content/civic-archive/${town}/${id}.json`,
        line: 1,
        message: `meeting ${id} is on the page with a Download PDF button, but public/civic-archive/${town}/${id}.pdf does not exist`,
        hint: "Run `npm run --workspace=web generate:civic-archive-pdfs` and commit the PDF.",
      })
    }
  }
  for (const id of pdfs) {
    if (!meetingSet.has(id)) {
      findings.push({
        check: "civic-pdf",
        file: `public/civic-archive/${town}/${id}.pdf`,
        line: 1,
        message: `PDF ${id}.pdf has no content/civic-archive/${town}/${id}.json, so no page links to it`,
        hint: "Commit the meeting JSON, or delete the orphaned PDF.",
      })
    }
    if (pdfProblems.has(id)) {
      findings.push({
        check: "civic-pdf",
        file: `public/civic-archive/${town}/${id}.pdf`,
        line: 1,
        message: `${id}.pdf is not a usable PDF: ${pdfProblems.get(id)}`,
        hint: "Regenerate it with `npm run --workspace=web generate:civic-archive-pdfs`.",
      })
    }
  }
  return findings
}

// ---------------------------------------------------------------------------
// Check 4: github-link
// ---------------------------------------------------------------------------

const GITHUB_URL = /https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9-]+)(?:\/[^\s"'`)<>]*)?/g

const squash = (owner) => owner.toLowerCase().replace(/-/g, "")
const looksLikeOurOrg = (owner) => ALLOWED_GITHUB_OWNERS.some((ours) => squash(ours) === squash(owner))

/**
 * A github.com URL must name an owner in ALLOWED_GITHUB_OWNERS (exact case),
 * and a literal URL may only be written in GITHUB_URL_HOMES. Comments are
 * skipped: only code and JSON strings count.
 */
export function findGithubLinkProblems(file, source) {
  const findings = []
  const lines = source.split(/\r?\n/)
  const isHome = GITHUB_URL_HOMES.includes(file)
  const isMessages = file.startsWith("messages/")
  lines.forEach((line, idx) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
    const code = line.replace(/\s\/\/\s.*$/, "")
    for (const m of code.matchAll(GITHUB_URL)) {
      const allow = isAllowed(lines, idx)
      if (allow.allowed) continue
      const owner = m[1]
      // Translation files hold form placeholders ("https://github.com/your-handle")
      // and JSON cannot carry an allow comment, so there only a misspelling of
      // our own org is a finding (spark901, Spark901, spark-901 ...).
      if (isMessages && !looksLikeOurOrg(owner)) continue
      if (!ALLOWED_GITHUB_OWNERS.includes(owner)) {
        findings.push({
          check: "github-link",
          file,
          line: idx + 1,
          message: `${m[0]} links to GitHub owner "${owner}", which is not one of ours (${ALLOWED_GITHUB_OWNERS.join(", ")})`,
          hint: 'Our org is "Spark-901" with a hyphen; github.com/spark901 is a 404. For a real third-party link add `// validate-links-allow: <reason>` on the line above.',
        })
      } else if (!isHome && !isMessages) {
        findings.push({
          check: "github-link",
          file,
          line: idx + 1,
          message: `hardcoded GitHub URL ${m[0]}`,
          hint: `Import it: \`brand.github\` from lib/brand.ts, or a project's \`githubUrl\` from lib/projects.ts. A second copy is how the wrong org name shipped in three files.`,
        })
      }
    }
  })
  return findings
}

// ---------------------------------------------------------------------------
// Check 5: site-image
// ---------------------------------------------------------------------------

export const SITE_IMAGE_MAP_FILE = "lib/site-images.ts"
export const SITE_IMAGE_DIR = "/images"

const SITE_IMAGE_ENTRY =
  /^\s*"([a-z0-9-]+)"\s*:\s*\{\s*width:\s*(\d+),\s*height:\s*(\d+),\s*halfWidth:\s*(\d+|null),\s*avif:\s*(true|false)\s*\},?\s*$/

/**
 * Reads the `SITE_IMAGES = { ... }` map out of lib/site-images.ts. One entry
 * per line is the contract; a line inside the map that does not parse throws,
 * and so does an empty map, so a reformatted file is a red gate, not a
 * silently skipped check.
 */
export function parseSiteImageMap(source) {
  const block = source.match(/SITE_IMAGES\s*=\s*\{\r?\n([\s\S]*?)\r?\n\}\s*as const/)
  if (!block) throw new Error(`could not find "SITE_IMAGES = { ... } as const" in ${SITE_IMAGE_MAP_FILE}`)
  // Line number of the first entry: the line after the one that opens the map.
  const offset = source.slice(0, block.index).split("\n").length + 1
  const entries = []
  block[1].split(/\r?\n/).forEach((line, i) => {
    if (/^\s*(\/\/.*)?$/.test(line)) return
    const m = line.match(SITE_IMAGE_ENTRY)
    if (!m) throw new Error(`${SITE_IMAGE_MAP_FILE}:${offset + i} is not a one-line image entry this gate can read: ${line.trim()}`)
    entries.push({ name: m[1], width: Number(m[2]), halfWidth: m[4] === "null" ? null : Number(m[4]), avif: m[5] === "true", line: offset + i })
  })
  if (entries.length === 0) throw new Error(`${SITE_IMAGE_MAP_FILE} declares no images`)
  return entries
}

/** The public URL paths one declared image must have (mirrors siteImageSrcSet in lib/site-images.ts). */
export function siteImageFiles(entry) {
  const formats = entry.avif ? ["webp", "avif"] : ["webp"]
  const stems = entry.halfWidth === null ? [entry.name] : [entry.name, `${entry.name}-${entry.halfWidth}`]
  return stems.flatMap((stem) => formats.map((ext) => `${SITE_IMAGE_DIR}/${stem}.${ext}`))
}

/**
 * Every declared image needs all of its files, and every file in
 * public/images/ needs a declaration (an undeclared file is dead weight that
 * ships to every clone and deploy). `publicPaths` is the list of URL paths in public/.
 */
export function findSiteImageProblems(entries, publicPaths) {
  const findings = []
  const have = new Set(publicPaths)
  const expected = new Set()
  for (const entry of entries) {
    for (const path of siteImageFiles(entry)) {
      expected.add(path)
      if (have.has(path)) continue
      findings.push({
        check: "site-image",
        file: SITE_IMAGE_MAP_FILE,
        line: entry.line,
        message: `"${entry.name}" is declared, so <SiteImage> will request ${path}, but apps/web/public${path} does not exist`,
        hint: "Add the file to apps/web/public/images (names are case-sensitive on Vercel), or fix halfWidth/avif on this line to match the files that exist.",
      })
    }
  }
  for (const path of publicPaths) {
    if (!path.startsWith(`${SITE_IMAGE_DIR}/`) || expected.has(path)) continue
    findings.push({
      check: "site-image",
      file: `public${path}`,
      line: 1,
      message: `${path} is in public/images/ but no entry in ${SITE_IMAGE_MAP_FILE} declares it, so nothing can render it`,
      hint: `Declare it in ${SITE_IMAGE_MAP_FILE} (and render it with <SiteImage>), or delete the file.`,
    })
  }
  return findings
}

// ---------------------------------------------------------------------------
// Reporting (focused: file:line, what is wrong, what to do)
// ---------------------------------------------------------------------------

export function formatFinding(f) {
  return `${f.file}:${f.line}  [${f.check}] ${f.message}\n    fix: ${f.hint}`
}

// ---------------------------------------------------------------------------
// Real-tree run
// ---------------------------------------------------------------------------

function walk(dir, keep, out = []) {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full, keep, out)
    else if (keep(entry.name)) out.push(full)
  }
  return out
}

const toPosix = (p) => p.split("\\").join("/")

/** URL paths served by app/ metadata files (app/robots.ts -> /robots.txt, app/icon.svg -> /icon.svg ...). */
function appMetadataRoutes(webRoot) {
  const routes = new Set()
  const appDir = join(webRoot, "app")
  if (!existsSync(appDir)) return routes
  const map = { robots: "/robots.txt", sitemap: "/sitemap.xml", manifest: "/manifest.webmanifest" }
  for (const entry of readdirSync(appDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue
    const base = entry.name.replace(/\.[^.]+$/, "")
    if (map[base] && /\.(ts|js)$/.test(entry.name)) routes.add(map[base])
    if (/^(favicon|icon|apple-icon|opengraph-image|twitter-image)\./.test(entry.name) && !/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      routes.add(`/${entry.name}`)
    }
  }
  return routes
}

function pdfProblem(path) {
  const size = statSync(path).size
  if (size < 1024) return `only ${size} bytes`
  const fd = openSync(path, "r")
  const head = Buffer.alloc(5)
  readSync(fd, head, 0, 5, 0)
  closeSync(fd)
  if (head.toString("latin1") !== "%PDF-") return "does not start with %PDF- (wrong file type, or a Git LFS pointer)"
  return null
}

export function runOnTree(webRoot) {
  const findings = []
  let checked = 0

  // Check 1
  const publicDir = join(webRoot, "public")
  const publicFiles = walk(publicDir, () => true)
  const publicPaths = publicFiles.map((f) => "/" + toPosix(relative(publicDir, f)))
  const regexes = matcherRegexes(readFileSync(join(webRoot, "proxy.ts"), "utf8"))
  for (const p of findMiddlewareCapturedAssets(publicPaths, regexes)) {
    findings.push({
      check: "middleware-capture",
      file: `public${p}`,
      line: 1,
      message: `proxy.ts's matcher catches ${p}, so the locale middleware rewrites it and the file returns 404 in production`,
      hint: 'Keep the matcher excluding every path with a dot: "/((?!api|trpc|_next|_vercel|.*\\\\..*).*)". Do not list extensions one by one.',
    })
  }
  checked += publicPaths.length

  // Check 2 + 4
  const served = new Set([...publicPaths, ...appMetadataRoutes(webRoot)])
  const sourceFiles = SOURCE_DIRS.flatMap((d) => walk(join(webRoot, d), (n) => SOURCE_EXTENSIONS.has(extname(n))))
  const messageFiles = walk(join(webRoot, "messages"), (n) => n.endsWith(".json"))
  for (const full of sourceFiles) {
    const rel = toPosix(relative(webRoot, full))
    const source = readFileSync(full, "utf8")
    findings.push(...findMissingAssetRefs(rel, source, served))
    findings.push(...findGithubLinkProblems(rel, source))
  }
  for (const full of messageFiles) {
    const rel = toPosix(relative(webRoot, full))
    findings.push(...findGithubLinkProblems(rel, readFileSync(full, "utf8")))
  }
  checked += sourceFiles.length + messageFiles.length

  // Check 3
  const contentRoot = join(webRoot, "content", "civic-archive")
  const pdfRoot = join(publicDir, "civic-archive")
  const towns = new Set()
  for (const root of [contentRoot, pdfRoot]) {
    if (!existsSync(root)) continue
    for (const e of readdirSync(root, { withFileTypes: true })) if (e.isDirectory()) towns.add(e.name)
  }
  for (const town of towns) {
    const ids = (dir, ext) =>
      existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(ext)).map((f) => f.slice(0, -ext.length)) : []
    const meetings = ids(join(contentRoot, town), ".json")
    const pdfs = ids(join(pdfRoot, town), ".pdf")
    const problems = new Map()
    for (const id of pdfs) {
      const why = pdfProblem(join(pdfRoot, town, `${id}.pdf`))
      if (why) problems.set(id, why)
    }
    findings.push(...findCivicPdfMismatches(town, meetings, pdfs, problems))
    checked += meetings.length + pdfs.length
  }

  // Check 5
  const siteImages = parseSiteImageMap(readFileSync(join(webRoot, SITE_IMAGE_MAP_FILE), "utf8"))
  findings.push(...findSiteImageProblems(siteImages, publicPaths))
  checked += siteImages.length

  return {
    findings,
    checked,
    counts: { publicFiles: publicPaths.length, sourceFiles: sourceFiles.length + messageFiles.length, towns: towns.size, siteImages: siteImages.length },
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  const webRoot = fileURLToPath(new URL("..", import.meta.url))
  let result
  try {
    result = runOnTree(webRoot)
  } catch (err) {
    console.error(`[${GATE}] could not run: ${err.message}`)
    process.exit(1)
  }
  const { findings, checked, counts } = result
  // A gate that looked at nothing is not green.
  if (counts.publicFiles === 0 || counts.sourceFiles === 0) {
    console.error(`[${GATE}] examined ${counts.publicFiles} public file(s) and ${counts.sourceFiles} source file(s): the gate is looking in the wrong place.`)
    process.exit(1)
  }
  if (findings.length > 0) {
    console.error(`[${GATE}] ${findings.length} broken link(s):\n`)
    for (const f of findings) console.error(formatFinding(f) + "\n")
    process.exit(1)
  }
  console.log(
    `[${GATE}] OK: ${checked} items checked (${counts.publicFiles} public files reachable past the middleware, ${counts.sourceFiles} source files, ${counts.towns} civic-archive town(s), ${counts.siteImages} declared illustration(s)).`
  )
}
