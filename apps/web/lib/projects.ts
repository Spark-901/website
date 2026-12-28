import { brand } from "./brand.ts"
import type { SiteImageName } from "./site-images"

export interface Project {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  whoItHelps: string
  fundingGoal: number
  fundingRaised: number
  backers: number
  monthlyBackers: number
  status: "active" | "funded" | "in-development"
  category: string
  impactMetrics: {
    label: string
    value: string
  }[]
  fundingTiers: {
    name: string
    amount: number
    description: string
    benefits: string[]
  }[]
  githubUrl?: string
  imageQuery: string
  /** Cover illustration (lib/site-images.ts). Omit to get the branded gradient cover. */
  coverImage?: SiteImageName
  adoptingOrganizations?: {
    name: string
    logoUrl?: string
    website?: string
    note?: string
  }[]
  liveSavings?: {
    label: string
    baseValue: number
    incrementAmount: number
    intervalMs: number
    prefix?: string
    suffix?: string
  }
  milestones?: {
    title: string
    targetAmount: number
    status: "completed" | "in-progress" | "pending"
    description?: string
  }[]
}

// Campaign catalog — fundingRaised/backers stay at 0 until wired to Stripe webhooks + storage.
export const projects: Project[] = [
  {
    id: "proj_001",
    slug: "volunteer-scheduler",
    name: "Volunteer Scheduler",
    tagline: "Smart scheduling that respects everyone's time",
    description:
      "An open-source volunteer management system that helps nonprofits coordinate schedules, track hours, and communicate with their volunteer base. No more spreadsheet chaos or double-bookings.",
    whoItHelps:
      "Food banks, shelters, community centers, and any organization that relies on volunteers. Especially valuable for orgs managing 50+ volunteers.",
    fundingGoal: 15000,
    fundingRaised: 0,
    backers: 0,
    monthlyBackers: 0,
    status: "active",
    category: "Operations",
    impactMetrics: [
      { label: "Target orgs (first release)", value: "10+" },
      { label: "Hours saved goal / month", value: "100+" },
      { label: "License", value: "Open source" },
    ],
    fundingTiers: [
      {
        name: "Supporter",
        amount: 50,
        description: "Help us build essential features",
        benefits: ["Progress updates by email", "Listed as an early backer"],
      },
      {
        name: "Builder",
        amount: 250,
        description: "Fund a specific feature sprint",
        benefits: ["All Supporter benefits", "Early access when beta opens"],
      },
      {
        name: "Champion",
        amount: 1000,
        description: "Major impact on development",
        benefits: ["All Builder benefits", "Roadmap input with the team"],
      },
      {
        name: "Founding Sponsor",
        amount: 5000,
        description: "Named sponsorship opportunity",
        benefits: ["All Champion benefits", "Named recognition on project materials"],
      },
    ],
    imageQuery: "volunteer management app dashboard modern",
    coverImage: "cover-volunteer-scheduler",
    adoptingOrganizations: [
      {
        name: "RiseTN",
        website: "https://risetn.org",
        note: "Memphis mobile services — volunteer & program coordination",
      },
      {
        name: "Restore Corps (Freed Life)",
        website: "https://restorecorps.org",
        note: "West TN anti-trafficking care — volunteer & program scheduling",
      },
    ],
    milestones: [
      { title: "Core Framework", targetAmount: 3000, status: "pending", description: "Base infrastructure and auth" },
      { title: "Beta Release", targetAmount: 7500, status: "pending", description: "Mobile-responsive volunteer views" },
      { title: "Admin Portal", targetAmount: 12000, status: "pending", description: "Nonprofit dashboard and analytics" },
      { title: "v1.0 Launch", targetAmount: 15000, status: "pending", description: "Public release with data exports" },
    ],
  },
  {
    id: "proj_002",
    slug: "grant-tracker",
    name: "Grant Tracker Pro",
    tagline: "Never miss a deadline again",
    description:
      "A comprehensive grant management platform that helps nonprofits track applications, manage deadlines, store documents, and report outcomes. Built specifically for the nonprofit grant lifecycle.",
    whoItHelps:
      "Small to mid-size nonprofits managing multiple grants, especially those without dedicated grant writers or development staff.",
    fundingGoal: 25000,
    fundingRaised: 0,
    backers: 0,
    monthlyBackers: 0,
    status: "active",
    category: "Fundraising",
    impactMetrics: [
      { label: "Grants tracked (goal)", value: "Multi-grant" },
      { label: "Admin time saved (goal)", value: "Hours/week" },
      { label: "License", value: "Open source" },
    ],
    fundingTiers: [
      {
        name: "Supporter",
        amount: 100,
        description: "Support core grant workflow",
        benefits: ["Progress updates by email", "Listed as an early backer"],
      },
      {
        name: "Builder",
        amount: 500,
        description: "Fund feature development",
        benefits: ["All Supporter benefits", "Early access when beta opens"],
      },
      {
        name: "Champion",
        amount: 2500,
        description: "Major development support",
        benefits: ["All Builder benefits", "Roadmap input with the team"],
      },
      {
        name: "Founding Sponsor",
        amount: 10000,
        description: "Named sponsorship opportunity",
        benefits: ["All Champion benefits", "Named recognition on project materials"],
      },
    ],
    imageQuery: "grant management software nonprofit dashboard",
    coverImage: "cover-grant-tracker",
    milestones: [
      { title: "Application tracker", targetAmount: 6000, status: "pending", description: "Deadlines, statuses, documents" },
      { title: "Reporting basics", targetAmount: 14000, status: "pending", description: "Outcome reports for funders" },
      { title: "Beta with pilot orgs", targetAmount: 20000, status: "pending", description: "Real-world nonprofit pilots" },
      { title: "v1.0 Launch", targetAmount: 25000, status: "pending", description: "Public open-source release" },
    ],
  },
  {
    id: "proj_003",
    slug: "impact-dashboard",
    name: "Impact Dashboard",
    tagline: "Tell your story with data",
    description:
      "A beautiful, easy-to-use analytics dashboard that helps nonprofits visualize and share their impact. Connect your existing tools and generate reports that funders actually want to see.",
    whoItHelps:
      "Any nonprofit that needs to report outcomes to funders, boards, or the community. Especially valuable for organizations collecting data across multiple programs.",
    fundingGoal: 20000,
    fundingRaised: 0,
    backers: 0,
    monthlyBackers: 0,
    status: "active",
    category: "Reporting",
    impactMetrics: [
      { label: "Report time (goal)", value: "Minutes, not days" },
      { label: "Audience", value: "Boards & funders" },
      { label: "License", value: "Open source" },
    ],
    fundingTiers: [
      {
        name: "Supporter",
        amount: 75,
        description: "Help us build core visualizations",
        benefits: ["Progress updates by email", "Listed as an early backer"],
      },
      {
        name: "Builder",
        amount: 350,
        description: "Fund a chart type or integration",
        benefits: ["All Supporter benefits", "Early access when beta opens"],
      },
      {
        name: "Champion",
        amount: 1500,
        description: "Major feature development",
        benefits: ["All Builder benefits", "Roadmap input with the team"],
      },
      {
        name: "Founding Sponsor",
        amount: 7500,
        description: "Named sponsorship opportunity",
        benefits: ["All Champion benefits", "Named recognition on project materials"],
      },
    ],
    imageQuery: "data analytics dashboard nonprofit impact metrics",
    coverImage: "cover-impact-dashboard",
    milestones: [
      { title: "Core charts", targetAmount: 5000, status: "pending", description: "Essential impact visualizations" },
      { title: "Data connectors", targetAmount: 12000, status: "pending", description: "Import from common nonprofit tools" },
      { title: "Shareable reports", targetAmount: 16000, status: "pending", description: "Board-ready exports" },
      { title: "v1.0 Launch", targetAmount: 20000, status: "pending", description: "Public open-source release" },
    ],
  },
  {
    id: "proj_004",
    slug: "community-hub",
    name: "Community Hub",
    tagline: "Your community, connected",
    description:
      "A white-label community platform that helps organizations build engaged member communities. Forums, events, resources, and member directories—all in one place, all open source.",
    whoItHelps:
      "Membership organizations, alumni networks, professional associations, and community groups looking for an alternative to expensive proprietary platforms.",
    fundingGoal: 30000,
    fundingRaised: 0,
    backers: 0,
    monthlyBackers: 0,
    status: "active",
    category: "Community",
    impactMetrics: [
      { label: "Modules (goal)", value: "Forums · Events · Directory" },
      { label: "Cost model", value: "Self-host friendly" },
      { label: "License", value: "Open source" },
    ],
    fundingTiers: [
      {
        name: "Supporter",
        amount: 100,
        description: "Support community features",
        benefits: ["Progress updates by email", "Listed as an early backer"],
      },
      {
        name: "Builder",
        amount: 500,
        description: "Fund a module development",
        benefits: ["All Supporter benefits", "Early access when beta opens"],
      },
      {
        name: "Champion",
        amount: 2000,
        description: "Major platform development",
        benefits: ["All Builder benefits", "Roadmap input with the team"],
      },
      {
        name: "Founding Sponsor",
        amount: 10000,
        description: "Named sponsorship opportunity",
        benefits: ["All Champion benefits", "Named recognition on project materials"],
      },
    ],
    imageQuery: "community platform app modern social network",
    coverImage: "cover-community-hub",
    adoptingOrganizations: [
      {
        name: "Restore Corps (Freed Life)",
        website: "https://restorecorps.org",
        note: "Community education & survivor-support engagement in West TN",
      },
      {
        name: "RiseTN",
        website: "https://risetn.org",
        note: "Neighborhood programming & partner coordination in Memphis",
      },
    ],
    milestones: [
      { title: "Member directory", targetAmount: 8000, status: "pending", description: "Profiles and basic membership" },
      { title: "Events + forums", targetAmount: 18000, status: "pending", description: "Core engagement modules" },
      { title: "White-label theming", targetAmount: 24000, status: "pending", description: "Org branding support" },
      { title: "v1.0 Launch", targetAmount: 30000, status: "pending", description: "Public open-source release" },
    ],
  },
  {
    id: "proj_005",
    slug: "civic-archive",
    name: "Collierville Civic Archive",
    tagline: "Government transparency, without watching hours of video",
    description:
      "Spark901's first live, working tool: a chronological archive of Collierville, TN's Board of Mayor and Aldermen meetings, each with a plain-language summary and a downloadable PDF, so residents can see what their government decided without sitting through hours of meeting video. Built from real, publicly available meeting transcripts, with every summary carrying a clear accuracy caveat and a link back to the source video.",
    whoItHelps:
      "Collierville residents who want to know what their town government did without attending or watching every meeting. Designed to extend to other Mid-South towns (Germantown and Bartlett are next) once this pilot proves out.",
    fundingGoal: 12000,
    fundingRaised: 0,
    backers: 0,
    monthlyBackers: 0,
    status: "active",
    category: "Civic Tech",
    impactMetrics: [
      { label: "Meetings summarized (launch)", value: "12" },
      { label: "Town", value: "Collierville, TN" },
      { label: "License", value: "Open source" },
    ],
    fundingTiers: [
      {
        name: "Supporter",
        amount: 25,
        description: "Help keep the archive running and up to date",
        benefits: ["Progress updates by email", "Listed as an early backer"],
      },
      {
        name: "Builder",
        amount: 100,
        description: "Fund automated ingestion of new meetings",
        benefits: ["All Supporter benefits", "Early access to new towns as they launch"],
      },
      {
        name: "Champion",
        amount: 500,
        description: "Fund a second town's civic archive",
        benefits: ["All Builder benefits", "Roadmap input with the team"],
      },
      {
        name: "Founding Sponsor",
        amount: 2500,
        description: "Named sponsorship opportunity",
        benefits: ["All Champion benefits", "Named recognition on project materials"],
      },
    ],
    githubUrl: "https://github.com/Spark-901/website",
    imageQuery: "town hall meeting government transparency records",
    coverImage: "cover-civic-archive",
    milestones: [
      {
        title: "Collierville pilot",
        targetAmount: 0,
        status: "completed",
        description: "12 real BMA meetings summarized, extracted, and available as downloadable PDFs, shipped at no dedicated funding cost",
      },
      {
        title: "Automated ingestion",
        targetAmount: 3000,
        status: "pending",
        description: "New meetings pulled, summarized, and published automatically as they happen",
      },
      {
        title: "Second town",
        targetAmount: 7000,
        status: "pending",
        description: "Germantown or Bartlett added as a second civic archive",
      },
      {
        title: "Ask the Archive",
        targetAmount: 12000,
        status: "pending",
        description: "A search box that answers questions about past meetings with citations back to the transcript",
      },
    ],
  },
  {
    id: "proj_general",
    slug: "general",
    name: "General Fund",
    tagline: "Flexible support for whatever tools need it most",
    description:
      "Contribute to Spark901's shared capacity—engineering time, hosting, security, and maintenance across the open-source catalog. When you are not sure which tool to pick, the General Fund keeps the studio shipping durable public infrastructure for nonprofits.",
    whoItHelps:
      "Every mission-driven organization that will use Spark901 tools over time. Flexible gifts fill gaps between tool-specific campaigns so work does not stall when one project is fully funded and another is just starting.",
    fundingGoal: 25000,
    fundingRaised: 0,
    backers: 0,
    monthlyBackers: 0,
    status: "active",
    category: "Studio",
    impactMetrics: [
      { label: "Allocation", value: "Studio capacity" },
      { label: "Transparency", value: "/transparency" },
      { label: "Legal status", value: "LLC (not 501c3)" },
    ],
    fundingTiers: [
      {
        name: "Supporter",
        amount: 25,
        description: "Keep the lights on for shared infrastructure",
        benefits: ["Progress updates by email", "Listed as a General Fund backer"],
      },
      {
        name: "Builder",
        amount: 100,
        description: "Fund a week of focused engineering capacity",
        benefits: ["All Supporter benefits", "Priority updates on where gifts landed"],
      },
      {
        name: "Champion",
        amount: 500,
        description: "Underwrite a meaningful sprint across tools",
        benefits: ["All Builder benefits", "Roadmap input with the team"],
      },
      {
        name: "Studio Sponsor",
        amount: 2500,
        description: "Named recognition for flexible studio support",
        benefits: ["All Champion benefits", "Named recognition on studio materials"],
      },
    ],
    githubUrl: brand.github,
    imageQuery: "memphis skyline community technology studio",
    coverImage: "cover-general",
    milestones: [
      {
        title: "Hosting & security baseline",
        targetAmount: 5000,
        status: "pending",
        description: "Stable hosting, monitoring, and hardening for public tools",
      },
      {
        title: "Cross-tool maintenance",
        targetAmount: 12000,
        status: "pending",
        description: "Shared libraries, docs, and dependency upkeep",
      },
      {
        title: "Next tool sprint buffer",
        targetAmount: 20000,
        status: "pending",
        description: "Capacity to start the next highest-need tool without waiting",
      },
      {
        title: "Annual studio capacity",
        targetAmount: 25000,
        status: "pending",
        description: "Flexible runway for Memphis-rooted open infrastructure",
      },
    ],
  },
]

export const GENERAL_FUND_SLUG = "general"

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getGeneralFund(): Project | undefined {
  return getProjectBySlug(GENERAL_FUND_SLUG)
}

/** Tool campaigns only — excludes the studio General Fund. */
export function getToolProjects(): Project[] {
  return projects.filter((p) => p.slug !== GENERAL_FUND_SLUG)
}

export function getProjectsByStatus(status: Project["status"]): Project[] {
  return projects.filter((p) => p.status === status)
}

export function getAllProjects(): Project[] {
  return projects
}
