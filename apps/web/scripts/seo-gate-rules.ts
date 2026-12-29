import { extractJsonLd, nodesOfType, parseSeoHead, sameUrl } from "@west-tennessee-consulting/seo-guard"

/**
 * seo-guard rules that block a PR. These pass on the site today. The rest
 * (title and description length, images, llms.txt, orphan pages, no-transform)
 * are printed but do not fail the run until the pages are fixed.
 */
const GATED_RULE_PREFIXES = [
  "robots-",
  "sitemap-",
  "canonical-",
  "description-count",
  "json-ld-",
  "hreflang-",
  "lang-",
  "crawl.",
] as const

export function isGatedRule(id: string): boolean {
  return GATED_RULE_PREFIXES.some((prefix) => id.startsWith(prefix))
}

export interface ToolPage {
  readonly url: string
  readonly html: string
}

/** What a tool page is missing. An empty list means it passes. */
export function toolPageProblems({ url, html }: ToolPage, sitemapLocs: readonly string[]): string[] {
  const problems: string[] = []
  if (!sitemapLocs.some((loc) => sameUrl(loc, url))) problems.push("not in sitemap.xml")

  // Head only: an inline SVG logo has its own <title> in the body.
  const headEnd = html.indexOf("</head>")
  const head = parseSeoHead(headEnd === -1 ? "" : html.slice(0, headEnd))
  if (!head.titles[0]?.trim()) problems.push("no <title>")
  if (!head.descriptions[0]?.trim()) problems.push("no meta description")
  const canonical = head.canonicals[0]
  if (!canonical) problems.push("no canonical")
  else if (!sameUrl(canonical, url)) problems.push(`canonical is ${canonical}`)

  if (nodesOfType(extractJsonLd(html).documents, "SoftwareApplication").length === 0) {
    problems.push("no SoftwareApplication JSON-LD")
  }
  return problems
}
