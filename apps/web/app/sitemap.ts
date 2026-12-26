import type { MetadataRoute } from "next"
import { GENERAL_FUND_SLUG, projects } from "@/lib/projects"
import { freeTools } from "@/lib/free-tools"
import { toolPages } from "@/lib/tool-pages"
import { locales } from "@/i18n/config"
import {
  SEO_ROUTES,
  absoluteLocalizedUrl,
} from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  for (const locale of locales) {
    for (const route of SEO_ROUTES) {
      entries.push({
        url: absoluteLocalizedUrl(locale, route.path || "/"),
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      })
    }

    for (const tool of freeTools) {
      entries.push({
        url: absoluteLocalizedUrl(locale, `/tools/${tool.slug}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.9,
      })
    }

    for (const tool of toolPages) {
      entries.push({
        url: absoluteLocalizedUrl(locale, `/tools/${tool.slug}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      })
    }

    for (const project of projects) {
      // Covered by SEO_ROUTES `/fund/general`
      if (project.slug === GENERAL_FUND_SLUG) continue
      entries.push({
        url: absoluteLocalizedUrl(locale, `/fund/${project.slug}`),
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      })
    }
  }

  return entries
}
