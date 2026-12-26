import Link from "next/link"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { managedSetupMailto, vercelDeployUrl, type FreeTool } from "@/lib/free-tools"
import { SITE_URL, absoluteLocalizedUrl, absoluteUrl, breadcrumbJsonLd } from "@/lib/seo"

interface FreeToolPageProps {
  tool: FreeTool
  locale: string
}

/** Detail page for a finished, self-funded tool (see `lib/free-tools.ts`). */
export function FreeToolPage({ tool, locale }: FreeToolPageProps) {
  const pageUrl = absoluteLocalizedUrl(locale, `/tools/${tool.slug}`)

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.seoDescription,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: pageUrl,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(tool.sourcePublished ? { codeRepository: tool.githubUrl } : {}),
  }

  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: `${tool.name} demo`,
    description: tool.video.summary,
    contentUrl: absoluteUrl(tool.video.src),
    thumbnailUrl: absoluteUrl(tool.video.poster),
    duration: `PT${tool.video.durationSeconds}S`,
  }

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          softwareJsonLd,
          videoJsonLd,
          faqJsonLd,
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Free tools", path: "/tools" },
              { name: tool.name, path: `/tools/${tool.slug}` },
            ],
            locale,
          ),
        ]}
      />

      <p className="text-sm font-medium text-muted-foreground">
        <Link href="/tools" className="underline-offset-4 hover:underline">
          Free tools
        </Link>{" "}
        / {tool.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{tool.h1}</h1>

      <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium">
        <span className="rounded-full border border-border bg-muted px-3 py-1">
          Available now
        </span>
        <span className="rounded-full border border-border bg-muted px-3 py-1">Free</span>
        <span className="rounded-full border border-border bg-muted px-3 py-1">
          Self-funded by Spark901
        </span>
      </div>

      <p className="mt-4 text-lg text-muted-foreground">{tool.intro}</p>

      <section className="mt-8" aria-labelledby="demo-heading">
        <h2 id="demo-heading" className="text-2xl font-semibold">
          Watch it work
        </h2>
        <video
          className="mt-3 w-full rounded-lg border border-border bg-black"
          controls
          playsInline
          preload="none"
          poster={tool.video.poster}
          aria-describedby="demo-summary"
        >
          <source src={tool.video.src} type="video/mp4" />
        </video>
        <p id="demo-summary" className="mt-2 text-sm text-muted-foreground">
          {tool.video.summary} The video has on-screen captions and no sound.
        </p>
      </section>

      <section className="mt-10 rounded-lg border border-border bg-muted/40 p-5">
        <h2 className="text-xl font-semibold">We paid for this one ourselves</h2>
        <p className="mt-2 text-muted-foreground">
          No grant, client or sponsor funded {tool.name}. Spark901 built it in {tool.builtIn} on
          its own time and money, because Memphis nonprofits needed it and waiting for funding
          would have meant waiting another year. We will keep doing this: building useful tools
          first, and earning support by showing the work.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">What it does</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          {tool.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">How it works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          {tool.howItWorks.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Your donor data stays with you</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          {tool.privacy.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <p className="mt-10 rounded-lg border border-border bg-muted/40 p-5 text-sm">
        <strong>Please note.</strong> {tool.notice}
      </p>

      <section className="mt-10" aria-labelledby="get-heading">
        <h2 id="get-heading" className="text-2xl font-semibold">
          Get it for your organization
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-border p-5">
            <h3 className="font-semibold">Host it yourself (free)</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              One click gives your organization its own copy, on your own hosting account and your
              own web address. Nothing to configure: no database, no passwords.
            </p>
            {tool.sourcePublished ? (
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={vercelDeployUrl(tool)} rel="noopener noreferrer">
                    Deploy with one click
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={tool.githubUrl} rel="noopener noreferrer">
                    View the code
                  </a>
                </Button>
              </div>
            ) : (
              <p className="mt-4 text-sm font-medium">
                The one-click deploy button goes live here when we publish the code. Want it
                sooner?{" "}
                <a className="underline underline-offset-4" href={managedSetupMailto(tool)}>
                  Email us
                </a>
                .
              </p>
            )}
          </div>
          <div className="rounded-lg border border-border p-5">
            <h3 className="font-semibold">Have us set it up (paid)</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Not comfortable deploying software? We will set it up, put it on your domain, and
              keep it updated. The tool stays free; you pay only for our time.
            </p>
            <div className="mt-4">
              <Button asChild variant="outline">
                <a href={managedSetupMailto(tool)}>Ask about managed setup</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
        <div className="mt-3 space-y-4">
          {tool.faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-medium">{f.q}</h3>
              <p className="text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
