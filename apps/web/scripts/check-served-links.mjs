#!/usr/bin/env node
// Gate, second layer: request every link from a real server and fail on any
// that does not answer the way a visitor needs.
//
// validate-link-integrity.mjs reads source and is fast, but it can only see the
// bugs someone thought of. This one sees what the visitor sees: it starts the
// built site, walks every page reachable from the sitemap and the home pages,
// and requests every internal href/src it finds. It is the check that would
// have caught the 2026-12 civic-archive PDFs (file present, link present,
// middleware turned the request into a 404) with no knowledge of the cause.
//
// Fails when an internal URL:
//   - does not return 200
//   - has a file extension but is served as the wrong type (a .pdf that comes
//     back as an HTML page is a broken download even with a 200)
// With --external, also fails on an outbound link that returns 404 or 410.
// Any other outbound result (timeout, 403, 429, 999 bot wall) is printed as
// "not verified" and never fails the run: another site's rate limit is not our
// bug, and a gate that goes red at random gets ignored.
//
// Usage:
//   node scripts/check-served-links.mjs --start [--external]     # runs `next start` itself (needs a build)
//   node scripts/check-served-links.mjs --base https://www.spark901.com [--external]
//
// Exit: 0 clean, 1 broken links, 2 could not run (server did not start).

import { spawn } from "node:child_process"
import { createRequire } from "node:module"
import { fileURLToPath, pathToFileURL } from "node:url"

const GATE = "check-served-links"
const MAX_URLS = 2000
const CONCURRENCY = 8

const EXPECTED_TYPE = {
  pdf: /^application\/pdf/,
  png: /^image\/png/,
  jpg: /^image\/jpeg/,
  jpeg: /^image\/jpeg/,
  gif: /^image\/gif/,
  webp: /^image\/webp/,
  avif: /^image\/avif/,
  svg: /^image\/svg\+xml/,
  ico: /^image\//,
  json: /json/,
  xml: /xml/,
  txt: /^text\/plain/,
  csv: /csv|^text\/plain/,
  woff2: /font|octet-stream/,
}

/** Pulls href/src targets, and every srcset candidate, out of an HTML document. */
export function extractLinks(html) {
  const out = []
  for (const m of html.matchAll(/\s(href|src|srcset)=(?:"([^"]*)"|'([^']*)')/gi)) {
    const value = (m[2] ?? m[3] ?? "").replace(/&amp;/g, "&").trim()
    // srcset is "url descriptor, url descriptor": a <picture> can 404 on one
    // candidate (the AVIF, the half size) while the <img src> fallback is fine.
    const targets = m[1].toLowerCase() === "srcset" ? value.split(",").map((c) => c.trim().split(/\s+/)[0]) : [value]
    for (const raw of targets) {
      if (!raw || /^(mailto:|tel:|javascript:|data:|blob:|#)/i.test(raw)) continue
      out.push(raw)
    }
  }
  return out
}

/**
 * Judges one fetched internal URL. Returns null when fine, else a message.
 * Pure, so the test can prove each verdict.
 */
export function judgeInternal(pathname, status, contentType) {
  if (status !== 200) return `returned ${status}`
  const ext = (pathname.match(/\.([a-z0-9]+)$/i)?.[1] ?? "").toLowerCase()
  const expected = EXPECTED_TYPE[ext]
  if (expected && !expected.test(contentType || "")) {
    return `returned 200 but as "${contentType || "no content-type"}", not a .${ext} file (the page shell was served in place of the file)`
  }
  return null
}

/** Outbound verdict: "broken" only for a definite gone answer. */
export function judgeExternal(status) {
  if (status === 404 || status === 410) return "broken"
  if (status >= 200 && status < 400) return "ok"
  return "unverified"
}

async function fetchUrl(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "user-agent": "Mozilla/5.0 (compatible; spark901-link-check)" },
      signal: AbortSignal.timeout(30000),
    })
    const type = res.headers.get("content-type") || ""
    const body = type.includes("text/html") ? await res.text() : (await res.arrayBuffer(), "")
    return { status: res.status, type, body, finalUrl: res.url }
  } catch (err) {
    return { status: 0, type: "", body: "", finalUrl: url, error: err.message }
  }
}

export async function crawl(base, { external = false, log = () => {} } = {}) {
  const origin = new URL(base).origin
  const internal = new Map() // url -> Set(referrers)
  const outbound = new Map()
  const queue = []
  const enqueue = (url, from) => {
    if (!internal.has(url)) {
      internal.set(url, new Set([from]))
      queue.push(url)
    } else internal.get(url).add(from)
  }

  // Seeds: home, plus everything the site's own sitemap claims exists.
  enqueue(origin + "/", "(start)")
  const sitemap = await fetchUrl(origin + "/sitemap.xml")
  if (sitemap.status === 200) {
    const xml = sitemap.body || (await (await fetch(origin + "/sitemap.xml")).text())
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const u = new URL(m[1].trim())
      enqueue(origin + u.pathname + u.search, "sitemap.xml")
    }
  }

  const broken = []
  let pages = 0
  let files = 0
  let fetched = 0
  while (queue.length > 0 && fetched < MAX_URLS) {
    const batch = queue.splice(0, CONCURRENCY)
    fetched += batch.length
    await Promise.all(
      batch.map(async (url) => {
        const res = await fetchUrl(url)
        const pathname = new URL(url).pathname
        const verdict = res.status === 0 ? `request failed: ${res.error}` : judgeInternal(pathname, res.status, res.type)
        if (verdict) {
          broken.push({ url, verdict, from: [...internal.get(url)] })
          return
        }
        if (!res.type.includes("text/html")) {
          files++
          return
        }
        pages++
        for (const raw of extractLinks(res.body)) {
          let abs
          try {
            abs = new URL(raw, res.finalUrl)
          } catch {
            continue
          }
          abs.hash = ""
          if (!/^https?:$/.test(abs.protocol)) continue
          if (abs.origin === origin) {
            // Build chunks are hashed by the framework; Cloudflare injects /cdn-cgi/ only at its edge.
            if (abs.pathname.startsWith("/_next/") || abs.pathname.startsWith("/cdn-cgi/")) continue
            enqueue(abs.href, pathname)
          } else {
            if (!outbound.has(abs.href)) outbound.set(abs.href, new Set())
            outbound.get(abs.href).add(pathname)
          }
        }
      })
    )
  }

  const unverified = []
  if (external) {
    const urls = [...outbound.keys()]
    for (let i = 0; i < urls.length; i += CONCURRENCY) {
      await Promise.all(
        urls.slice(i, i + CONCURRENCY).map(async (url) => {
          const res = await fetchUrl(url)
          const verdict = judgeExternal(res.status)
          if (verdict === "broken") broken.push({ url, verdict: `outbound link returned ${res.status}`, from: [...outbound.get(url)] })
          else if (verdict === "unverified") unverified.push({ url, status: res.status || res.error })
        })
      )
    }
  }
  log(`crawled ${pages} page(s), ${files} file(s), ${external ? outbound.size : 0} outbound link(s)`)
  return { broken, unverified, pages, files, outbound: outbound.size, truncated: queue.length > 0 }
}

async function waitForServer(base, child, ms = 90000) {
  const deadline = Date.now() + ms
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`next start exited with code ${child.exitCode} (is there a build? run \`npm run --workspace=web build\`)`)
    try {
      const res = await fetch(base + "/robots.txt", { signal: AbortSignal.timeout(3000) })
      if (res.status < 500) return
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 1000))
  }
  throw new Error(`server did not answer at ${base} within ${ms / 1000}s`)
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  const args = process.argv.slice(2)
  const flag = (name) => args.includes(name)
  const value = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined)
  const port = value("--port") ?? "3901"
  const base = (value("--base") ?? `http://localhost:${port}`).replace(/\/$/, "")
  let child = null
  let code = 0
  try {
    if (flag("--start")) {
      const webRoot = fileURLToPath(new URL("..", import.meta.url))
      const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next")
      child = spawn(process.execPath, [nextBin, "start", "-p", port], { cwd: webRoot, stdio: ["ignore", "ignore", "inherit"] })
      await waitForServer(base, child)
    }
    const result = await crawl(base, { external: flag("--external"), log: (m) => console.log(`[${GATE}] ${m}`) })
    if (result.pages === 0) {
      console.error(`[${GATE}] crawled 0 pages at ${base}: nothing was checked, so this is not a pass.`)
      code = 1
    }
    if (result.truncated) {
      console.error(`[${GATE}] stopped at ${MAX_URLS} URLs with more queued: raise MAX_URLS so every link is checked.`)
      code = 1
    }
    for (const u of result.unverified) console.log(`[${GATE}] not verified (does not fail the run): ${u.status} ${u.url}`)
    if (result.broken.length > 0) {
      console.error(`\n[${GATE}] ${result.broken.length} broken link(s):\n`)
      for (const b of result.broken) {
        const from = b.from.slice(0, 3).join(", ") + (b.from.length > 3 ? ` (+${b.from.length - 3} more)` : "")
        console.error(`${b.url}\n    ${b.verdict}\n    linked from: ${from}\n`)
      }
      console.error(`fix: make the URL resolve (add the file, correct the path, or fix the route), or remove the link.`)
      code = 1
    } else if (code === 0) {
      console.log(`[${GATE}] OK: every link resolves (${result.pages} pages, ${result.files} files${flag("--external") ? `, ${result.outbound} outbound` : ""}).`)
    }
  } catch (err) {
    console.error(`[${GATE}] could not run: ${err.message}`)
    code = 2
  } finally {
    if (child) child.kill()
  }
  process.exit(code)
}
