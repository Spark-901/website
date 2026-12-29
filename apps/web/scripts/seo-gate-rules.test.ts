import assert from "node:assert/strict"
import { test } from "node:test"
import { isGatedRule, toolPageProblems } from "./seo-gate-rules.ts"

const url = "https://spark901.com/fund/example"
const page = (head: string, body = "") => ({ url, html: `<html><head>${head}</head><body>${body}</body></html>` })

const goodHead = [
  "<title>Example | Spark901</title>",
  '<meta name="description" content="An example tool.">',
  `<link rel="canonical" href="${url}">`,
  '<script type="application/ld+json">{"@type":"SoftwareApplication","name":"Example"}</script>',
].join("")

test("a complete tool page passes, ignoring SVG titles in the body", () => {
  assert.deepEqual(toolPageProblems(page(goodHead, "<svg><title>Logo</title></svg>"), [url]), [])
})

test("every missing piece is reported", () => {
  assert.deepEqual(toolPageProblems(page("", "<svg><title>Logo</title></svg>"), []), [
    "not in sitemap.xml",
    "no <title>",
    "no meta description",
    "no canonical",
    "no SoftwareApplication JSON-LD",
  ])
})

test("a canonical pointing elsewhere is reported", () => {
  const head = goodHead.replace(`href="${url}"`, 'href="https://spark901.com/fund"')
  assert.deepEqual(toolPageProblems(page(head), [url]), ["canonical is https://spark901.com/fund"])
})

test("only the agreed rules block", () => {
  assert.equal(isGatedRule("sitemap-loc-host"), true)
  assert.equal(isGatedRule("title-length"), false)
})
