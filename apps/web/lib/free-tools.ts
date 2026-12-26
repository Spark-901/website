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
  video: {
    /** Path under /public. */
    src: string
    poster: string
    /** Text description for people who cannot watch the video. */
    summary: string
    durationSeconds: number
  }
  features: string[]
  howItWorks: string[]
  privacy: string[]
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
    privacy: [
      "Everything happens inside your browser tab. Your spreadsheet is never uploaded.",
      "The page is built so the browser itself blocks it from sending data anywhere.",
      "Nothing is stored. Closing the tab erases it.",
      "No accounts, no passwords, no database to secure or back up.",
    ],
    notice:
      "The default letter wording is a starting point only. Donor Letters does not give legal or tax advice and makes no claim that its letters meet IRS or state requirements. Have your own accountant or attorney confirm the wording before you send anything.",
    sourcePublished: false,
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
]

export function getFreeTool(slug: string): FreeTool | undefined {
  return freeTools.find((tool) => tool.slug === slug)
}
