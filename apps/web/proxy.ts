import createMiddleware from "next-intl/middleware"
import { locales, defaultLocale } from "./i18n/config"

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
})

export const config = {
  matcher: [
    // Run the locale middleware on page routes only. Skip:
    // - api, trpc, _next, _vercel (framework internals)
    // - ANY path containing a dot: every file in public/ (PDFs, images,
    //   manifest.json, ...) and the robots.txt / sitemap.xml metadata routes.
    //
    // This used to be a hand-kept list of extensions (.png, .jpg, .svg, ...).
    // .pdf was never on it, so every civic-archive PDF was rewritten to
    // /<locale>/civic-archive/... and returned 404 in production. Do not go
    // back to a list: scripts/validate-static-assets.mjs fails the build if any
    // file in public/ is matched here.
    "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
  ],
}
