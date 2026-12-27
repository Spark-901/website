// Proves validate-link-integrity is red for each bug it exists to stop, and
// green for the correct spelling next to it. Inputs are in-memory text: no
// file is planted in the tree. Run: node --test apps/web/scripts/
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import {
  matcherRegexes,
  findMiddlewareCapturedAssets,
  findMissingAssetRefs,
  findCivicPdfMismatches,
  findGithubLinkProblems,
  parseSiteImageMap,
  siteImageFiles,
  findSiteImageProblems,
  runOnTree,
} from "./validate-link-integrity.mjs"

const proxy = (matcher) => `export const config = {\n  matcher: [\n    // a comment with "quotes"\n    ${JSON.stringify(matcher)},\n  ],\n}\n`

// The exact matcher that shipped the 2026-12 PDF 404s.
const OLD_MATCHER =
  "/((?!api|_next/static|_next/image|favicon.ico|robots\\.txt|sitemap\\.xml|.*\\.png|.*\\.jpg|.*\\.jpeg|.*\\.gif|.*\\.svg|.*\\.webp|manifest\\.json).*)"
const GOOD_MATCHER = "/((?!api|trpc|_next|_vercel|.*\\..*).*)"

const PUBLIC = [
  "/civic-archive/collierville/2026-05-11_387360.pdf",
  "/logo.png",
  "/brand/spark-mark.svg",
  "/manifest.json",
  "/fonts/inter.woff2",
  "/report.csv",
]

test("middleware-capture: the old extension-list matcher catches the PDFs (the production bug)", () => {
  const captured = findMiddlewareCapturedAssets(PUBLIC, matcherRegexes(proxy(OLD_MATCHER)))
  assert.deepEqual(captured, [
    "/civic-archive/collierville/2026-05-11_387360.pdf",
    "/fonts/inter.woff2",
    "/report.csv",
  ])
})

test("middleware-capture: the any-dot matcher lets every public file through", () => {
  assert.deepEqual(findMiddlewareCapturedAssets(PUBLIC, matcherRegexes(proxy(GOOD_MATCHER))), [])
})

test("middleware-capture: page routes are still matched (the gate cannot pass by matching nothing)", () => {
  const [re] = matcherRegexes(proxy(GOOD_MATCHER))
  for (const page of ["/", "/civic-archive", "/es/fund/general"]) assert.ok(re.test(page), page)
  for (const skipped of ["/api/checkout", "/_next/static/x.js", "/robots.txt"]) assert.ok(!re.test(skipped), skipped)
})

test("middleware-capture: an unreadable matcher throws instead of passing", () => {
  assert.throws(() => matcherRegexes("export const config = {}"), /could not find/)
  assert.throws(() => matcherRegexes(proxy("/:locale/:path*")), /unsupported matcher shape/)
})

test("the repo's real proxy.ts lets every real public file through", () => {
  const webRoot = fileURLToPath(new URL("..", import.meta.url))
  const { findings, counts } = runOnTree(webRoot)
  assert.ok(counts.publicFiles > 0 && counts.sourceFiles > 0, "gate examined files")
  assert.deepEqual(findings, [])
  assert.match(readFileSync(new URL("../proxy.ts", import.meta.url), "utf8"), /\.\*\\\\\.\.\*/)
})

const SERVED = new Set(["/logo.png", "/og-image.png", "/robots.txt"])

test("missing-asset: a literal with no file behind it is a finding, in every quote style", () => {
  const src = [
    `<img src="/team-photo.jpg" />`,
    `const a = '/docs/annual-report.pdf'`,
    "const b = `/Logo.png`", // wrong case: fine on Windows/macOS, 404 on Vercel
    `<a href="/files/budget.xlsx?v=2">`,
  ].join("\n")
  const found = findMissingAssetRefs("app/x.tsx", src, SERVED)
  assert.deepEqual(found.map((f) => [f.line, f.check]), [
    [1, "missing-asset"],
    [2, "missing-asset"],
    [3, "missing-asset"],
    [4, "missing-asset"],
  ])
  assert.match(found[0].message, /team-photo\.jpg/)
  assert.match(found[0].hint, /public/)
})

test("missing-asset: real files, page routes, api routes, external URLs and comments are not findings", () => {
  const src = [
    `<img src="/logo.png" />`,
    `url: "/og-image.png",`,
    `<Link href="/fund/general">`,
    `fetch("/api/export.json")`,
    `href="https://example.org/a.pdf"`,
    `// see "/old/thing.pdf" for history`,
    "const href = `/civic-archive/${town}/${id}.pdf`", // dynamic: check 3 owns it
  ].join("\n")
  assert.deepEqual(findMissingAssetRefs("app/x.tsx", src, SERVED), [])
})

test("missing-asset: the allow comment needs a reason", () => {
  const ok = `// validate-links-allow: served by the CDN, not this repo\nconst a = "/cdn/x.pdf"`
  const empty = `// validate-links-allow:\nconst a = "/cdn/x.pdf"`
  assert.deepEqual(findMissingAssetRefs("lib/x.ts", ok, SERVED), [])
  const found = findMissingAssetRefs("lib/x.ts", empty, SERVED)
  assert.equal(found.length, 1)
  assert.match(found[0].message, /gives no reason/)
})

test("civic-pdf: a meeting without a PDF, an orphan PDF and a fake PDF are each a finding", () => {
  const found = findCivicPdfMismatches(
    "collierville",
    ["2026-05-11_1", "2026-06-08_2"],
    ["2026-05-11_1", "2026-07-01_9"],
    new Map([["2026-05-11_1", "only 130 bytes"]])
  )
  assert.deepEqual(found.map((f) => f.file), [
    "content/civic-archive/collierville/2026-06-08_2.json",
    "public/civic-archive/collierville/2026-05-11_1.pdf",
    "public/civic-archive/collierville/2026-07-01_9.pdf",
  ])
  assert.deepEqual(findCivicPdfMismatches("collierville", ["a", "b"], ["b", "a"]), [])
})

test("github-link: every misspelling of our org is a finding", () => {
  for (const owner of ["spark901", "Spark901", "spark-901", "SPARK-901"]) {
    const found = findGithubLinkProblems("lib/brand.ts", `  github: "https://github.com/${owner}",`)
    assert.equal(found.length, 1, owner)
    assert.match(found[0].message, /not one of ours/)
  }
  assert.equal(findGithubLinkProblems("lib/projects.ts", `githubUrl: "https://github.com/spark901/grant-tracker",`).length, 1)
  assert.equal(findGithubLinkProblems("messages/es.json", `"repo": "https://github.com/spark901"`).length, 1)
})

test("github-link: the right org in its home file is fine; hardcoded elsewhere is a finding", () => {
  assert.deepEqual(findGithubLinkProblems("lib/brand.ts", `  github: "https://github.com/Spark-901",`), [])
  assert.deepEqual(findGithubLinkProblems("lib/projects.ts", `githubUrl: "https://github.com/Spark-901/website",`), [])
  const found = findGithubLinkProblems("components/footer.tsx", `href="https://github.com/Spark-901"`)
  assert.equal(found.length, 1)
  assert.match(found[0].message, /hardcoded/)
  assert.match(found[0].hint, /brand\.github/)
})

test("github-link: placeholders in translations, comments, api.github.com and allowed third parties pass", () => {
  assert.deepEqual(findGithubLinkProblems("messages/en.json", `"placeholder": "https://github.com/your-handle"`), [])
  assert.deepEqual(findGithubLinkProblems("lib/github.ts", ` * e.g. https://github.com/spark901/volunteer-scheduler`), [])
  assert.deepEqual(findGithubLinkProblems("lib/github.ts", "fetch(`https://api.github.com/repos/${owner}/${repo}`)"), [])
  const allowed = `// validate-links-allow: upstream library we credit on the about page\nconst u = "https://github.com/vercel/next.js"`
  assert.deepEqual(findGithubLinkProblems("app/about.tsx", allowed), [])
  assert.equal(findGithubLinkProblems("app/about.tsx", `const u = "https://github.com/vercel/next.js"`).length, 1)
})

const IMAGE_MAP = [
  "export const SITE_IMAGES = {",
  '  "hero-light": { width: 2400, height: 1200, halfWidth: 1200, avif: true },',
  '  "step-1": { width: 800, height: 800, halfWidth: 256, avif: false },',
  '  "empty-stories": { width: 1200, height: 900, halfWidth: null, avif: true },',
  "} as const satisfies Record<string, SiteImageSpec>",
].join("\n")
const IMAGE_FILES = [
  "/images/hero-light.webp",
  "/images/hero-light.avif",
  "/images/hero-light-1200.webp",
  "/images/hero-light-1200.avif",
  "/images/step-1.webp",
  "/images/step-1-256.webp",
  "/images/empty-stories.webp",
  "/images/empty-stories.avif",
]

test("site-image: a declared illustration with a missing file is a finding, on the line that declares it", () => {
  const entries = parseSiteImageMap(IMAGE_MAP)
  assert.deepEqual(entries.flatMap(siteImageFiles).sort(), [...IMAGE_FILES].sort())
  assert.deepEqual(findSiteImageProblems(entries, ["/logo.png", ...IMAGE_FILES]), [])

  // The half-size AVIF was never copied in: <picture> would 404 on small screens only.
  const found = findSiteImageProblems(entries, IMAGE_FILES.filter((f) => f !== "/images/hero-light-1200.avif"))
  assert.equal(found.length, 1)
  assert.deepEqual([found[0].check, found[0].file, found[0].line], ["site-image", "lib/site-images.ts", 2])
  assert.match(found[0].message, /hero-light-1200\.avif/)

  // Wrong case on disk: fine on Windows/macOS, 404 on Vercel.
  const wrongCase = IMAGE_FILES.map((f) => (f === "/images/step-1.webp" ? "/images/Step-1.webp" : f))
  assert.deepEqual(findSiteImageProblems(entries, wrongCase).map((f) => f.file), ["lib/site-images.ts", "public/images/Step-1.webp"])
})

test("site-image: a file nobody declared is a finding", () => {
  const found = findSiteImageProblems(parseSiteImageMap(IMAGE_MAP), [...IMAGE_FILES, "/images/cover-unused.webp", "/brand/mark.svg"])
  assert.deepEqual(found.map((f) => f.file), ["public/images/cover-unused.webp"])
  assert.match(found[0].message, /no entry/)
})

test("site-image: an unreadable or empty map throws instead of passing", () => {
  assert.throws(() => parseSiteImageMap("export const OTHER = {}"), /could not find/)
  assert.throws(() => parseSiteImageMap("export const SITE_IMAGES = {\n  // nothing yet\n} as const"), /declares no images/)
  const multiLine = 'export const SITE_IMAGES = {\n  "hero-light": {\n    width: 2400,\n  },\n} as const'
  assert.throws(() => parseSiteImageMap(multiLine), /not a one-line image entry/)
})

// --- check-served-links.mjs verdicts -------------------------------------
import { extractLinks, judgeInternal, judgeExternal } from "./check-served-links.mjs"

test("served: a 404, and a 200 that serves the page shell for a file, are both broken", () => {
  assert.match(judgeInternal("/civic-archive/collierville/x.pdf", 404, "text/html"), /404/)
  assert.match(judgeInternal("/civic-archive/collierville/x.pdf", 200, "text/html; charset=utf-8"), /not a \.pdf file/)
  assert.match(judgeInternal("/logo.png", 200, "text/html"), /not a \.png file/)
  assert.match(judgeInternal("/fund/general", 500, "text/html"), /500/)
})

test("served: correct answers pass", () => {
  assert.equal(judgeInternal("/civic-archive/collierville/x.pdf", 200, "application/pdf"), null)
  assert.equal(judgeInternal("/fund/general", 200, "text/html; charset=utf-8"), null)
  assert.equal(judgeInternal("/manifest.json", 200, "application/json"), null)
  assert.equal(judgeInternal("/sitemap.xml", 200, "application/xml"), null)
})

test("served: only a definite 404/410 fails an outbound link", () => {
  assert.equal(judgeExternal(404), "broken")
  assert.equal(judgeExternal(410), "broken")
  assert.equal(judgeExternal(200), "ok")
  for (const flaky of [0, 403, 429, 500, 503, 999]) assert.equal(judgeExternal(flaky), "unverified", String(flaky))
})

test("served: link extraction skips mailto/tel/anchors and decodes entities", () => {
  const html = `<a href="/a.pdf" download>x</a><img src='/b.png'><a href="mailto:x@y.z">m</a><a href="#top">t</a><a href="/c?a=1&amp;b=2">c</a>`
  assert.deepEqual(extractLinks(html), ["/a.pdf", "/b.png", "/c?a=1&b=2"])
})

test("served: every srcset candidate is followed, so a missing half-size or AVIF file is seen", () => {
  const html = `<picture><source type="image/avif" srcset="/images/a-800.avif 800w, /images/a.avif 1600w" sizes="100vw"><img src="/images/a.webp" srcSet="/images/a-800.webp 800w, /images/a.webp 1600w"></picture>`
  assert.deepEqual(extractLinks(html), ["/images/a-800.avif", "/images/a.avif", "/images/a.webp", "/images/a-800.webp", "/images/a.webp"])
  assert.match(judgeInternal("/images/a.avif", 200, "text/html"), /not a \.avif file/)
  assert.equal(judgeInternal("/images/a.avif", 200, "image/avif"), null)
})
