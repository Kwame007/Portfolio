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
  role: "Software Engineer (Frontend) · AI Products | Angular, React, Next.js, TypeScript",
  url: "https://portfolio-kwame007s-projects.vercel.app",
  description:
    "Software engineer building AI-powered products and the fast, reliable interfaces around them.",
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
      description: "Frontend engineer on the company's internal AI platform, used by 400+ employees.",
      meta: "2026 – now",
    },
    {
      name: "Meqasa",
      href: "https://meqasa.com",
      description: "Sole frontend engineer (UI/UX), rebuilding the site in Next.js with the CEO.",
      meta: "2023 – now",
    },
    {
      name: "Servinn",
      href: "https://www.servinn.co",
      description: "Frontend engineer for a hospitality ordering platform, from guest QR ordering to the venue dashboard.",
      meta: "2022 – now",
    },
    {
      name: "Bonsu Capital",
      href: "https://bonsucapital.com",
      description: "Client portal and online payments for an investment fund.",
      meta: "2023 – 2024",
    },
  ] satisfies Row[],

  community: [
    {
      name: "Intern coordinator",
      description: "Ran feedback for 14 frontend interns across two cohorts.",
    },
    {
      name: "Mentor",
      description: "Helped a junior developer grow through AmaliTech's internship programme.",
    },
    {
      name: "Speaker",
      description: "From Agent to Orchestra: agentic coding with Claude Code.",
    },
  ] satisfies Row[],

  projects: [
    {
      slug: "meqasa-v2",
      title: "Meqasa v2",
      tagline: "Rebuilt Ghana's property listings site: search pages show up to 1.3s sooner, backed by ~750 tests.",
      role: "Sole frontend engineer (UI/UX)",
      period: "2023 – now",
      summary: [
        "meqasa.com connects people in Ghana with homes, land and new developments. Its original PHP frontend was slow on phones and hard to change. As the sole frontend engineer, working directly with the CEO, I set the UI/UX direction for the new site, designed the screens that became its blueprint, and rebuilt it in Next.js, React and TypeScript.",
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
        "AmaliTech's internal AI platform includes a mock interviewer that lets employees rehearse spoken interviews before internal interviews and promotions.",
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
      tagline: "QR ordering for guests and a full management dashboard for venues, piloted with a venue.",
      role: "Frontend engineer",
      period: "2022 – now",
      href: "https://www.servinn.co",
      summary: [
        "Servinn grew out of a problem my college friend Bawuah Boakye and I kept seeing in Ghana: hospitality venues juggling orders, payments and staff by hand. We built it together into a two-sided ordering platform and piloted it with a venue that has kept using it since. Guests scan a QR code to browse a venue's menu, order and pay; venues use a dashboard to manage branches, menus, orders, staff, payments and taxes.",
        "I own the frontend across both products: the guest ordering app and the venue dashboard.",
      ],
      highlights: [
        "Built the guest ordering flow: order types, cart and checkout validation, order notes and pickup times.",
        "Added live venue status and item availability, so guests only order what a venue can actually serve.",
        "Built the dashboard's sales reports, with a revenue chart, orders table, product, staff and venue breakdowns and CSV export, counting only completed, paid orders.",
        "Built payment management with filters, key metrics and a details view, and period filters for dashboard statistics.",
      ],
      stack: ["Next.js", "Remix", "React", "TypeScript", "GraphQL (Apollo)", "Biome"],
    },
    {
      slug: "bonsu-capital",
      title: "Bonsu Capital",
      tagline: "Investment fund dashboard with online contributions via Paystack.",
      role: "Frontend engineer (contract via Relogics)",
      period: "2023 – 2024",
      href: "https://bonsucapital.com",
      summary: [
        "Bonsu Capital is an investment fund. On a contract through Relogics, I built the client side of its platform: the website and the client portal where clients make contributions, request withdrawals, see performance and track their transaction history, across 280+ commits alongside a backend engineer.",
      ],
      highlights: [
        "Integrated Paystack so clients can pay contributions online.",
        "Built withdrawal requests next to contributions in the client portal.",
        "Implemented client login, fixed mobile layout issues and tested across browsers and devices before launch.",
      ],
      stack: ["React", "Remix", "TypeScript", "Tailwind CSS", "Paystack API"],
    },
  ] satisfies CaseStudy[],
};
