import Link from "next/link"
import type { Metadata } from "next"
import { setRequestLocale } from "next-intl/server"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import { brand } from "@/lib/brand"
import { freeTools } from "@/lib/free-tools"
import { getProjectBySlug } from "@/lib/projects"
import { breadcrumbJsonLd, createPageMetadata, isLocale } from "@/lib/seo"
import { toolPages } from "@/lib/tool-pages"

interface ToolsIndexProps {
  params: Promise<{ locale: string }>
}

const TITLE = "Free Tools for Nonprofits"
const DESCRIPTION =
  "Free software for nonprofits, built and self-funded by Spark901 in Memphis. Use each tool as is, or host your own copy on your own domain with one click."

export async function generateMetadata({ params }: ToolsIndexProps): Promise<Metadata> {
  const { locale: raw } = await params
  const locale = isLocale(raw) ? raw : "en"
  return createPageMetadata({
    locale,
    path: "/tools",
    title: TITLE,
    description: DESCRIPTION,
    keywords: ["free nonprofit software", "open source nonprofit tools", "self-hosted nonprofit tools"],
  })
}

export default async function ToolsIndexPage({ params }: ToolsIndexProps) {
  const { locale: raw } = await params
  const locale = isLocale(raw) ? raw : "en"
  setRequestLocale(locale)

  const inDevelopment = toolPages.flatMap((page) => {
    const project = getProjectBySlug(page.slug)
    return project ? [{ page, project }] : []
  })

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Free tools", path: "/tools" },
            ],
            locale,
          ),
        ]}
      />

      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Free tools for nonprofits</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Small, focused tools that take a chore off your plate. Each one is free, and your
        organization can run its own copy on its own web address with one click.
      </p>

      <section className="mt-10" aria-labelledby="available-heading">
        <h2 id="available-heading" className="text-2xl font-semibold">
          Available now
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Finished and ready to use. Spark901 paid for every tool in this list itself.
        </p>
        <ul className="mt-4 space-y-4">
          {freeTools.map((tool) => (
            <li key={tool.slug} className="rounded-lg border border-border p-5">
              <p className="text-sm font-medium text-muted-foreground">
                {tool.category} · Self-funded · Built {tool.builtIn}
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                <Link href={`/tools/${tool.slug}`} className="underline-offset-4 hover:underline">
                  {tool.name}
                </Link>
              </h3>
              <p className="mt-2 text-muted-foreground">{tool.tagline}</p>
              <div className="mt-4">
                <Button asChild>
                  <Link href={`/tools/${tool.slug}`}>
                    {tool.video ? "Watch the demo" : "See what it does"}
                  </Link>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-lg border border-border bg-muted/40 p-5">
        <h2 className="text-xl font-semibold">Why we self-fund</h2>
        <p className="mt-2 text-muted-foreground">
          We do not wait for a grant or a paying client before we build. When we see a chore that
          costs Memphis nonprofits hours every year, we build the fix on our own time and money and
          give it away. It is how we show, rather than promise, that we are in this for the long
          run.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="hosting-heading">
        <h2 id="hosting-heading" className="text-2xl font-semibold">
          How hosting your own copy works
        </h2>
        <p className="mt-2 text-muted-foreground">
          Most software companies want you on their servers. We would rather you own your copy.
        </p>
        <ol className="mt-4 list-decimal space-y-3 pl-6">
          <li>
            <strong>Click the deploy button</strong> on a tool&apos;s page and sign in to Vercel, a
            web hosting company. Check its plans for the one that fits your organization.
          </li>
          <li>
            <strong>Vercel makes your own copy</strong> of the code in an account you control,
            builds it, and gives you a web address.
          </li>
          <li>
            <strong>Add your own domain</strong> if you like, such as letters.yourorg.org.
          </li>
        </ol>
        <p className="mt-4 text-muted-foreground">
          Browser-only tools such as Donor Letters have no passwords to manage and no database to
          back up, and ship with their security settings already in place. Nonprofit Starter takes
          more setup after the click, because it needs your own Stripe account, settings and legal
          pages. Each tool&apos;s page says what it needs.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="help-heading">
        <h2 id="help-heading" className="text-2xl font-semibold">
          Would rather not do it yourself?
        </h2>
        <p className="mt-2 text-muted-foreground">
          That is what we are here for. The tools are always free. If you want, we will set one up
          for you, put it on your domain and keep it updated as a paid service. You can also start
          on your own and call us only if you get stuck.
        </p>
        <div className="mt-4">
          <Button asChild variant="outline">
            <a href={`mailto:${brand.email}?subject=${encodeURIComponent("Help with a free tool")}`}>
              Talk to us about setup
            </a>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Spark901 is a Tennessee LLC, not a 501(c)(3). Payments to Spark901 are generally not
          tax-deductible.
        </p>
      </section>

      {inDevelopment.length > 0 ? (
        <section className="mt-12" aria-labelledby="next-heading">
          <h2 id="next-heading" className="text-2xl font-semibold">
            In development
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Larger tools we are still building. These are not available yet.
          </p>
          <ul className="mt-4 space-y-3">
            {inDevelopment.map(({ page, project }) => (
              <li key={page.slug}>
                <Link
                  href={`/tools/${page.slug}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {project.name}
                </Link>
                <span className="text-muted-foreground">: {project.tagline}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  )
}
