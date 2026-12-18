export type Row = {
  name: string;
  href?: string;
  description: string;
  meta?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  period: string;
  href?: string;
  summary: string[];
  highlights: string[];
  stack: string[];
};

export const DATA = {
  name: "Clement Adjei",
  role: "Frontend Engineer · AI Products",
  url: "https://portfolio-kwame007s-projects.vercel.app",
  description:
    "Frontend engineer building AI-powered products and the fast, reliable interfaces around them.",
  email: "clementnyarkoadjei007@gmail.com",
  // Paste your Calendly (or Cal.com) link here, e.g. "https://calendly.com/your-name/30min".
  // While it is empty, "love to talk?" falls back to email.
  booking: "",
  social: {
    github: "https://github.com/Kwame007",
    linkedin: "https://www.linkedin.com/in/clement-adjei-2474aa1b2/",
  },

  work: [
    {
      name: "AmaliTech",
      href: "https://amalitech.com",
      description: "Frontend engineer on AmaliAI, the company's internal AI platform.",
      meta: "2026",
    },
    {
      name: "meqasa",
      href: "https://meqasa.com",
      description: "Frontend engineer (contract), leading the v2 rebuild.",
      meta: "2023 – now",
    },
    {
      name: "Servinn",
      href: "https://www.servinn.co",
      description: "Co-building a hospitality ordering platform, now live with venues.",
      meta: "2022 – now",
    },
    {
      name: "Bonsu Capital",
      href: "https://bonsucapital.com",
      description: "Client dashboard and online payments for an investment fund.",
      meta: "2024",
    },
  ] satisfies Row[],

  community: [
    {
      name: "Intern coordinator",
      description: "Ran feedback for 14 frontend interns across two cohorts.",
    },
    {
      name: "Mentor",
      description: "Guiding a junior developer through AmaliTech's internship programme.",
    },
    {
      name: "Speaker",
      description: "From Agent to Orchestra: agentic coding with Claude Code.",
    },
    {
      name: "AWS Hackathon",
      description: "3rd of 25+ teams, judged on methodology.",
    },
  ] satisfies Row[],

  projects: [
    {
      slug: "meqasa-v2",
      title: "meqasa v2",
      tagline: "Rebuilt Ghana's property listings site in Next.js: 31 pages, 173 merged PRs.",
      role: "Primary frontend engineer",
      period: "2025 – 2026",
      summary: [
        "meqasa.com connects people in Ghana with homes, land and new developments. Its original PHP frontend was slow on phones and hard to change, so I rebuilt it in Next.js, React and TypeScript.",
        "Because listings, prices and ads must always be current, I designed a rendering and caching approach that streams each page fresh from the backend, recorded the decisions in architecture decision records, and enforced them with automated tests. The rebuild is deployed pre-launch ahead of the public switch-over.",
      ],
      highlights: [
        "Wrote 797 of 800 commits and all 173 merged pull requests: 31 pages covering search, property and development details, and agent and developer directories.",
        "Search now shows its layout and filters at first byte instead of up to ~1.3 seconds later with the results.",
        "Cut first-load JavaScript on key pages by up to 14% by removing unused libraries and loading heavy features on demand.",
        "Built the call, WhatsApp and email contact flow to agents and developers, with SMS phone verification.",
        "Set up ~750 automated tests, type checks and production builds on every change, plus zero-downtime deployments.",
      ],
      stack: ["Next.js 15", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vitest", "Playwright", "GitHub Actions", "AWS"],
    },
    {
      slug: "ai-mock-interviewer",
      title: "AI Mock Interviewer",
      tagline: "AI interview practice for 400+ employees, scored against career levels.",
      role: "Owned end to end",
      period: "2026",
      summary: [
        "AmaliAI is AmaliTech's internal AI platform. Its mock interviewer lets employees rehearse spoken interviews before internal interviews and promotions.",
        "When I took it over, the voice mode had silently stopped working and the scoring had never actually run. I turned it into a working practice platform: interviews grounded in each person's CV and target job, graded answer by answer, with a scored report and a history to track progress.",
      ],
      highlights: [
        "Rebuilt scoring around the company's published career levels, so feedback says whether someone performs below, at or above their level.",
        "Moved CV and job-posting analysis to the backend, making AI spend visible and controllable, and switched to a cheaper transcription model.",
        "Closed a prompt-injection gap where candidates could manipulate the AI by speaking instructions into their answers.",
        "Added interview history with scores, trends and search, and made live sessions survive a reload or crash.",
      ],
      stack: ["Angular", "TypeScript", "Signals", "NgRx", "OpenAI Realtime API", "Tailwind CSS", "Jest"],
    },
    {
      slug: "servinn",
      title: "Servinn",
      tagline: "QR ordering for guests and a sales dashboard for venues, live with real venues.",
      role: "Co-builder, frontend",
      period: "2022 – now",
      href: "https://www.servinn.co",
      summary: [
        "Servinn is a hospitality platform I'm co-building with a friend alongside my main role, taken from first commit to venues taking real orders and payments through it. Guests scan a QR code to browse a venue's menu, order and pay; venues use a dashboard to manage branches, menus, orders, staff, payments and taxes.",
        "I work across both sides: the guest ordering app and the venue dashboard.",
      ],
      highlights: [
        "Built the guest ordering flow: order types, cart and checkout validation, order notes and pickup times.",
        "Added live venue status and item availability, so guests only order what a venue can actually serve.",
        "Built the dashboard's sales reports, with a revenue chart, orders table, product, staff and venue breakdowns and CSV export, counting only completed, paid orders.",
        "Built payment management with filters, key metrics and a details view, and period filters for dashboard statistics.",
      ],
      stack: ["Next.js", "React", "TypeScript", "GraphQL (Apollo)", "Biome"],
    },
    {
      slug: "bonsu-capital",
      title: "Bonsu Capital",
      tagline: "Investment fund dashboard with online contributions via Paystack.",
      role: "Frontend developer (contract)",
      period: "2024",
      href: "https://bonsucapital.com",
      summary: [
        "Bonsu Capital is an investment fund. I built its website and the client dashboard where clients manage their contributions, see performance and track their transaction history.",
      ],
      highlights: [
        "Integrated Paystack so clients can pay contributions online.",
        "Implemented client login and tested across browsers and mobile devices before launch.",
      ],
      stack: ["React", "Remix", "TypeScript", "Prisma", "MongoDB", "Tailwind CSS", "Paystack API"],
    },
  ] satisfies CaseStudy[],
};
