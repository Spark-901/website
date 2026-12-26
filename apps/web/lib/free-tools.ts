import { brand } from "@/lib/brand"

/**
 * Free tools Spark901 has already built and paid for itself.
 *
 * These are different from the campaigns in `lib/projects.ts`: nothing here is
 * asking for funding. Each one is finished, free to use, and can be self-hosted
 * by a nonprofit with one click.
 *
 * Positioning rules (owner, 2026-12-25). Keep these true in all copy:
 *  - Say plainly that Spark901 self-funded the tool.
 *  - The tool, this page and the demo video are free and public. Never gate them.
 *  - The only paid thing is optional managed setup / consulting.
 *  - Spark901 is an LLC, not a 501(c)(3). No tax-deduction or compliance claims.
 */
export interface FreeTool {
  slug: string
  name: string
  /** One line for cards and the index page. */
  tagline: string
  category: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  h1: string
  intro: string
  /** Month the first version was finished, e.g. "December 2026". */
  builtIn: string
  /** Optional demo video. Leave out until a real recording exists. */
  video?: {
    /** Path under /public. */
    src: string
    poster: string
    /** Text description for people who cannot watch the video. */
    summary: string
    durationSeconds: number
  }
  features: string[]
  howItWorks: string[]
  /** Heading over the `privacy` list, e.g. "Your donor data stays with you". */
  privacyHeading: string
  privacy: string[]
  /** What self-hosting actually takes for this tool. Shown above the deploy button. */
  selfHostNote: string
  /** Folder Vercel must build from, when the app is not at the repository root. */
  deployRootDirectory?: string
  /** Shown in a highlighted box; things the tool does NOT do or claim. */
  notice: string
  /**
   * Flip to true only once the GitHub repository is public. Until then the
   * page says the one-click deploy is coming instead of showing a dead button.
   */
  sourcePublished: boolean
  githubUrl: string
  faqs: { q: string; a: string }[]
}

export function vercelDeployUrl(tool: FreeTool): string {
  const params = new URLSearchParams({
    "repository-url": tool.githubUrl,
    "project-name": tool.slug,
    "repository-name": tool.slug,
  })
  if (tool.deployRootDirectory) {
    params.set("root-directory", tool.deployRootDirectory)
  }
  return `https://vercel.com/new/clone?${params.toString()}`
}

export function managedSetupMailto(tool: FreeTool): string {
  const subject = `Managed setup: ${tool.name}`
  return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}`
}

const FREE_FAQ = {
  q: "Is it really free?",
  a: "Yes. The tool is free to use and free to host yourself. Spark901 paid for the work itself. The only thing we charge for is optional managed setup, for organizations that would rather have us deploy and maintain it.",
}

const TAX_FAQ = {
  q: "Is Spark901 a nonprofit?",
  a: "No. Spark901 is a Tennessee LLC, not a 501(c)(3). Payments to Spark901 are generally not tax-deductible.",
}

export const freeTools: FreeTool[] = [
  {
    slug: "donor-letters",
    name: "Donor Letters",
    tagline: "Year-end donor acknowledgment letters from a spreadsheet, in your browser.",
    category: "Fundraising",
    seoTitle: "Free Year-End Donor Acknowledgment Letter Generator",
    seoDescription:
      "Donor Letters turns a spreadsheet of gifts into one year-end acknowledgment letter per donor. Free, runs in your browser, donor data never leaves your computer. Self-funded by Spark901 in Memphis, TN.",
    keywords: [
      "donor acknowledgment letter generator",
      "year-end donation letter template",
      "free nonprofit software",
      "donation receipt letters from spreadsheet",
    ],
    h1: "Donor Letters: year-end acknowledgment letters from a spreadsheet",
    intro:
      "Upload a spreadsheet of gifts and get one letter per donor, with every gift itemized and totaled, ready to print or save as a PDF. It runs entirely in your browser. There is no account to create and nothing to install.",
    builtIn: "December 2026",
    video: {
      src: "/tools/donor-letters/donor-letters-demo.mp4",
      poster: "/tools/donor-letters/donor-letters-demo-poster.jpg",
      durationSeconds: 75,
      summary:
        "The video shows the tool being used with made-up sample data: typing in an organization's details, choosing a spreadsheet of gifts, the tool listing mistakes by spreadsheet row and column, then six finished letters with itemized gift tables, ready to print or save as a PDF.",
    },
    features: [
      "One letter per donor, with each gift's date and amount in a table and a total",
      "Lists dinners, tickets and other benefits with their estimated value",
      "Checks every row first and names the spreadsheet row and column of each mistake",
      "Editable letter wording with merge fields such as donor name and total",
      "Your logo, mailing address and signer on every letter",
      "Understands common column names from other systems (Name, Zip, Date)",
      "Options for how strict to be about bad rows and matching donors",
      "Save your setup to a file on your own computer and reuse it next year",
    ],
    howItWorks: [
      "Type in your organization's legal name, EIN and who signs the letters.",
      "Choose your CSV file of gifts, one row per gift.",
      "Review the letters on screen and check the total against your own records.",
      "Print them, or choose Save as PDF. Each donor starts on a new page.",
    ],
    privacyHeading: "Your donor data stays with you",
    selfHostNote:
      "One click gives your organization its own copy, on your own hosting account and your own web address. Nothing to configure: no database, no passwords.",
    privacy: [
      "Everything happens inside your browser tab. Your spreadsheet is never uploaded.",
      "The page is built so the browser itself blocks it from sending data anywhere.",
      "Nothing is stored. Closing the tab erases it.",
      "No accounts, no passwords, no database to secure or back up.",
    ],
    notice:
      "The default letter wording is a starting point only. Donor Letters does not give legal or tax advice and makes no claim that its letters meet IRS or state requirements. Have your own accountant or attorney confirm the wording before you send anything.",
    sourcePublished: true,
    githubUrl: "https://github.com/Spark-901/donor-letters",
    faqs: [
      FREE_FAQ,
      {
        q: "Where does our donor data go?",
        a: "Nowhere. The letters are built inside your browser. The file is not uploaded to Spark901, to the hosting company, or to anyone else, and nothing is saved after you close the tab.",
      },
      {
        q: "Can we run it on our own website address?",
        a: "Yes. That is the point of the one-click deploy: your organization gets its own copy on its own hosting account and can put it on an address like letters.yourorg.org.",
      },
      {
        q: "We are not technical. Can you set it up for us?",
        a: "Yes. Managed setup is the one paid service: we deploy it for you, put it on your domain and keep it updated. Email us and we will scope it with you.",
      },
      {
        q: "Does it replace our accountant?",
        a: "No. It saves the typing. Your own advisor still needs to confirm the letter wording for your organization.",
      },
      TAX_FAQ,
    ],
  },
  {
    slug: "nonprofit-starter",
    name: "Nonprofit Starter",
    tagline: "A donation website your organization owns, with the common mistakes blocked before launch.",
    category: "Website",
    seoTitle: "Free Nonprofit Donation Website Starter (Next.js + Stripe)",
    seoDescription:
      "Nonprofit Starter is a free, open-source donation website: Stripe donations, four languages, and built-in checks that stop a site going live with placeholder text or unset tax wording. Self-funded by Spark901 in Memphis, TN.",
    keywords: [
      "free nonprofit website template",
      "open source donation website",
      "nonprofit Next.js Stripe starter",
      "free nonprofit software",
    ],
    h1: "Nonprofit Starter: a donation website your organization owns",
    intro:
      "This is the code behind spark901.com with everything Spark901-specific taken out. You fill in one settings file with your name, colors, mission and tax status, connect your own Stripe account, and you have a donation site on your own hosting account and web address.",
    builtIn: "December 2026",
    features: [
      "One-time and monthly donations through your own Stripe account",
      "English, Spanish, Japanese and Chinese pages included",
      "Light and dark themes in your colors, with a generated logo, favicon and share image",
      "One settings file for your name, mission, contact details, campaigns and funding figures",
      "Tax status is a required setting, and donations stay switched off until you set it",
      "A strict launch check that fails while placeholder text or placeholder legal pages remain",
      "Spam protection on public forms with Cloudflare Turnstile",
      "Automated checks for missing translations and made-up testimonials",
    ],
    howItWorks: [
      "Deploy your own copy to your hosting account.",
      "Fill in the settings file: who you are, your colors, your tax status.",
      "Add your Stripe and Turnstile keys in your hosting account's settings, never in the code.",
      "Replace the placeholder privacy, terms and cookie pages with your own.",
      "Turn on the strict launch check and go live once it passes.",
    ],
    privacyHeading: "You own the site and the data",
    privacy: [
      "The site runs on your hosting account, under your web address.",
      "Donations go straight to your own Stripe account. Spark901 is never in the money flow.",
      "Card details are entered on Stripe's checkout page, not on your site.",
      "Donor names and emails are not written to the site's logs.",
    ],
    notice:
      "Nonprofit Starter does not give legal or tax advice. The tax wording, privacy policy, terms and cookie pages are placeholders, and your own attorney or accountant needs to supply or confirm the real text. The Spanish, Japanese and Chinese text has not yet been reviewed by native speakers.",
    selfHostNote:
      "One click copies the code to your own hosting account. Unlike our browser-only tools, this one needs setup afterward: a Stripe account, your settings file, and your own legal pages. The README walks through it.",
    deployRootDirectory: "apps/web",
    sourcePublished: true,
    githubUrl: "https://github.com/Spark-901/nonprofit-starter",
    faqs: [
      FREE_FAQ,
      {
        q: "What do we need before we start?",
        a: "A GitHub account, a hosting account such as Vercel, and a Stripe account for donations. You also need your own privacy policy and terms, and a clear answer on whether gifts to you are tax-deductible.",
      },
      {
        q: "Does Spark901 take a cut of donations?",
        a: "No. Donations go from your donor to your Stripe account. Stripe charges its own processing fees. Spark901 is not involved and charges nothing.",
      },
      {
        q: "Why does it refuse to go live with the default settings?",
        a: "On purpose. A donation page with the wrong tax wording or placeholder legal pages can cause real harm, so the strict launch check stops the build until those are filled in.",
      },
      {
        q: "We are not technical. Can you set it up for us?",
        a: "Yes. Managed setup is the one paid service: we deploy it for you, put it on your domain and keep it updated. Email us and we will scope it with you.",
      },
      TAX_FAQ,
    ],
  },
]

export function getFreeTool(slug: string): FreeTool | undefined {
  return freeTools.find((tool) => tool.slug === slug)
}
