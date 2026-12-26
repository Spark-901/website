// SEO gate: runs the shared seo-guard against a production build, then checks
// every tool page from lib/projects.ts. Run `next build` first.
import { spawn } from "node:child_process"
import { readFileSync } from "node:fs"
import { setTimeout as sleep } from "node:timers/promises"
import { parseSeoGuardConfig, parseSitemap, runSeoGuard } from "@west-tennessee-consulting/seo-guard"
import { getAllProjects } from "../lib/projects.ts"
import { isGatedRule, toolPageProblems } from "./seo-gate-rules.ts"

const config = parseSeoGuardConfig(JSON.parse(readFileSync("seo-guard.json", "utf8")))
const base = new URL(config.base)
const siteOrigin = config.siteOrigin ?? base.origin

async function get(path: string): Promise<string> {
  const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(60_000) })
  if (!response.ok) throw new Error(`${path} answered ${response.status}`)
  return response.text()
}

async function waitForServer(): Promise<void> {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      await get("/robots.txt")
      return
    } catch {
      await sleep(1000)
    }
  }
  throw new Error(`no server at ${base.origin} after 60 attempts`)
}

async function check(): Promise<number> {
  await waitForServer()
  const report = await runSeoGuard(config)
  const blocking = report.findings.filter((f) => f.severity === "error" && isGatedRule(f.id))
  for (const finding of blocking) console.error(`[${finding.id}] ${finding.url} ${finding.msg}`)

  const advisory = new Map<string, number>()
  for (const { id } of report.findings) {
    if (!isGatedRule(id)) advisory.set(id, (advisory.get(id) ?? 0) + 1)
  }
  for (const [id, count] of advisory) console.log(`advisory (not blocking): ${id} x${count}`)

  const sitemapLocs = parseSitemap(await get("/sitemap.xml")).locs
  let toolFailures = 0
  let toolPages = 0
  for (const locale of config.locales) {
    const prefix = locale === config.defaultLocale ? "" : `/${locale}`
    for (const { slug } of getAllProjects()) {
      const path = `${prefix}/fund/${slug}`
      const problems = await get(path).then(
        (html) => toolPageProblems({ url: `${siteOrigin}${path}`, html }, sitemapLocs),
        (error: unknown) => [error instanceof Error ? error.message : String(error)],
      )
      toolPages++
      if (problems.length > 0) {
        toolFailures++
        console.error(`[tool-page] ${path}: ${problems.join(", ")}`)
      }
    }
  }

  console.log(`SEO gate: ${report.pagesCrawled} pages crawled, ${toolPages} tool pages checked, ` +
    `${blocking.length} blocking findings, ${toolFailures} tool pages failing`)
  return report.pagesCrawled === 0 || blocking.length > 0 || toolFailures > 0 ? 1 : 0
}

// No -H flag: with an explicit host the next-intl locale rewrite redirects to itself.
const server = spawn("npx", ["next", "start", "-p", base.port], {
  stdio: ["ignore", "ignore", "inherit"],
  detached: true,
})
try {
  process.exitCode = await check()
} finally {
  if (server.pid !== undefined) process.kill(-server.pid)
}
